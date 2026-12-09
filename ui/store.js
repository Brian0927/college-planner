/**
 * ui/store.js — 規劃資料的唯一真相來源
 *
 * 這一層管狀態，不管長相。任何改動都走這裡的方法，
 * 改完自動存 localStorage 並通知所有訂閱者重畫。
 *
 * plan.majorId ＋ plan.identityIds ＋ plan.customIdentities 決定要合併哪些身分模組，
 * store.ruleset 就是合併後的結果，畢業學分要求由這些身分相加而來。
 *
 * ── 自動保存 ────────────────────────────────
 * 預設關閉，每次開站都是空白的。畫面右上角可以打開。
 *
 * 打開後規劃會寫進 localStorage。localStorage 綁在「這個瀏覽器」上，
 * 不會上傳、不會跨裝置、不會被別人的瀏覽器讀到。
 * 唯一要注意的是共用電腦：同一台機器同一個瀏覽器設定檔，下一個人會看到。
 *
 * 開關狀態本身也記在 localStorage，所以打開過一次就會一直保持。
 */

import { ALL_MODULES, DEFAULT_MAJOR_ID, FIFTH_YEAR_TERMS, SEMESTERS, getModule } from '../rulesets/index.js';
import { OFFERINGS } from '../offerings/index.js';
import { normalizePlanCourse } from '../engine/plan-rules.js';
import { migrateProgramTags } from '../engine/programs.js';
import { evaluate, mergeModules, customModule, applyTagEdits, termOf, findSection, sectionCandidates, cleanSlots, customSection, termHint, parsePrereq, checkPrereq, prereqTextFor } from '../engine/index.js';

const STORAGE_KEY = 'credit-planner/plan/v2';
const LEGACY_PLAN_KEYS = ['credit-planner/plan/v1'];
const SCENARIOS_KEY = 'credit-planner/scenarios/v1';
const PERSIST_KEY = 'credit-planner/persist';

const PLAN_VERSION = 2;

/** 自動保存是否開啟。預設關閉，使用者可在畫面上打開。 */
let persist = readPersistFlag();

function readPersistFlag() {
  try {
    return localStorage.getItem(PERSIST_KEY) === 'on';
  } catch {
    return false; // 無痕模式讀不到 localStorage，一律當作關閉
  }
}

/** 清掉存下來的規劃（不動開關本身的設定） */
function clearStoredPlan() {
  try {
    [SCENARIOS_KEY, STORAGE_KEY, ...LEGACY_PLAN_KEYS].forEach((k) => localStorage.removeItem(k));
  } catch {
    /* 讀不到就算了 */
  }
}

function emptyPlan() {
  return {
    version: PLAN_VERSION,
    majorId: DEFAULT_MAJOR_ID,
    identityIds: [],        // 內建身分模組，例：['minor.qf']
    customIdentities: [],   // 自訂身分：{ id, type, label, credits }
    options: { englishRoute: 'advanced-german' },
    fifthYear: { enabled: false, terms: 'both' },
    courses: [],
    exchangeSemesters: [],
    approvedExchangeSemesters: [],
    lockedSemesters: [],    // 已鎖定、不接受編輯的學期 id，例：['y1s1']
    tagEdits: { tags: {}, moves: {}, custom: [] },
  };
}

let workspace = load();
let plan = workspace.scenarios.find(scenario => scenario.id === workspace.activeId).plan;
let uid = lastCourseId();
if (persist) save();

function lastCourseId() {
  const courses = [...workspace.pendingCourses, ...workspace.scenarios.flatMap(scenario => scenario.plan.courses)];
  return courses.reduce((max, course) => Math.max(max, Number(String(course.id).slice(1)) || 0), 0);
}

function activateScenario(id) {
  const scenario = workspace.scenarios.find(scenario => scenario.id === id);
  if (!scenario) return;
  workspace.activeId = id;
  plan = scenario.plan;
  uid = lastCourseId();
  commit();
}
const listeners = new Set();

