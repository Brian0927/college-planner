/**
 * ui/views/help.js — 使用說明
 *
 * 第一次造訪自動彈出一次（用 localStorage 記住看過了），
 * 之後可以按右上角「使用說明」按鈕隨時再打開。
 */

const SEEN_KEY = 'credit-planner/help-seen';

const SECTIONS = [
  {
    title: '1. 修業設定',
    body: '設定主修、輔系和英文修課方案。主修區的學程進度依實際排課計算，學程與建議年級選單可用於篩選規定科目。',
  },
  {
    title: '2. 規定科目匯入',
    body: '一鍵把主修（及所選身分模組）的規定必修科目加進待排課程，不用自己一門一門手動輸入。',
  },
  {
    title: '3. 新增課程',
    body: '手動新增選修課、通識課或任何規定科目以外的課程，填課名、學分、標籤即可。',
  },
  {
    title: '4. 待排課程',
    body: '待排課程由所有方案共用，新增、編輯或刪除會同步。排入學期後，各方案保有獨立排課副本。可搜尋課名，並用卡片下拉選單更改分類。',
  },
  {
    title: '5. 四年課表',
    body: '把待排課程拖曳到對應學期的格子裡完成排課；也可以先點卡片選取、再點學期格子。拖回「待排課程」區可以取消排課。標題旁可以切換成「週課表」：每學期一張週一到週五的節次表，選好班就會排進對應的時段，衝堂的格子會標紅；兩種模式是同一份資料，在哪一邊移動課程都會同步。',
  },
  {
    title: '6. 判定結果',
    body: '依大類 / 項目顯示學分認列進度與是否達成畢業門檻。右上角「標籤設定」可以調整某個標籤要歸屬到哪個項目。判定結果僅供規劃參考，實際畢業資格以系辦與教務處公告為準。',
  },
];

const TIPS = [
  '右上角「自動保存」預設關閉，關掉分頁或重新整理就會清空；打開後規劃只會存在這個瀏覽器裡，不會上傳、不會跨裝置同步。',
  '用「新增方案」建立空白方案或複製目前方案，並用「比較方案」查看學分、輔系、學程及交換學期。',
  '用「匯出資料」下載全部方案與共用待排課程，在另一裝置按「匯入資料」選取同一份 JSON 檔。確認匯入後會取代該裝置原有的全部方案與待排資料。',
  '「清空目前方案」清除該方案的學期排課與設定；共用待排清單可用「刪除全部待排」管理。',
];

export function openHelp() {
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="使用說明">
      <h3>使用說明</h3>
      <p class="sub">這份規劃表分成六個步驟，由左而右、由上而下依序完成即可。</p>

      ${SECTIONS.map(
        (s) => `
        <div style="margin-bottom:12px">
          <div style="font-weight:600;font-size:13px;margin-bottom:3px">${s.title}</div>
          <div style="font-size:12.5px;color:var(--ink-soft);line-height:1.6">${s.body}</div>
        </div>`
      ).join('')}

      <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--hairline)">
        <div style="font-weight:600;font-size:13px;margin-bottom:6px">小提醒</div>
        <ul style="margin:0;padding-left:18px;font-size:12.5px;color:var(--ink-soft);line-height:1.7">
          ${TIPS.map((t) => `<li>${t}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-actions">
        <span class="spacer"></span>
        <button class="btn-ghost" id="helpClose" type="button">知道了</button>
      </div>
    </div>`;

  document.body.appendChild(overlay);

  const close = () => overlay.remove();
  overlay.addEventListener('click', (e) => e.target === overlay && close());
  overlay.querySelector('#helpClose').addEventListener('click', close);
  document.addEventListener('keydown', function onKey(e) {
    if (e.key === 'Escape') {
      close();
      document.removeEventListener('keydown', onKey);
    }
  });
}

/** 第一次造訪才自動跳出；無痕模式讀不到 localStorage 就當作沒看過，照樣顯示，只是記不住 */
export function maybeAutoShowHelp() {
  let seen = false;
  try {
    seen = localStorage.getItem(SEEN_KEY) === 'yes';
  } catch {
    seen = false;
  }
  if (seen) return;
  openHelp();
  try {
    localStorage.setItem(SEEN_KEY, 'yes');
  } catch {
    /* 無痕模式：這次照樣顯示過了，下次開站會再顯示一次，沒關係 */
  }
}
