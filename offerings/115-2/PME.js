/**
 * offerings/115-2/PME.js — 115 學年度第 2 學期・動機系（PME）開課資料（暫定版）
 *
 * 來源：清華大學課務組「全校課程探索與查詢平台」（Beta），查詢範圍 115下，2026-12-16 抓取。
 *   https://curricul.site.nthu.edu.tw/p/404-1208-318709.php?Lang=zh-tw
 * 平台說明：非即時連線校內課程資料庫；115下資料依預排課程分批更新，
 *   預計 12/28 第 1 次選課開始前再更新一次，查詢結果可能未臻完整。
 *
 * 平台只提供科號、課名、教師、學分、時間、授課語言，所以：
 *   - 教室（room）、人數上限、修課人數、備註、限修條件一律留空（null 或 ""）。
 *   - 沒有班級課表，classes 與 listings 留空；外系開給本系的必修（化學、體育等）不在這份。
 *   - 同一門課多個班別時，平台卡片只顯示一班，其餘班別從「各學期明細」補齊。
 *   - offeredInEnglish 依平台標示；平台沒標的沿用 114-2 同科號的值。
 *   - prereq（擋修）沿用 114-2 同科號的資料，115-2 是否相同尚未核對。
 * 能連上校務資訊系統時，請改用 tools/extract-offerings.js 重新產生正式版。
 */