/* ── 讀寫 ────────────────────────────────── */
function load() {
  const single = plan => ({ activeId: 'original', scenarios: [{ id: 'original', name: '原始方案', plan }] });
  if (!persist) {
    // 沒開保存就順手清掉殘留資料，避免舊規劃陰魂不散
    clearStoredPlan();
    return normalizeWorkspace(single(emptyPlan()));
  }
  try {
    const saved = JSON.parse(localStorage.getItem(SCENARIOS_KEY));
    if (saved?.scenarios?.length && saved.scenarios.some(scenario => scenario.id === saved.activeId)) {
      return normalizeWorkspace(saved);
    }
  } catch {
    // 可回讀舊版單一規劃。
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_PLAN_KEYS[0]);
    return normalizeWorkspace(single(raw ? JSON.parse(raw) : emptyPlan()));
  } catch {
    return normalizeWorkspace(single(emptyPlan()));
  }
}

function validatePlan(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.courses)) {
    throw new Error('方案缺少課程清單');
  }
  for (const field of ['identityIds', 'customIdentities', 'lockedSemesters', 'exchangeSemesters', 'approvedExchangeSemesters']) {
    if (data[field] != null && !Array.isArray(data[field])) throw new Error('方案欄位格式有誤：' + field);
  }
  if (data.options != null && (typeof data.options !== 'object' || Array.isArray(data.options))) {
    throw new Error('方案設定格式有誤');
  }
  if ((data.identityIds || []).some(id => typeof id !== 'string')
    || (data.customIdentities || []).some(identity => !identity || typeof identity.id !== 'string'
      || typeof identity.label !== 'string' || typeof identity.type !== 'string')) {
    throw new Error('方案身分格式有誤');
  }
  for (const field of ['lockedSemesters', 'exchangeSemesters', 'approvedExchangeSemesters']) {
    if ((data[field] || []).some(id => !SEMESTERS.some(semester => semester.id === id))) {
      throw new Error('方案學期格式有誤');
    }
  }
  if (data.tagEdits != null) {
    if (typeof data.tagEdits !== 'object' || Array.isArray(data.tagEdits)
      || (data.tagEdits.custom != null && (!Array.isArray(data.tagEdits.custom)
        || data.tagEdits.custom.some(tag => !tag || typeof tag.id !== 'string' || typeof tag.label !== 'string')))) {
      throw new Error('標籤設定格式有誤');
    }
    for (const field of ['tags', 'moves']) {
      if (data.tagEdits[field] != null && (typeof data.tagEdits[field] !== 'object' || Array.isArray(data.tagEdits[field]))) {
        throw new Error('標籤設定格式有誤');
      }
    }
  }
  const courseIds = new Set();
  for (const course of data.courses) {
    if (course?.id != null && (typeof course.id !== 'string' || !course.id || courseIds.has(course.id))) {
      throw new Error('課程識別碼格式有誤');
    }
    courseIds.add(course?.id);
    if (!course || typeof course.name !== 'string' || !course.name.trim()
      || (course.tag != null && typeof course.tag !== 'string')
      || (course.note != null && typeof course.note !== 'string')
      || (course.section != null && typeof course.section !== 'string')
      || (course.customSlots != null && !Array.isArray(course.customSlots))
      || !Number.isFinite(Number(course.credit)) || Number(course.credit) < 0
      || (course.semester != null && !SEMESTERS.some(semester => semester.id === course.semester))) {
      throw new Error('課程名稱、學分或學期格式有誤');
    }
  }
}

