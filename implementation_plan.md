# 網站實作架構計畫書 (`implementation_plan.md`) — 24 小時深夜自習咖啡廳官網

> **階段聲明**：本文件為「架構規劃階段」之技術藍圖，嚴格遵守純原生靜態網頁架構（Vanilla HTML5 / CSS3 / ES6+ JS），零前端框架與零建置工具依賴。

---

## 1. 專案多頁檔案目錄結構樹

全站採用扁平化根目錄結構，所有 HTML 分頁、樣式表、腳本與圖片資料夾皆位於同一層級，確保在任何本機環境（`file://`）或靜態主機（GitHub Pages / Netlify / Nginx）下皆可透過相對路徑無損載入。

```text
night-study-cafe/
├── index.html          # 首頁：品牌主視覺、三大環境亮點、空間速覽、招牌菜單推薦、三步驟入座
├── team.html           # 團隊與硬體工藝：創立理念、聲學/照明/烘焙團隊介紹、每席標準硬體規格表
├── services.html       # 空間方案與深夜菜單：三種包廂詳情、互動費用試算器、互動分類篩選菜單
├── contact.html        # 聯絡與店面指引：24H 交通位置、深夜門禁進出教學、使用公約 FAQ
├── style.css           # 全站唯一外部樣式表：包含 :root 變數系統、Flexbox 導航、CSS Grid 網格與 RWD 斷點
├── script.js           # 全站唯一外部原生腳本：負責手機版導航選單開合、Active 狀態校驗與互動功能模組
└── img/                # 專屬視覺圖片素材資料夾（全站圖片統一存放於此，以 ./img/xxx.webp 或 .jpg 引用）
    ├── hero-night-cafe.webp
    ├── space-single-booth.webp
    ├── space-double-room.webp
    ├── space-group-study.webp
    ├── menu-espresso-tonic.webp
    ├── menu-basque-cheesecake.webp
    ├── menu-rooibos-latte.webp
    └── team-hardware-desk.webpF