export default {
  "id": "offerings.115-2.PME",
  "semester": "115-2",
  "year": 115,
  "term": 2,
  "dept": "PME",
  "deptName": "動機系",
  "deptNameEn": "Department of Power Mechanical Engineering",
  "source": "清華大學課務組・全校課程探索與查詢平台（Beta，115下預排資料）",
  "fetchedAt": "2026-12-16",
  "classes": [],
  "courses": [
    {
      "no": "PME 101601",
      "name": "工場實習",
      "nameEn": "Work Shop Practices",
      "credit": 1,
      "time": "W6W7W8",
      "meetings": [
        {
          "slots": [
            "W6",
            "W7",
            "W8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "李明蒼"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 101602",
      "name": "工場實習",
      "nameEn": "Work Shop Practices",
      "credit": 1,
      "time": "R6R7R8",
      "meetings": [
        {
          "slots": [
            "R6",
            "R7",
            "R8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "李明蒼"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 101701",
      "name": "機械設計製圖",
      "nameEn": "Computer Aided Machine Design & Drawing",
      "credit": 3,
      "time": "F5F6F7",
      "meetings": [
        {
          "slots": [
            "F5",
            "F6",
            "F7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "劉俊賢"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 101900",
      "name": "機械設計製圖實作",
      "nameEn": "Practical Mechanical Computer Aided Design and Drawing (Practical ME CADD)",
      "credit": 3,
      "time": "F2F3F4",
      "meetings": [
        {
          "slots": [
            "F2",
            "F3",
            "F4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "劉俊賢"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 134101",
      "name": "應用力學一",
      "nameEn": "Applied Mechanics I",
      "credit": 2,
      "time": "R5R6",
      "meetings": [
        {
          "slots": [
            "R5",
            "R6"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "江國寧"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 134102",
      "name": "應用力學一",
      "nameEn": "Applied Mechanics I",
      "credit": 2,
      "time": "T5T6",
      "meetings": [
        {
          "slots": [
            "T5",
            "T6"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "佐藤隆昭"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 200201",
      "name": "工程數學二",
      "nameEn": "Engineering Mathematics II",
      "credit": 3,
      "time": "M3M4W2",
      "meetings": [
        {
          "slots": [
            "M3",
            "M4",
            "W2"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "田孟軒"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 200202",
      "name": "工程數學二",
      "nameEn": "Engineering Mathematics II",
      "credit": 3,
      "time": "M3M4W2",
      "meetings": [
        {
          "slots": [
            "M3",
            "M4",
            "W2"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "森川響二朗"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 210401",
      "name": "基礎熱流學二",
      "nameEn": "Thermal and fluid Science (II)",
      "credit": 3,
      "time": "M5R5R6",
      "meetings": [
        {
          "slots": [
            "M5",
            "R5",
            "R6"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "陳玉彬"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 210402",
      "name": "基礎熱流學二",
      "nameEn": "Thermal and fluid Science (II)",
      "credit": 3,
      "time": "M5R5R6",
      "meetings": [
        {
          "slots": [
            "M5",
            "R5",
            "R6"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "楊佩良"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 234200",
      "name": "應用力學二",
      "nameEn": "Applied Mechanics (II)",
      "credit": 2,
      "time": "T7T8",
      "meetings": [
        {
          "slots": [
            "T7",
            "T8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "李昌駿"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 300600",
      "name": "材料科學導論",
      "nameEn": "Introduction to Materials Science",
      "credit": 3,
      "time": "M3M4R4",
      "meetings": [
        {
          "slots": [
            "M3",
            "M4",
            "R4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "徐文光"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 301000",
      "name": "微系統概論一",
      "nameEn": "Introduction to Microsystem Technology (I)",
      "credit": 3,
      "time": "F6F7F8",
      "meetings": [
        {
          "slots": [
            "F6",
            "F7",
            "F8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "方維倫"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 301101",
      "name": "固體力學與奈米材料實驗",
      "nameEn": "Solid Mechanics and Nanomaterials Laboratory",
      "credit": 1,
      "time": "M5M6M7M8",
      "meetings": [
        {
          "slots": [
            "M5",
            "M6",
            "M7",
            "M8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "方維倫"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 301102",
      "name": "固體力學與奈米材料實驗",
      "nameEn": "Solid Mechanics and Nanomaterials Laboratory",
      "credit": 1,
      "time": "T5T6T7T8",
      "meetings": [
        {
          "slots": [
            "T5",
            "T6",
            "T7",
            "T8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "方維倫"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 301103",
      "name": "固體力學與奈米材料實驗",
      "nameEn": "Solid Mechanics and Nanomaterials Laboratory",
      "credit": 1,
      "time": "R5R6R7R8",
      "meetings": [
        {
          "slots": [
            "R5",
            "R6",
            "R7",
            "R8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "方維倫"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 312000",
      "name": "熱傳與質傳學",
      "nameEn": "Heat and Mass Transfer",
      "credit": 3,
      "time": "W5W6W7",
      "meetings": [
        {
          "slots": [
            "W5",
            "W6",
            "W7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "王訓忠"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 320101",
      "name": "電子學一",
      "nameEn": "Electronics I",
      "credit": 3,
      "time": "W3W4F3",
      "meetings": [
        {
          "slots": [
            "W3",
            "W4",
            "F3"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "黃靖欹"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 320102",
      "name": "電子學一",
      "nameEn": "Electronics I",
      "credit": 3,
      "time": "W3W4F3F4",
      "meetings": [
        {
          "slots": [
            "W3",
            "W4",
            "F3",
            "F4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "陳榮順"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 320301",
      "name": "電子電路實驗一",
      "nameEn": "Microelectronics Labs. (I)",
      "credit": 1,
      "time": "M6M7M8",
      "meetings": [
        {
          "slots": [
            "M6",
            "M7",
            "M8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "黃靖欹"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 320302",
      "name": "電子電路實驗一",
      "nameEn": "Microelectronics Labs. (I)",
      "credit": 1,
      "time": "W6W7W8",
      "meetings": [
        {
          "slots": [
            "W6",
            "W7",
            "W8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "陳榮順"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 320800",
      "name": "控制系統二",
      "nameEn": "Control System II",
      "credit": 3,
      "time": "T7T8W6",
      "meetings": [
        {
          "slots": [
            "T7",
            "T8",
            "W6"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "葉廷仁"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 320900",
      "name": "邏輯設計與應用",
      "nameEn": "Logic Design and Applications",
      "credit": 3,
      "time": "T3T4R3",
      "meetings": [
        {
          "slots": [
            "T3",
            "T4",
            "R3"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "陳致真"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 331000",
      "name": "高等材料力學",
      "nameEn": "Advanced Strength of Materials",
      "credit": 3,
      "time": "T3T4R3R4",
      "meetings": [
        {
          "slots": [
            "T3",
            "T4",
            "R3",
            "R4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "王偉中"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 332000",
      "name": "振動學",
      "nameEn": "Mechanical Vibrations",
      "credit": 3,
      "time": "F2F3F4",
      "meetings": [
        {
          "slots": [
            "F2",
            "F3",
            "F4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "李銘晃"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 334900",
      "name": "奈米科技與應用",
      "nameEn": "Nanotechnology and its applications",
      "credit": 3,
      "time": "M2M3M4",
      "meetings": [
        {
          "slots": [
            "M2",
            "M3",
            "M4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "李銘晃"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 343600",
      "name": "光機電系統設計",
      "nameEn": "Opto-Mechatronic Systems Design",
      "credit": 3,
      "time": "W3W4Wn",
      "meetings": [
        {
          "slots": [
            "W3",
            "W4",
            "Wn"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "黃柏瀚"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 400200",
      "name": "專題研究二",
      "nameEn": "Research on special topics(Ⅱ)",
      "credit": 2,
      "time": "",
      "meetings": [],
      "teachers": [
        "指導教授"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": "擋修對象 : 動機系\n先修科目 :\n專題研究一-成績需C-以上\n上述條件一定要有，則不擋修。",
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 400300",
      "name": "專題研究一",
      "nameEn": "Research on special topics",
      "credit": 1,
      "time": "",
      "meetings": [],
      "teachers": [
        "指導教授"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 400700",
      "name": "機器人製作與競賽實務專題",
      "nameEn": "Design and Manufacture for Robot Competition Project",
      "credit": 2,
      "time": "WaWbWc",
      "meetings": [
        {
          "slots": [
            "Wa",
            "Wb",
            "Wc"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "陳榮順"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 403100",
      "name": "工程光學",
      "nameEn": "Engineering Optics",
      "credit": 3,
      "time": "M5M6M7",
      "meetings": [
        {
          "slots": [
            "M5",
            "M6",
            "M7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "王威智"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 442600",
      "name": "磁性元件概論",
      "nameEn": "Introduction to Magnetic Devices",
      "credit": 3,
      "time": "T6T7T8",
      "meetings": [
        {
          "slots": [
            "T6",
            "T7",
            "T8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "賴梅鳳"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 443100",
      "name": "智慧製造導論",
      "nameEn": "Introduction of Intelligent Manufacturing",
      "credit": 3,
      "time": "M6M7M8",
      "meetings": [
        {
          "slots": [
            "M6",
            "M7",
            "M8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "劉俊葳"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 500000",
      "name": "書報討論",
      "nameEn": "Seminar",
      "credit": 1,
      "time": "R7R8",
      "meetings": [
        {
          "slots": [
            "R7",
            "R8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "徐勝均"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 500500",
      "name": "高等應用數學",
      "nameEn": "Advanced Applied Mathematics",
      "credit": 3,
      "time": "R5R6R7",
      "meetings": [
        {
          "slots": [
            "R5",
            "R6",
            "R7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "許文震"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 502100",
      "name": "生物力學",
      "nameEn": "Biomechanics",
      "credit": 3,
      "time": "W5W6W7",
      "meetings": [
        {
          "slots": [
            "W5",
            "W6",
            "W7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "楊佩良"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 511200",
      "name": "氣體動力學",
      "nameEn": "Gas Phase Dynamics",
      "credit": 3,
      "time": "F5F6F7",
      "meetings": [
        {
          "slots": [
            "F5",
            "F6",
            "F7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "黃智永"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 511500",
      "name": "可壓縮流體力學",
      "nameEn": "Compressible Flow",
      "credit": 3,
      "time": "W2W3W4",
      "meetings": [
        {
          "slots": [
            "W2",
            "W3",
            "W4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "賴君亮"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 512200",
      "name": "熱對流",
      "nameEn": "Heat Convection",
      "credit": 3,
      "time": "R4R5R6",
      "meetings": [
        {
          "slots": [
            "R4",
            "R5",
            "R6"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "劉通敏"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 512800",
      "name": "冷凍空調系統模擬與熱交換",
      "nameEn": "Heat exchangers and System simulation of HVAC",
      "credit": 3,
      "time": "M2M3M4",
      "meetings": [
        {
          "slots": [
            "M2",
            "M3",
            "M4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "陳理定"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 514400",
      "name": "兩相流",
      "nameEn": "Two-Phase Flow",
      "credit": 3,
      "time": "M5M6M7",
      "meetings": [
        {
          "slots": [
            "M5",
            "M6",
            "M7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "李明蒼"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 514700",
      "name": "IC封裝模流分析",
      "nameEn": "Mold Flow in IC Packaging",
      "credit": 3,
      "time": "W6W7W8",
      "meetings": [
        {
          "slots": [
            "W6",
            "W7",
            "W8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "李雄略"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 515000",
      "name": "渦輪機",
      "nameEn": "Gas Turbine Theory",
      "credit": 3,
      "time": "T3T4R3",
      "meetings": [
        {
          "slots": [
            "T3",
            "T4",
            "R3"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "蔣小偉"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 517000",
      "name": "生醫微熱流",
      "nameEn": "Thermo-fluidics in Bio-MEMS",
      "credit": 3,
      "time": "T5T6T7",
      "meetings": [
        {
          "slots": [
            "T5",
            "T6",
            "T7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "森川響二朗"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 517100",
      "name": "血液動力學之工程應用",
      "nameEn": "Engineering in hemodynamics",
      "credit": 3,
      "time": "T1T2T3",
      "meetings": [
        {
          "slots": [
            "T1",
            "T2",
            "T3"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "陳嘉元"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 520600",
      "name": "聲學陣列信號處理",
      "nameEn": "Microphone Array Signal Processing",
      "credit": 3,
      "time": "M3M4W4",
      "meetings": [
        {
          "slots": [
            "M3",
            "M4",
            "W4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "白明憲"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 520800",
      "name": "強化學習與最佳控制",
      "nameEn": "Reinforcement Learning and Optimal Control",
      "credit": 3,
      "time": "T3T4R3",
      "meetings": [
        {
          "slots": [
            "T3",
            "T4",
            "R3"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "徐勝均"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 523300",
      "name": "生醫微系統",
      "nameEn": "Biomedical Microsystem",
      "credit": 3,
      "time": "F2F3F4",
      "meetings": [
        {
          "slots": [
            "F2",
            "F3",
            "F4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "洪健中"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 525600",
      "name": "移動機器人與自駕車",
      "nameEn": "Mobile Robots and Self-Driving Cars",
      "credit": 3,
      "time": "FnF5F6",
      "meetings": [
        {
          "slots": [
            "Fn",
            "F5",
            "F6"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "劉晉良"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 526000",
      "name": "機器人學",
      "nameEn": "Robotics",
      "credit": 3,
      "time": "M7M8W7",
      "meetings": [
        {
          "slots": [
            "M7",
            "M8",
            "W7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "葉廷仁"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 535200",
      "name": "振動控制",
      "nameEn": "Vibration Control",
      "credit": 3,
      "time": "M5M6M7",
      "meetings": [
        {
          "slots": [
            "M5",
            "M6",
            "M7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "張禎元"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 536900",
      "name": "光學檢測",
      "nameEn": "Optical Methodologies for Mechanics and Industrial Applications",
      "credit": 3,
      "time": "T5T6T7",
      "meetings": [
        {
          "slots": [
            "T5",
            "T6",
            "T7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "聘任中"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 537300",
      "name": "摩擦力學",
      "nameEn": "Mechanics of Friction",
      "credit": 3,
      "time": "M2M3M4",
      "meetings": [
        {
          "slots": [
            "M2",
            "M3",
            "M4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "佐藤隆昭"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 537400",
      "name": "波動力學",
      "nameEn": "Wave Propagation in Elastic Solids",
      "credit": 3,
      "time": "F2F3F4",
      "meetings": [
        {
          "slots": [
            "F2",
            "F3",
            "F4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "聘任中"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 543100",
      "name": "電腦輔助製造專題",
      "nameEn": "Special Topics in Computer-Aided Manufacturing",
      "credit": 3,
      "time": "R2R3R4",
      "meetings": [
        {
          "slots": [
            "R2",
            "R3",
            "R4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "曹哲之"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 543200",
      "name": "製造技術專題",
      "nameEn": "Special Topics in Manufacturing Technology",
      "credit": 3,
      "time": "M2M3M4",
      "meetings": [
        {
          "slots": [
            "M2",
            "M3",
            "M4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "劉俊葳"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 544100",
      "name": "微小尺度系統設計與製作技術",
      "nameEn": "Design and manufacture of miniaturized systems",
      "credit": 3,
      "time": "M6M7M8",
      "meetings": [
        {
          "slots": [
            "M6",
            "M7",
            "M8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "賴梅鳳"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 544200",
      "name": "微奈米製造技術",
      "nameEn": "Micro and Nano Fabrication Technology",
      "credit": 3,
      "time": "F5F6F7",
      "meetings": [
        {
          "slots": [
            "F5",
            "F6",
            "F7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "傅建中"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 544300",
      "name": "光電子學",
      "nameEn": "Opto Electronics",
      "credit": 3,
      "time": "T3T4Tn",
      "meetings": [
        {
          "slots": [
            "T3",
            "T4",
            "Tn"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "羅丞曜"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": true,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 550200",
      "name": "生醫感測器與生物電子學",
      "nameEn": "Biosensors and Bioelectronics",
      "credit": 3,
      "time": "M2M3M4",
      "meetings": [
        {
          "slots": [
            "M2",
            "M3",
            "M4"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "洪健中"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 570300",
      "name": "智慧製造應用及實務",
      "nameEn": "Artificial Intelligence in Advanced Manufacturing",
      "credit": 3,
      "time": "W5W6W7",
      "meetings": [
        {
          "slots": [
            "W5",
            "W6",
            "W7"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "聘任中"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 600000",
      "name": "論文研究",
      "nameEn": "Thesis",
      "credit": 0,
      "time": "",
      "meetings": [],
      "teachers": [
        "指導教授"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 634300",
      "name": "電子封裝力學概論",
      "nameEn": "Fundamental Mechanics of Electronic Packaging",
      "credit": 3,
      "time": "W6W7W8",
      "meetings": [
        {
          "slots": [
            "W6",
            "W7",
            "W8"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "江國寧"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 635000",
      "name": "有限單元法之應用",
      "nameEn": "Applications of Finite Element Method",
      "credit": 3,
      "time": "MaMbMc",
      "meetings": [
        {
          "slots": [
            "Ma",
            "Mb",
            "Mc"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "聘任中"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    },
    {
      "no": "PME 800000",
      "name": "論文研究",
      "nameEn": "Thesis",
      "credit": 0,
      "time": "",
      "meetings": [],
      "teachers": [
        "指導教授"
      ],
      "sizeLimit": null,
      "sizeNote": "",
      "enrollment": null,
      "remarks": "",
      "restriction": "",
      "object": "",
      "prereq": null,
      "offeredInEnglish": false,
      "noExtraSelection": false,
      "placeholder": false,
      "listings": []
    }
  ]
};