/** Merge old per-scenario queues once, preserving repeated courses within a queue. */
function normalizeWorkspace(data) {
  if (data?.format && data.format !== 'college-planner-workspace') throw new Error('不支援的規劃檔案格式');
  if (data?.format && data.version !== 1) throw new Error('不支援的規劃檔案版本');
  const source = Array.isArray(data?.scenarios) ? data : {
    activeId: 'original', scenarios: [{ id: 'original', name: '匯入方案', plan: data }],
  };
  if (!source.scenarios.length) throw new Error('檔案沒有方案');
  const ids = new Set();
  const scenarios = source.scenarios.map(scenario => {
    if (!scenario || typeof scenario.id !== 'string' || !scenario.id
      || ids.has(scenario.id) || typeof scenario.name !== 'string' || !scenario.name.trim()) {
      throw new Error('方案名稱或識別碼格式有誤');
    }
    ids.add(scenario.id);
    validatePlan(scenario.plan);
    return { id: scenario.id, name: scenario.name, plan: migrate(scenario.plan) };
  });
  if (source.pendingTags != null && (!Array.isArray(source.pendingTags)
    || source.pendingTags.some(tag => !tag || typeof tag.id !== 'string' || typeof tag.label !== 'string'))) {
    throw new Error('共用待排標籤格式有誤');
  }
  const pendingTags = new Map((source.pendingTags || []).map(tag => [tag.id, tag]));
  for (const scenario of scenarios) {
    for (const tag of applyTagEdits(mergeModules(modulesFor(scenario.plan)), scenario.plan.tagEdits).tags) {
      pendingTags.set(tag.id, tag);
    }
  }
  const pendingCourses = [];
  const slots = new Map();
  const queues = [];
  if (source.pendingCourses != null) {
    validatePlan({ courses: source.pendingCourses });
    if (source.pendingCourses.some(course => course.semester)) throw new Error('共用待排課程不可包含學期排課');
    queues.push(migrate({ courses: source.pendingCourses }, false).courses);
  }
  queues.push(...scenarios.map(scenario => scenario.plan.courses.filter(course => !course.semester)));
  for (const queue of queues) {
    const occurrences = new Map();
    for (const course of queue) {
      const key = JSON.stringify([course.name.replace(/\s+/g, '').toLowerCase(), course.credit,
        course.tag, course.note || '', course.section, course.customSlots]);
      const occurrence = occurrences.get(key) || 0;
      occurrences.set(key, occurrence + 1);
      if (!slots.has(key)) slots.set(key, []);
      const matches = slots.get(key);
      if (matches[occurrence]) continue;
      const id = source.format && queue === queues[0] && typeof course.id === 'string'
        ? course.id : globalThis.crypto.randomUUID();
      const copy = { ...course, id, semester: null };
      matches[occurrence] = copy;
      pendingCourses.push(copy);
    }
  }
  for (const scenario of scenarios) {
    scenario.plan.courses = scenario.plan.courses.filter(course => course.semester);
  }
  return {
    format: 'college-planner-workspace', version: 1,
    activeId: ids.has(source.activeId) ? source.activeId : scenarios[0].id,
    scenarios, pendingCourses,
    pendingTags: [...pendingTags.values()].filter(tag => pendingCourses.some(course => course.tag === tag.id)),
  };
}

function visiblePendingCourses() {
  return workspace.pendingCourses.filter(course => !plan.courses.some(scheduled => scheduled.poolId === course.id));
}

function findCourse(id) {
  return plan.courses.find(course => course.id === id) || visiblePendingCourses().find(course => course.id === id);
}

/** 舊版規劃檔（v1 用 rulesetId ＋ options.minor）自動轉成 v2 的身分模組 */
function migrate(data, normalizeCourses = true) {
  const base = emptyPlan();
  const out = {
    ...base,
    majorId: data.majorId || base.majorId,
    version: PLAN_VERSION,
    options: { ...base.options, ...(data.options || {}) },
    fifthYear: {
      enabled: data.fifthYear?.enabled === true,
      terms: FIFTH_YEAR_TERMS.find(({ value }) => value === data.fifthYear?.terms)?.value || 'both',
    },
    identityIds: [...(data.identityIds || [])],
    customIdentities: [...(data.customIdentities || [])],
    // 舊版規劃檔沒有 section（選的班）與 customSlots（自訂時段），讀進來就是都還沒設。
    // 兩者只能擇一：檔案裡兩個都有時留自訂時段（畫面本來就以它為準），選班清掉
    courses: (data.courses || []).filter(course => String(course.name || '').replace(/\s+/g, '') !== '操行').map((c) => {
      const customSlots = slotsOrNull(c.customSlots);
      return {
        ...c,
        id: c.id || globalThis.crypto.randomUUID(),
        credit: Number(c.credit) || 0,
        section: customSlots ? null : c.section || null,
        customSlots,
      };
    }),
    // 舊版規劃檔沒有這個欄位，讀進來就是全部未鎖定
    lockedSemesters: [...(data.lockedSemesters || [])],
    exchangeSemesters: [...(data.exchangeSemesters || [])],
    approvedExchangeSemesters: [...(data.approvedExchangeSemesters || [])],
    tagEdits: { ...base.tagEdits, ...(data.tagEdits || {}) },
  };

  if (data.rulesetId && !data.majorId) {
    out.majorId = data.rulesetId === 'dongji-113' ? 'major.dongji-113' : data.rulesetId;
  }
  if (out.options.minor === 'qf' && !out.identityIds.includes('minor.qf')) {
    out.identityIds.push('minor.qf');
    out.courses.forEach((c) => {
      if (c.tag === 'tag.minor') c.tag = 'tag.minor-qf';
    });
  }
  // 舊匯入檔與本機資料一律移除個人欄位。
  delete out.meta;
  delete out.studentName;
  delete out.studentId;
  if (out.majorId !== DEFAULT_MAJOR_ID) { out.majorId = DEFAULT_MAJOR_ID; out.options = { ...base.options }; }
  const validIds = out.identityIds.filter(id => getModule(id)?.type === 'minor');
  out.identityIds = validIds.slice(0, 1);
  let hasMinor = out.identityIds.length > 0;
  const removed = validIds.slice(1).map(getModule);
  out.customIdentities = out.customIdentities.filter(c => {
    if (c.type !== 'minor') return true;
    if (!hasMinor) { hasMinor = true; return true; }
    removed.push(customModule(c));
    return false;
  });
  const removedTags = new Set(removed.flatMap(m => m.tags.map(t => t.id)));
  out.courses.forEach(c => { if (removedTags.has(c.tag)) c.tag = 'tag.major-elective'; });
  delete out.options.minor;
  delete out.rulesetId;
  if (normalizeCourses) out.courses.forEach(c => normalizePlanCourse(c, out.options));
  migrateProgramTags(out.courses, getModule(out.majorId));
  return out;
}

