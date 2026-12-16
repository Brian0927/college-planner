/**
 * offerings/115-2/LANG.js — 115 學年度第 2 學期・德語課程（FL／HIS／LST）開課資料（暫定版）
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
 *   - prereq（擋修）平台沒有提供，留 null。
 * 能連上校務資訊系統時，請改用 tools/extract-offerings.js 重新產生正式版。
 */

export default {
  "id": "offerings.115-2.LANG",
  "semester": "115-2",
  "year": 115,
  "term": 2,
  "dept": "LANG",
  "deptName": "德語課程（FL／HIS／LST）",
  "source": "清華大學課務組・全校課程探索與查詢平台（Beta，115下預排資料）",
  "fetchedAt": "2026-12-16",
  "classes": [],
  "courses": [
    {
      "no": "FL 204201",
      "name": "初級德語二",
      "nameEn": "Beginning German II",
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
        "郭春長"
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
      "no": "FL 204202",
      "name": "初級德語二",
      "nameEn": "Beginning German II",
      "credit": 3,
      "time": "M3M4Mn",
      "meetings": [
        {
          "slots": [
            "M3",
            "M4",
            "Mn"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "郭春長"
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
      "no": "FL 204203",
      "name": "初級德語二",
      "nameEn": "Beginning German II",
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
        "郭春長"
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
      "no": "FL 204204",
      "name": "初級德語二",
      "nameEn": "Beginning German II",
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
        "郭春長"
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
      "no": "FL 204205",
      "name": "初級德語二",
      "nameEn": "Beginning German II",
      "credit": 3,
      "time": "W7W8W9",
      "meetings": [
        {
          "slots": [
            "W7",
            "W8",
            "W9"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "郭春長"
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
      "no": "FL 204206",
      "name": "初級德語二",
      "nameEn": "Beginning German II",
      "credit": 3,
      "time": "M7M8M9",
      "meetings": [
        {
          "slots": [
            "M7",
            "M8",
            "M9"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "韓珮雯"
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
      "no": "FL 204207",
      "name": "初級德語二",
      "nameEn": "Beginning German II",
      "credit": 3,
      "time": "R7R8R9",
      "meetings": [
        {
          "slots": [
            "R7",
            "R8",
            "R9"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "韓珮雯"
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
      "no": "FL 204208",
      "name": "初級德語二",
      "nameEn": "Beginning German II",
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
        "韓珮雯"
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
      "no": "FL 204209",
      "name": "初級德語二",
      "nameEn": "Beginning German II",
      "credit": 3,
      "time": "F7F8F9",
      "meetings": [
        {
          "slots": [
            "F7",
            "F8",
            "F9"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "韓珮雯"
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
      "no": "FL 301001",
      "name": "中級德語二",
      "nameEn": "Intermediate German II",
      "credit": 3,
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
        "郭春長"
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
      "no": "FL 301002",
      "name": "中級德語二",
      "nameEn": "Intermediate German II",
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
        "郭春長"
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
      "no": "FL 342600",
      "name": "中級德語會話二",
      "nameEn": "Intermediate German Conversation II",
      "credit": 3,
      "time": "T7T8T9",
      "meetings": [
        {
          "slots": [
            "T7",
            "T8",
            "T9"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "韓珮雯"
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
      "no": "FL 417100",
      "name": "高級德語二",
      "nameEn": "Advanced German II",
      "credit": 3,
      "time": "R3R4Rn",
      "meetings": [
        {
          "slots": [
            "R3",
            "R4",
            "Rn"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "郭春長"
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
      "no": "LST 502200",
      "name": "法學德文二",
      "nameEn": "Legal German(Ⅱ)",
      "credit": 2,
      "time": "T9Ta",
      "meetings": [
        {
          "slots": [
            "T9",
            "Ta"
          ],
          "room": null,
          "capacity": null
        }
      ],
      "teachers": [
        "黃忠正"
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
