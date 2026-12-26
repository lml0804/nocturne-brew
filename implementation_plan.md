# 深夜自習咖啡廳（24H）形象官網 — 實作計畫書 (implementation_plan.md)

> **階段狀態：** 架構規劃階段（嚴格禁止輸出程式碼）
> **依據文件：** `PRD.md` v1.0
> **核心原則：** 純原生靜態多頁網站（HTML5 + 共用 CSS3 + 共用 Vanilla JS），無打包、無編譯、零框架依賴。

---

## 1. 專案多頁檔案目錄結構樹

專案採平層結構，所有 HTML 頁面皆位於根目錄，圖片統一收容於 `img/` 資料夾，確保瀏覽器直接開啟 `.html` 即可透過相對路徑完整運作：

```text
/
├── index.html          # 首頁（Hero、空間速覽、主打咖啡、營業規範）
├── spaces.html         # 空間方案頁（33 席次詳細規格、互動比較表、收費說明）
├── menu.html           # 深夜菜單頁（三大分類篩選、低消 NT$150 飲品清單）
├── about.html          # 關於品牌頁（創立理念、靜音公約、門市交通資訊）
├── style.css           # 全站共用樣式表（:root 變數、Layout、RWD）
├── script.js           # 全站共用原生腳本（漢堡選單、菜單篩選、房型切換）
└── img/                # 專屬視覺圖片素材資料夾
    ├── hero-night-cafe.jpg
    ├── space-single.jpg
    ├── space-double.jpg
    ├── space-group.jpg
    ├── menu-coffee-americano.jpg
    ├── menu-coffee-coldbrew.jpg
    ├── menu-juice-berry.jpg
    ├── menu-juice-honey.jpg
    ├── menu-cocktail-earlgrey.jpg
    ├── menu-cocktail-plum.jpg
    └── about-interior.jpg