function save() {
  if (!persist) return;
  try {
    localStorage.setItem(SCENARIOS_KEY, JSON.stringify(workspace));
  } catch {
    /* 無痕模式或空間滿了：畫面照常運作，只是這次沒存起來 */
  }
}

function commit() {
  plan.courses.forEach(c => normalizePlanCourse(c, plan.options));
  migrateProgramTags(plan.courses, getModule(plan.majorId));
  const definitions = new Map(workspace.pendingTags.map(tag => [tag.id, tag]));
  for (const tag of currentTags()) definitions.set(tag.id, tag);
  workspace.pendingTags = [...definitions.values()].filter(tag =>
    workspace.pendingCourses.some(course => course.tag === tag.id));
  save();
  listeners.forEach((fn) => fn(plan));
}

/** 這個學期是否已鎖定。semester 為 null（＝待排清單）時一律視為未鎖定 */
function isLocked(semester) {
  return Boolean(semester) && (plan.lockedSemesters.includes(semester) || plan.exchangeSemesters.includes(semester));
}

/** 規劃學期的先後順序：y1s1 → 3、y1s2 → 4、y2s1 → 5 …，數字越小越早 */
function semesterOrder(semester) {
  const m = /^y(\d)s([12])$/.exec(semester || '');
  return m ? Number(m[1]) * 2 + Number(m[2]) : Infinity;
}

/* ── 選班 ────────────────────────────────── */
/** 規劃學期（y2s1）對到哪個學年度學期（'115-1'），由主修的入學年推算 */
function termKeyOf(semester) {
  return termOf(semester, getModule(plan.majorId)?.admissionYear)?.key || null;
}

/** 整理自訂時段：沒有任何有效節次就存成 null */
function slotsOrNull(slots) {
  const clean = cleanSlots(slots);
  return clean.length ? clean : null;
}

/**
 * 這門課的上課時段來源：有自訂時段就用自訂時段（包成跟開課資料一樣形狀的班），
 * 否則看選的班在它目前的學期還找不找得到（找得到就回傳那一班）
 */
function resolveSection(course) {
  if (course.customSlots && course.semester) return customSection(course.customSlots);
  if (!course.section || !course.semester) return null;
  return findSection(OFFERINGS, termKeyOf(course.semester), course.section);
}

/** 換學期或換主修後，選的班在新學期不存在的就清掉，讓使用者重選 */
function dropUnavailableSection(course) {
  if (course.section && course.semester && !resolveSection(course)) course.section = null;
}

/**
 * 排進學期時，同名的課只開一班就直接幫忙選；兩班以上要使用者自己挑。
 * 只在「排進學期」這一刻做，使用者手動取消選班後不會被自動選回來。
 */
function autoPickSection(course) {
  if (course.section || !course.semester) return;
  const list = sectionCandidates(OFFERINGS, termKeyOf(course.semester), { name: course.name });
  if (list.length === 1) course.section = list[0].no;
}

