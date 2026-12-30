window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function () {
  'use strict';

  var currentRoute = { view: 'roadmap', param: null };
  var activeViewObj = null;
  var searchModalEl = null;

  var LOOK_ORDER = ['institutional', 'terminal', 'archival', 'high-contrast'];
  var LAB_INDEX = [
    { id: 'tvm', vi: 'TVM & NPV/IRR Simulator', en: 'TVM & NPV/IRR Simulator', code: 'QM/CI' },
    { id: 'bonds', vi: 'Trái phiếu, Duration & Convexity', en: 'Bond Pricing, Duration & Convexity', code: 'FI' },
    { id: 'portfolio', vi: 'Đường biên hiệu quả & CAL', en: 'Efficient Frontier & CAL', code: 'PM' },
    { id: 'options', vi: 'Black-Scholes-Merton & Greeks', en: 'Black-Scholes-Merton & Greeks', code: 'DER' },
    { id: 'equity', vi: 'Gordon DDM, H-Model & DuPont 5 nhân tố', en: 'Gordon DDM, H-Model & 5-Stage DuPont', code: 'EQ/FSA' },
    { id: 'ips', vi: 'Phân bổ tài sản IPS & Rebalancing', en: 'Level III IPS & Rebalancing', code: 'AA/PWM' }
  ];

  function getState() {
    return window.CFAMastery.Core.State ? window.CFAMastery.Core.State.get() : { prefs: { lang: 'vi', depth: 'standard', look: 'institutional', level: 'L1' }, bookmarks: [] };
  }

  function lang() {
    return (getState().prefs && getState().prefs.lang) || 'vi';
  }

  function t(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    var l = lang();
    return val[l] !== undefined ? val[l] : (val.vi !== undefined ? val.vi : (val.en !== undefined ? val.en : ''));
  }

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function icon(name, cls) {
    return window.CFAMastery.Core.Icons ? window.CFAMastery.Core.Icons.get(name, cls || '') : '';
  }

  function applyPrefs(prefs) {
    var root = document.documentElement;
    var p = prefs || {};
    root.setAttribute('data-look', p.look || 'institutional');
    root.setAttribute('data-dyslexia', p.dyslexia ? 'true' : 'false');
    root.setAttribute('data-reduced-motion', p.reducedMotion ? 'true' : 'false');
    root.setAttribute('lang', p.lang || 'vi');
    if (p.look === 'terminal' || p.look === 'high-contrast') {
      root.style.colorScheme = 'dark';
    } else {
      root.style.colorScheme = 'light';
    }
  }

  function parseHash() {
    var raw = (window.location.hash || '#/roadmap').replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean);
    var view = parts[0] || 'roadmap';
    var param = parts[1] ? decodeURIComponent(parts.slice(1).join('/')) : null;
    var valid = ['roadmap', 'study', 'labs', 'quiz', 'cards', 'exam', 'tools'];
    if (valid.indexOf(view) === -1) view = 'roadmap';
    return { view: view, param: param };
  }

  function navItems() {
    var l = lang();
    return [
      { id: 'roadmap', href: '#/roadmap', icon: 'roadmap', label: l === 'vi' ? 'Lộ trình' : 'Roadmap', mobile: true },
      { id: 'study', href: '#/study', icon: 'book', label: l === 'vi' ? 'Giáo trình' : 'Study', mobile: true },
      { id: 'labs', href: '#/labs', icon: 'lab', label: 'Labs', mobile: true },
      { id: 'quiz', href: '#/quiz', icon: 'quiz', label: 'Quiz', mobile: true },
      { id: 'cards', href: '#/cards', icon: 'cards', label: l === 'vi' ? 'Thẻ SM-2' : 'Cards', mobile: true },
      { id: 'exam', href: '#/exam', icon: 'exam', label: l === 'vi' ? 'Thi thử CBT' : 'Mock Exam', mobile: false },
      { id: 'tools', href: '#/tools', icon: 'tools', label: l === 'vi' ? 'Tra cứu & Cài đặt' : 'Tools & Settings', mobile: false }
    ];
  }

  function renderShell() {
    var root = document.getElementById('app');
    if (!root) return;
    var state = getState();
    var p = state.prefs || {};
    var l = lang();
    var dueCount = 0;
    if (window.CFAMastery.Core.State && window.CFAMastery.Core.State.getDueCards) {
      try { dueCount = window.CFAMastery.Core.State.getDueCards('ALL').length; } catch (e) {}
    }

    var items = navItems();
    var sidebarLinks = items.map(function (it) {
      var act = currentRoute.view === it.id;
      return '<a href="' + it.href + '" class="nav-item' + (act ? ' is-active' : '') + '"' + (act ? ' aria-current="page"' : '') + '>' +
        icon(it.icon) +
        '<span>' + esc(it.label) + '</span>' +
        (it.id === 'cards' && dueCount > 0 ? '<span class="nav-item-badge">' + dueCount + '</span>' : '') +
      '</a>';
    }).join('');

    var mobileLinks = items.filter(function (it) { return it.mobile; }).map(function (it) {
      var act = currentRoute.view === it.id;
      return '<a href="' + it.href + '" class="bottom-nav-item' + (act ? ' is-active' : '') + '"' + (act ? ' aria-current="page"' : '') + '>' +
        icon(it.icon) +
        '<span>' + esc(it.label) + '</span>' +
      '</a>';
    }).join('');

    var lookIcon = (p.look === 'terminal' || p.look === 'high-contrast') ? 'sun' : 'moon';
    var xp = (state.progress && state.progress.xp) || 0;
    var streak = (state.progress && state.progress.streak) || 0;

    root.innerHTML =
      '<aside class="sidebar" aria-label="Primary Navigation">' +
        '<div class="sidebar-brand">' +
          '<div class="brand-mark">CFA</div>' +
          '<div><div class="brand-name">CFA Mastery</div><div class="brand-sub">Levels I · II · III</div></div>' +
        '</div>' +
        '<nav class="sidebar-nav">' + sidebarLinks + '</nav>' +
        '<div class="sidebar-footer">' +
          '<div class="sidebar-meter">' +
            '<div class="row-between text-xs"><span class="text-muted">' + (l === 'vi' ? 'Nỗ lực' : 'Effort') + '</span><span class="mono font-semibold">' + xp + ' XP · ' + streak + 'd</span></div>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="sidebar-calc-btn" style="width:100%">' + icon('calculator') + '<span>BA II Plus</span></button>' +
        '</div>' +
      '</aside>' +

      '<div class="main-wrap">' +
        '<header class="topbar">' +
          '<div class="topbar-group">' +
            '<div class="topbar-mobile-brand">' +
              '<span class="brand-mark" style="width:28px;height:28px;font-size:0.75rem">CFA</span>' +
            '</div>' +
            '<div class="segmented" role="group" aria-label="CFA Level">' +
              ['L1', 'L2', 'L3'].map(function (lv) {
                var act = (p.level || 'L1') === lv;
                return '<button type="button" class="segmented-btn' + (act ? ' is-active' : '') + '" aria-pressed="' + act + '" data-top-level="' + lv + '">' + lv + '</button>';
              }).join('') +
            '</div>' +
            '<div class="segmented hide-mobile" role="group" aria-label="Explanation Depth">' +
              [['eli5', 'ELI5'], ['standard', 'Std'], ['expert', 'Exp']].map(function (pair) {
                var act = (p.depth || 'standard') === pair[0];
                return '<button type="button" class="segmented-btn' + (act ? ' is-active' : '') + '" aria-pressed="' + act + '" data-top-depth="' + pair[0] + '">' + pair[1] + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="topbar-group">' +
            '<button type="button" class="btn btn-secondary btn-sm" id="btn-open-search" aria-label="' + esc(l === 'vi' ? 'Tìm kiếm nhanh' : 'Quick search') + '">' +
              icon('search') +
              '<span class="hide-mobile">' + (l === 'vi' ? 'Tìm…' : 'Search…') + '</span>' +
              '<span class="kbd hide-mobile">Ctrl K</span>' +
            '</button>' +
            '<button type="button" class="btn btn-ghost btn-sm mono" id="btn-toggle-lang" aria-label="Switch language">' + (l === 'vi' ? 'VI' : 'EN') + '</button>' +
            '<button type="button" class="btn btn-ghost btn-icon" id="btn-open-calc" aria-label="BA II Plus Calculator" title="BA II Plus">' + icon('calculator') + '</button>' +
            '<button type="button" class="btn btn-ghost btn-icon" id="btn-cycle-look" aria-label="Switch reader look" title="Look: ' + esc(p.look || 'institutional') + '">' + icon(lookIcon) + '</button>' +
            '<a href="#/exam" class="btn btn-ghost btn-icon" aria-label="' + esc(l === 'vi' ? 'Thi thử CBT' : 'Mock Exam') + '" title="' + esc(l === 'vi' ? 'Thi thử CBT' : 'Mock Exam') + '" style="display:none" id="mobile-exam-link">' + icon('exam') + '</a>' +
            '<a href="#/tools" class="btn btn-ghost btn-icon" aria-label="' + esc(l === 'vi' ? 'Tra cứu & Cài đặt' : 'Tools') + '" title="' + esc(l === 'vi' ? 'Tra cứu & Cài đặt' : 'Tools') + '" style="display:none" id="mobile-tools-link">' + icon('tools') + '</a>' +
          '</div>' +
        '</header>' +

        '<main id="main-content" class="main-content" tabindex="-1"></main>' +
      '</div>' +

      '<nav class="bottom-nav" aria-label="Mobile Navigation">' + mobileLinks + '</nav>';

    // Show quick exam/tools icon links on narrow viewports where sidebar is hidden
    if (window.innerWidth < 768) {
      var me = document.getElementById('mobile-exam-link');
      var mt = document.getElementById('mobile-tools-link');
      if (me) me.style.display = 'inline-flex';
      if (mt) mt.style.display = 'inline-flex';
    }

    wireShellEvents();
  }

  function wireShellEvents() {
    document.querySelectorAll('[data-top-level]').forEach(function (b) {
      b.addEventListener('click', function () { window.CFAMastery.Core.State.setPref('level', b.getAttribute('data-top-level')); });
    });
    document.querySelectorAll('[data-top-depth]').forEach(function (b) {
      b.addEventListener('click', function () { window.CFAMastery.Core.State.setPref('depth', b.getAttribute('data-top-depth')); });
    });
    var langBtn = document.getElementById('btn-toggle-lang');
    if (langBtn) langBtn.addEventListener('click', function () {
      window.CFAMastery.Core.State.setPref('lang', lang() === 'vi' ? 'en' : 'vi');
    });
    var openCalc = function () {
      if (window.CFAMastery.Views.Labs && window.CFAMastery.Views.Labs.openCalculator) window.CFAMastery.Views.Labs.openCalculator();
    };
    var calcBtn = document.getElementById('btn-open-calc');
    var sbCalcBtn = document.getElementById('sidebar-calc-btn');
    if (calcBtn) calcBtn.addEventListener('click', openCalc);
    if (sbCalcBtn) sbCalcBtn.addEventListener('click', openCalc);

    var lookBtn = document.getElementById('btn-cycle-look');
    if (lookBtn) lookBtn.addEventListener('click', function () {
      var cur = (getState().prefs && getState().prefs.look) || 'institutional';
      var next = LOOK_ORDER[(LOOK_ORDER.indexOf(cur) + 1) % LOOK_ORDER.length];
      window.CFAMastery.Core.State.setPref('look', next);
      toast('Look: ' + next, 'info');
    });

    var searchBtn = document.getElementById('btn-open-search');
    if (searchBtn) searchBtn.addEventListener('click', openSearchModal);
  }

  function renderCurrentView(shouldScrollTop) {
    var main = document.getElementById('main-content');
    if (!main) return;

    if (activeViewObj && typeof activeViewObj.destroy === 'function') {
      try { activeViewObj.destroy(); } catch (e) {}
    }

    var views = window.CFAMastery.Views || {};
    var map = {
      roadmap: views.Dashboard,
      study: views.StudyBook,
      labs: views.Labs,
      quiz: views.QuizEngine,
      cards: views.FlashcardsSM2,
      exam: views.ExamSim,
      tools: views.PlannerTools
    };
    activeViewObj = map[currentRoute.view] || views.Dashboard;

    if (activeViewObj && typeof activeViewObj.render === 'function') {
      activeViewObj.render(main, currentRoute.param);
    } else {
      main.innerHTML = '<div class="empty-state"><h2>View not loaded</h2></div>';
    }

    if (window.CFAMastery.Core.Bridge && window.CFAMastery.Core.Bridge.setBackButton) {
      window.CFAMastery.Core.Bridge.setBackButton(currentRoute.view !== 'roadmap');
    }
    if (shouldScrollTop) window.scrollTo(0, 0);
  }

  function onHashChange() {
    currentRoute = parseHash();
    renderShell();
    renderCurrentView(true);
  }

  function buildSearchIndex(query) {
    var q = (query || '').trim().toLowerCase();
    var hits = [];
    var levels = (window.CFAMastery.DATA && window.CFAMastery.DATA.levels) || {};
    ['L1', 'L2', 'L3'].forEach(function (lv) {
      ((levels[lv] && levels[lv].topics) || []).forEach(function (tp) {
        var title = t(tp.title);
        if (!q || (title + ' ' + tp.code + ' ' + lv + ' ' + t(tp.summary)).toLowerCase().indexOf(q) !== -1) {
          hits.push({ type: 'Topic', badge: lv + ' · ' + tp.code, title: title, sub: t(tp.summary).slice(0, 90), href: '#/study/' + tp.id });
        }
        (tp.formulas || []).forEach(function (f) {
          var fn = t(f.name);
          if (q && (fn + ' ' + (f.tex || '') + ' ' + tp.code).toLowerCase().indexOf(q) !== -1) {
            hits.push({ type: 'Formula', badge: lv + ' · ' + tp.code, title: fn, sub: t(f.say) || f.tex, href: '#/study/' + tp.id });
          }
        });
      });
    });
    LAB_INDEX.forEach(function (lb) {
      var lbl = t(lb);
      if (!q || (lbl + ' ' + lb.code + ' lab').toLowerCase().indexOf(q) !== -1) {
        hits.push({ type: 'Lab', badge: lb.code, title: lbl, sub: lang() === 'vi' ? 'Mô phỏng định lượng tương tác' : 'Interactive quantitative simulator', href: '#/labs/' + lb.id });
      }
    });
    var glossary = (window.CFAMastery.DATA && window.CFAMastery.DATA.glossary) || [];
    glossary.forEach(function (g) {
      var term = t(g.term);
      if (q && (term + ' ' + t(g.def) + ' ' + g.code).toLowerCase().indexOf(q) !== -1) {
        hits.push({ type: 'Glossary', badge: g.level + ' · ' + g.code, title: term, sub: t(g.def).slice(0, 90), href: '#/tools' });
      }
    });
    return hits.slice(0, 24);
  }

  function closeSearchModal() {
    if (searchModalEl && searchModalEl.parentNode) {
      searchModalEl.parentNode.removeChild(searchModalEl);
      searchModalEl = null;
    }
  }

  function openSearchModal() {
    closeSearchModal();
    var mount = document.getElementById('modal-root') || document.body;
    var l = lang();
    var el = document.createElement('div');
    el.className = 'modal-backdrop';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', l === 'vi' ? 'Tìm kiếm nhanh' : 'Quick search');
    el.innerHTML =
      '<div class="modal">' +
        '<div class="search-input-wrap">' +
          icon('search') +
          '<input type="search" id="global-search-input" placeholder="' + (l === 'vi' ? 'Tìm chuyên đề, công thức, từ điển, Lab…' : 'Search topics, formulas, glossary, labs…') + '" autocomplete="off" />' +
          '<button type="button" class="btn btn-ghost btn-icon" id="btn-close-search" aria-label="Close">' + icon('x') + '</button>' +
        '</div>' +
        '<div class="search-results" id="global-search-results"></div>' +
      '</div>';
    mount.appendChild(el);
    searchModalEl = el;

    var inp = el.querySelector('#global-search-input');
    inp.addEventListener('input', function () { renderSearchHits(inp.value); });
    el.querySelector('#btn-close-search').addEventListener('click', closeSearchModal);
    el.addEventListener('click', function (e) { if (e.target === el) closeSearchModal(); });
    inp.focus();
    renderSearchHits('');
  }

  function renderSearchHits(q) {
    if (!searchModalEl) return;
    var box = searchModalEl.querySelector('#global-search-results');
    var hits = buildSearchIndex(q);
    if (!hits.length) {
      box.innerHTML = '<div class="empty-state" style="border:0;padding:24px"><span class="text-muted text-sm">' + (lang() === 'vi' ? 'Không tìm thấy kết quả phù hợp.' : 'No matching items found.') + '</span></div>';
      return;
    }
    box.innerHTML = hits.map(function (h) {
      return '<a href="' + esc(h.href) + '" class="search-item" style="text-decoration:none">' +
        '<div class="stack-sm" style="gap:2px;min-width:0;flex:1">' +
          '<div class="row-sm"><span class="badge badge-primary mono">' + esc(h.badge) + '</span><span class="badge badge-neutral">' + esc(h.type) + '</span></div>' +
          '<strong class="text-sm" style="color:var(--ink)">' + esc(h.title) + '</strong>' +
          '<span class="text-xs text-muted">' + esc(h.sub) + '</span>' +
        '</div>' +
        icon('chevronRight') +
      '</a>';
    }).join('');
    box.querySelectorAll('.search-item').forEach(function (a) {
      a.addEventListener('click', closeSearchModal);
    });
  }

  function toast(msg, type) {
    var root = document.getElementById('toast-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'toast-root';
      root.className = 'toast-container';
      root.setAttribute('aria-live', 'polite');
      document.body.appendChild(root);
    }
    var item = document.createElement('div');
    var cls = type === 'success' ? 'toast-success' : (type === 'error' || type === 'danger' ? 'toast-danger' : (type === 'warning' ? 'toast-warning' : ''));
    item.className = 'toast ' + cls;
    item.textContent = msg;
    root.appendChild(item);
    setTimeout(function () {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, 3200);
  }

  function init() {
    if (window.CFAMastery.Core.Bridge && window.CFAMastery.Core.Bridge.init) {
      window.CFAMastery.Core.Bridge.init(function () {
        if (window.location.hash !== '#/roadmap') window.location.hash = '#/roadmap';
      });
    }

    var state = getState();
    applyPrefs(state.prefs);

    if (window.CFAMastery.Core.State && window.CFAMastery.Core.State.subscribe) {
      window.CFAMastery.Core.State.subscribe(function (nextState) {
        var prevY = window.scrollY;
        applyPrefs(nextState.prefs);
        renderShell();
        renderCurrentView(false);
        window.scrollTo(0, prevY);
      });
    }

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('resize', function () {
      var me = document.getElementById('mobile-exam-link');
      var mt = document.getElementById('mobile-tools-link');
      var show = window.innerWidth < 768 ? 'inline-flex' : 'none';
      if (me) me.style.display = show;
      if (mt) mt.style.display = show;
    });
    window.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape' && searchModalEl) {
        closeSearchModal();
      }
    });

    currentRoute = parseHash();
    renderShell();
    renderCurrentView();
  }

  window.CFAMastery.App = {
    init: init,
    navigate: function (hash) { window.location.hash = hash; },
    toast: toast,
    openSearch: openSearchModal
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
