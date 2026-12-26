/* ==========================================================================
   深夜自習咖啡廳 (24H) — 全站共用原生腳本 (script.js)
   技術規範：純原生 Vanilla JavaScript (ES6+)，零框架依賴
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initSpaceTabs();
  initMenuFilter();
});

/**
 * 1. 手機版頂部導覽列漢堡選單開合功能（全站共用）
 */
function initMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isExpanded));
    navMenu.classList.toggle('is-open', !isExpanded);
  });

  // 點擊選單連結後自動收合（改善手機版操作體驗）
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('is-open');
    });
  });

  // 視窗拉回桌面版寬度時，重設選單狀態
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('is-open');
    }
  });
}

/**
 * 2. 預留：空間方案頁 (spaces.html) 房型規格分頁切換
 */
function initSpaceTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.space-detail-panel');

  if (tabButtons.length === 0 || panels.length === 0) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      tabButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });
}

/**
 * 3. 預留：深夜菜單頁 (menu.html) 分類篩選互動
 */
function initMenuFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  if (filterButtons.length === 0 || menuCards.length === 0) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      menuCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = filterValue === 'all' || category === filterValue;
        card.style.display = shouldShow ? 'flex' : 'none';
      });
    });
  });
}