/** 排進學期後的選班整理：先清掉新學期沒有的班，再看能不能自動選 */
function settleSection(course) {
  dropUnavailableSection(course);
  autoPickSection(course);
}

/** 目前生效的身分模組（主修排第一） */
function modulesFor(plan) {
  const mods = [getModule(plan.majorId)].filter(Boolean);
  plan.identityIds.forEach((id) => {
    const m = getModule(id);
    if (m) mods.push(m);
  });
  plan.customIdentities.forEach((ci) => mods.push(customModule(ci)));
  return mods;
}

/** 目前身分組合（含使用者改過名、自己加的標籤）底下所有的標籤 */
function currentTags() {
  return applyTagEdits(mergeModules(modulesFor(plan)), plan.tagEdits).tags;
}

/** 主修指定的備用標籤（例：動機系的「主修選修」）；主修沒指定時回傳 null */
function fallbackTag() {
  const id = getModule(plan.majorId)?.fallbackTag;
  return currentTags().find((t) => t.id === id) || null;
}

/**
 * 換主修或取消身分後，標籤在目前身分組合裡已經不存在的課，改掛主修的備用標籤
 * （主修沒指定就變成未設標籤）。沒設標籤、或標籤還在的課不動；鎖住的學期一樣改（鎖只管位置）。
 */
function retagOrphans() {
  const known = new Set(currentTags().map((t) => t.id));
  const fallback = fallbackTag()?.id || null;
  plan.courses.forEach((c) => {
    if (c.tag && !known.has(c.tag)) c.tag = fallback;
  });
}

/* ── 對外 ────────────────────────────────── */
export const store = {
  get activeScenarioId() {
    return workspace.activeId;
  },
  get pendingTagDefinitions() {
    const tags = new Map([...ALL_MODULES.flatMap(module => module.tags || []), ...workspace.pendingTags].map(tag => [tag.id, tag]));
    for (const scenario of workspace.scenarios) {
      for (const tag of applyTagEdits(mergeModules(modulesFor(scenario.plan)), scenario.plan.tagEdits).tags) {
        tags.set(tag.id, tag);
      }
    }
    return tags;
  },
  get scenarios() {
    return workspace.scenarios.map(({ id, name }) => ({ id, name }));
  },
  get scenarioSummaries() {
    return workspace.scenarios.map(({ name, plan }) => {
      const modules = modulesFor(plan);
      const report = evaluate(plan, mergeModules(modules));
      return {
        name,
        minor: modules.slice(1).map(module => module.label).join('、'),
        earned: report.credit.total.earned,
        target: report.credit.total.target,
        programs: report.programs.programs.filter(program => report.programs.recognized.includes(program.id)).map(program => program.label).join('、'),
        exchange: SEMESTERS.filter(sem => plan.exchangeSemesters.includes(sem.id)).map(sem => sem.year + sem.term).join('、'),
      };
    });
  },
  addScenario(name, copyCurrent) {
    const label = name.trim();
    if (!label) return false;
    const id = globalThis.crypto.randomUUID();
    workspace.scenarios.push({ id, name: label, plan: copyCurrent ? structuredClone(plan) : emptyPlan() });
    activateScenario(id);
    return true;
  },
  selectScenario: activateScenario,
  get plan() {
    return { ...plan, courses: [...plan.courses, ...visiblePendingCourses()] };
  },
  /** 合併所有身分模組後的規則集，引擎吃這個 */
  get ruleset() {
    return mergeModules(modulesFor(plan));
  },
  get modules() {
    return modulesFor(plan);
  },
  /** 換主修或取消身分時，標籤對不上的課會改掛的標籤 { id, label, … }；沒有時為 null */
  get fallbackTag() {
    return fallbackTag();
  },
  /* 自動保存開關 */
  get persistEnabled() {
    return persist;
  },
  setPersist(on) {
    persist = Boolean(on);
    try {
      localStorage.setItem(PERSIST_KEY, persist ? 'on' : 'off');
    } catch {
      /* 無痕模式：這次切換仍有效，下次開站會回到預設的關閉 */
    }
    if (persist) save();
    else clearStoredPlan(); // 關掉時把已存的規劃一併刪除，不留痕跡
    commit();
  },

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  /* 身分別 */
  setMajor(id) {
    if (id !== DEFAULT_MAJOR_ID || id === plan.majorId) return;
    plan.majorId = id;
    plan.options = {};
    // 入學年不同，同一個「大二上」就對到不同學年度，選過的班可能不存在了。
    // 只有「原本有選班、因此被清掉」的課才自動補選；原本沒選班（含使用者手動取消）的維持不選
    plan.courses.forEach((c) => {
      const had = c.section;
      dropUnavailableSection(c);
      if (had && !c.section) autoPickSection(c);
    });
    retagOrphans();
    commit();
  },
  addIdentity(id) {
    if (getModule(id)?.type !== 'minor') return false;
    if (plan.identityIds.includes(id)) return false;
    this.selectMinor(id);
    return true;
  },
  /** 輔系最多一個；切換後保留課程，舊輔系標籤轉為主修選修。 */
  selectMinor(id) {
    const builtin = getModule(id)?.type === 'minor';
    const custom = plan.customIdentities.some(c => c.id === id && c.type === 'minor');
    if (id && !builtin && !custom) return false;
    plan.identityIds = builtin ? [id] : [];
    plan.customIdentities = plan.customIdentities.filter(c => c.type !== 'minor' || c.id === id);
    retagOrphans();
    commit();
    return true;
  },
  addCustomIdentity({ type, label, credits }) {
    const id = 'custom.' + Date.now().toString(36);
    plan.customIdentities.push({ id, type, label, credits: Number(credits) || 0 });
    if (type === 'minor') this.selectMinor(id);
    else commit();
    return id;
  },
  /** 移除身分：回傳會被連帶改標籤的課程數，讓 UI 先問過使用者 */
  identityCourseCount(id) {
    const mod = getModule(id) || customModule(plan.customIdentities.find((c) => c.id === id) || {});
    const tagIds = (mod.tags || []).map((t) => t.id);
    return plan.courses.filter((c) => tagIds.includes(c.tag)).length;
  },
  removeIdentity(id) {
    plan.identityIds = plan.identityIds.filter((x) => x !== id);
    plan.customIdentities = plan.customIdentities.filter((x) => x.id !== id);
    retagOrphans(); // 掛著這個身分標籤的課改掛主修的備用標籤
    commit();
  },

  setOption(key, value) {
    plan.options[key] = value;
    commit();
  },

  get visibleSemesters() {
    const { enabled, terms } = plan.fifthYear;
    return SEMESTERS.filter(({ id }) => {
      if (id === 'y5s1') return enabled && terms !== 'lower';
      if (id === 'y5s2') return enabled && terms !== 'upper';
      return true;
    });
  },
  setFifthYearEnabled(enabled) {
    plan.fifthYear.enabled = Boolean(enabled);
    commit();
  },
  setFifthYearTerms(terms) {
    if (!FIFTH_YEAR_TERMS.some(({ value }) => value === terms)) return;
    plan.fifthYear.terms = terms;
    commit();
  },

  /* 課程 */
  addCourse({ name, credit, tag, semester = null, note = '' }) {
    const course = {
      id: 'c' + ++uid,
      name: String(name).trim(),
      credit: Number(credit) || 0,
      tag: tag || null,
      semester,
      note,
      section: null,
      customSlots: null,
    };
    normalizePlanCourse(course, plan.options);
    migrateProgramTags([course], getModule(plan.majorId));
    autoPickSection(course);
    if (semester) plan.courses.push(course);
    else workspace.pendingCourses.push(course);
    commit();
    return course;
  },
  addCourses(list) {
    const added = list.map((c) => ({
      id: 'c' + ++uid,
      name: String(c.name).trim(),
      credit: Number(c.credit) || 0,
      tag: c.tag || null,
      semester: c.semester || null,
      note: c.note || '',
      section: c.section || null,
      customSlots: null,
    }));
    added.forEach(course => {
      normalizePlanCourse(course, plan.options);
      settleSection(course);
    });
    migrateProgramTags(added, getModule(plan.majorId));
    plan.courses.push(...added.filter(course => course.semester));
    workspace.pendingCourses.push(...added.filter(course => !course.semester));
    commit();
    return added;
  },
  updateCourse(id, patch) {
    const c = findCourse(id);
    if (!c || isLocked(c.semester)) return;
    Object.assign(c, patch);
    normalizePlanCourse(c, plan.options);
    migrateProgramTags([c], getModule(plan.majorId));
    commit();
  },
  removeCourse(id) {
    const c = findCourse(id);
    if (!c || isLocked(c.semester)) return;
    if (c.semester) plan.courses = plan.courses.filter((x) => x.id !== id);
    else workspace.pendingCourses = workspace.pendingCourses.filter(course => course.id !== id);
    commit();
  },
  removeUnscheduledCourses() {
    const ids = new Set(visiblePendingCourses().map(course => course.id));
    if (!ids.size) return 0;
    workspace.pendingCourses = workspace.pendingCourses.filter(course => !ids.has(course.id));
    commit();
    return ids.size;
  },
  assign(id, semester) {
    const course = findCourse(id);
    if (!course || course.semester === semester) return false;
    if (isLocked(course.semester) || isLocked(semester)) return false;
    if (semester && !SEMESTERS.some(candidate => candidate.id === semester)) return false;
    if (!course.semester) {
      const scheduled = { ...structuredClone(course), id: 'c' + ++uid, poolId: course.id, semester };
      scheduled.customSlots = null;
      settleSection(scheduled);
      plan.courses.push(scheduled);
    } else if (semester) {
      course.semester = semester;
      course.customSlots = null;
      settleSection(course);
    } else {
      const pool = workspace.pendingCourses.find(pending => pending.id === course.poolId);
      if (!pool) {
        workspace.pendingCourses.push({ ...structuredClone(course), id: globalThis.crypto.randomUUID(),
          poolId: undefined, semester: null, customSlots: null });
      }
      plan.courses = plan.courses.filter(candidate => candidate.id !== course.id);
    }
    commit();
    return true;
  },

  /* 選班：section 是開課資料裡的科號，null＝還沒選 */
  /** 規劃學期對到的學年度學期，例 'y2s1' → '115-1'；沒有入學年時回傳 null */
  termKeyOf,
  /** 這門課目前選的班（含時段、教室）；沒選或在這學期找不到時回傳 null */
  sectionOf: resolveSection,
  /**
   * 這門課是不是排到了開課資料裡沒開過的學期（例：只在上學期出現過，卻排在下學期）。
   * 回傳 { term, terms } 或 null。已選班、有自訂時段、還在待排課程裡的課不提醒。
   */
  termHintOf(course) {
    if (!course || !course.semester || course.section || course.customSlots) return null;
    return termHint(OFFERINGS, course.name, termKeyOf(course.semester));
  },
  /**
   * 擋修提醒：開課資料裡這門課有擋修條件，而先修課沒有排在「更早的學期」。
   * 回傳 { text, audience, unmet } 或 null（沒有擋修、條件都滿足、或還在待排課程裡）。
   *   text  擋修原文；unmet 沒滿足的那幾組條件（形狀見 engine 的 checkPrereq）
   * 成績無從得知，只看有沒有排。
   */
  prereqHintOf(course) {
    if (!course || !course.semester) return null;
    const text = prereqTextFor(OFFERINGS, { section: resolveSection(course), name: course.name });
    const parsed = parsePrereq(text);
    if (!parsed) return null;
    const mine = semesterOrder(course.semester);
    const earlier = plan.courses
      .filter((c) => c.semester && semesterOrder(c.semester) < mine)
      .map((c) => c.name);
    const unmet = checkPrereq(parsed, earlier);
    return unmet.length ? { text, audience: parsed.audience, unmet } : null;
  },
  /** 選班。只能選目前學期找得到的科號；傳 null 取消選班 */
  setSection(id, no) {
    const c = findCourse(id);
    if (!c || isLocked(c.semester)) return false;
    if (no && !findSection(OFFERINGS, termKeyOf(c.semester), no)) return false;
    c.section = no || null;
    if (no) c.customSlots = null; // 選了班就改用那一班的時段，自訂時段作廢
    commit();
    return true;
  },
  /**
   * 自訂時段：開課資料裡沒有的課，自己設定上課節次，例 ['M3', 'M4']。
   * 設了就取代選的班（兩者只能有一個）；傳空陣列或 null 清除。
   * 課要已經排進學期、而且學期沒鎖住才能設。
   */
  setCustomSlots(id, slots) {
    const c = findCourse(id);
    if (!c || !c.semester || isLocked(c.semester)) return false;
    c.customSlots = slotsOrNull(slots);
    if (c.customSlots) c.section = null;
    commit();
    return true;
  },
  hasCourse(name) {
    const key = String(name).replace(/\s+/g, '').toLowerCase();
    return this.plan.courses.some((c) => c.name.replace(/\s+/g, '').toLowerCase() === key);
  },

  /* 學期鎖定：鎖住的學期不接受搬入、搬出，裡面的課也不能改標籤或備註 */
  isSemesterLocked: isLocked,
  isExchangeSemester(semester) {
    return plan.exchangeSemesters.includes(semester);
  },
  toggleExchangeSemester(semester) {
    if (!SEMESTERS.some(({ id }) => id === semester)) return;
    const index = plan.exchangeSemesters.indexOf(semester);
    if (index >= 0) {
      plan.exchangeSemesters.splice(index, 1);
      plan.approvedExchangeSemesters = plan.approvedExchangeSemesters.filter(id => id !== semester);
    }
    else {
      plan.exchangeSemesters.push(semester);
    }
    commit();
  },
  isExchangeApproved(semester) {
    return plan.approvedExchangeSemesters.includes(semester);
  },
  toggleExchangeApproval(semester) {
    if (!this.isExchangeSemester(semester)) return;
    plan.approvedExchangeSemesters = this.isExchangeApproved(semester)
      ? plan.approvedExchangeSemesters.filter(id => id !== semester)
      : [...plan.approvedExchangeSemesters, semester];
    commit();
  },
  toggleSemesterLock(semester) {
    if (!semester || this.isExchangeSemester(semester)) return false;
    const next = !isLocked(semester);
    plan.lockedSemesters = next
      ? [...plan.lockedSemesters, semester]
      : plan.lockedSemesters.filter((s) => s !== semester);
    commit();
    return next;
  },

  /* 標籤編輯 */
  editTag(tagId, patch) {
    plan.tagEdits.tags[tagId] = { ...(plan.tagEdits.tags[tagId] || {}), ...patch };
    commit();
  },
  moveTag(tagId, bucketId) {
    plan.tagEdits.moves[tagId] = bucketId;
    commit();
  },
  addCustomTag({ id, label, color, bucket }) {
    plan.tagEdits.custom.push({ id, label, color, bucket });
    commit();
  },
  removeCustomTag(tagId) {
    plan.tagEdits.custom = plan.tagEdits.custom.filter((t) => t.id !== tagId);
    plan.courses.forEach((c) => {
      if (c.tag === tagId) c.tag = null;
    });
    commit();
  },
  resetTagEdits() {
    plan.tagEdits = { tags: {}, moves: {}, custom: [] };
    commit();
  },

  /* 跨裝置備份包含全部方案和共用待排課程。 */
  exportWorkspace() {
    return JSON.stringify({ ...workspace, exportedAt: new Date().toISOString() }, null, 2);
  },
  previewImport(json) {
    const next = normalizeWorkspace(typeof json === 'string' ? JSON.parse(json) : json);
    return { scenarios: next.scenarios.length, pending: next.pendingCourses.length,
      scheduled: next.scenarios.reduce((count, scenario) => count + scenario.plan.courses.length, 0) };
  },
  importWorkspace(json) {
    const next = normalizeWorkspace(typeof json === 'string' ? JSON.parse(json) : json);
    workspace = next;
    plan = workspace.scenarios.find(scenario => scenario.id === workspace.activeId).plan;
    uid = lastCourseId();
    commit();
  },

  /* 檔案 */
  exportPlan() {
    return JSON.stringify(this.plan, null, 2);
  },
  importPlan(json) {
    const data = typeof json === 'string' ? JSON.parse(json) : json;
    if (!data || !Array.isArray(data.courses)) throw new Error('這個檔案裡沒有課程資料');
    const current = workspace.scenarios.find(scenario => scenario.id === workspace.activeId);
    const next = normalizeWorkspace({ ...workspace, scenarios: workspace.scenarios.map(scenario =>
      scenario === current ? { ...scenario, plan: data } : scenario) });
    workspace = next;
    plan = workspace.scenarios.find(scenario => scenario.id === workspace.activeId).plan;
    uid = lastCourseId();
    commit();
  },
  reset() {
    plan = emptyPlan();
    workspace.scenarios.find(scenario => scenario.id === workspace.activeId).plan = plan;
    uid = lastCourseId();
    commit();
  },
};
