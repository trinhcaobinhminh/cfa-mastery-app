window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function () {
  'use strict';

  var activeTab = 'formulas';
  var searchQuery = '';
  var levelFilter = 'ALL';
  var trapFilter = 'ALL';

  function getState() { return window.CFAMastery.Core.State.get(); }
  function lang() { return (getState().prefs && getState().prefs.lang) || 'vi'; }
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
  function math(val) {
    var raw = t(val);
    return window.CFAMastery.Core.Math && window.CFAMastery.Core.Math.render
      ? window.CFAMastery.Core.Math.render(raw)
      : esc(raw);
  }
  function mathTex(tex) {
    if (!tex) return '';
    return window.CFAMastery.Core.Math && window.CFAMastery.Core.Math.render
      ? window.CFAMastery.Core.Math.render('$$' + tex + '$$')
      : '<code>' + esc(tex) + '</code>';
  }
  function icon(name, cls) { return window.CFAMastery.Core.Icons ? window.CFAMastery.Core.Icons.get(name, cls || '') : ''; }
  function getAllTopics() {
    var levels = (window.CFAMastery.DATA && window.CFAMastery.DATA.levels) || {}, out = [];
    ['L1', 'L2', 'L3'].forEach(function (lv) { ((levels[lv] && levels[lv].topics) || []).forEach(function (tp) { out.push(tp); }); });
    return out;
  }
  function downloadText(filename, content, mime) {
    var blob = new Blob([content], { type: (mime || 'text/plain') + ';charset=utf-8' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function generateStudyGuideMarkdown() {
    var l = lang(), topics = getAllTopics(), glossary = (window.CFAMastery.DATA && window.CFAMastery.DATA.glossary) || [];
    var md = [];
    md.push('# CFA Mastery Complete Study Guide (Levels I → II → III)\n');
    md.push('> Exported from CFA Mastery App · Language: `' + l.toUpperCase() + '`\n');
    md.push('## 1. Overview\nStructured reference covering ' + topics.length + ' topics and ' + glossary.length + ' glossary terms across CFA Levels I, II & III.\n');
    md.push('## 2. Concept Map\n```mermaid\nflowchart LR\n  L1[Level I: Tools] --> L2[Level II: Valuation Vignettes] --> L3[Level III: Portfolio Construction & IPS]\n```\n');
    md.push('## 3. Outline\n| Level | Code | Topic | Weight |\n|:------|:-----|:------|:-------|\n' + topics.map(function (tp) { return '| ' + tp.level + ' | `' + tp.code + '` | ' + t(tp.title) + ' | ' + (tp.weight || '') + ' |'; }).join('\n') + '\n');
    md.push('## 4. Detailed Notes\n' + topics.map(function (tp) { return '### ' + tp.level + ' · ' + tp.code + ' — ' + t(tp.title) + '\n' + t(tp.summary) + '\n'; }).join('\n'));
    md.push('## 5. Key Concepts\n' + topics.map(function (tp) { return '- **' + tp.code + '**: ' + (tp.los || []).map(function (lo) { return t(lo); }).join('; '); }).join('\n') + '\n');
    md.push('## 6. Glossary\n| Term | Code | Level | Definition |\n|:-----|:-----|:------|:-----------|\n' + glossary.map(function (g) { return '| **' + t(g.term) + '** | ' + g.code + ' | ' + g.level + ' | ' + t(g.def).replace(/\|/g, '\\|') + ' |'; }).join('\n') + '\n');
    md.push('## 7. Cheat Sheet (Core Formulas)\n' + topics.map(function (tp) { return (tp.formulas || []).map(function (f) { return '- **[' + tp.level + ' ' + tp.code + '] ' + t(f.name) + '**: `$' + f.tex + '$` — ' + (t(f.say) || ''); }).join('\n'); }).filter(Boolean).join('\n') + '\n');
    md.push('## 8. Takeaways & Exam Traps\n' + topics.map(function (tp) { return (tp.callouts || []).map(function (c) { return '- **[' + tp.code + ' · ' + c.type.toUpperCase() + '] ' + t(c.title) + '**: ' + t(c.body); }).join('\n'); }).filter(Boolean).join('\n') + '\n');
    md.push('## 9. Practice Quiz Snapshot\n' + topics.slice(0, 6).map(function (tp) { return (tp.questions || []).slice(0, 1).map(function (q) { return '- **[' + tp.code + ']** ' + t(q.prompt) + ' *(Ans: ' + (Array.isArray(q.answer) ? q.answer.join(',') : q.answer) + ')*'; }).join('\n'); }).filter(Boolean).join('\n') + '\n');
    md.push('## 10. Flashcards Sample\n' + topics.slice(0, 10).map(function (tp) { return (tp.flashcards || []).slice(0, 2).map(function (c) { return '- **Q:** ' + t(c.front) + ' → **A:** ' + t(c.back); }).join('\n'); }).filter(Boolean).join('\n') + '\n');
    md.push('## 11. Worked Exercises\n' + topics.slice(0, 10).map(function (tp) { var ex = (tp.examples || [])[0]; return ex ? '- **[' + tp.code + '] ' + t(ex.title) + '**: ' + t(ex.problem) + ' → *' + t(ex.answer) + '*' : ''; }).filter(Boolean).join('\n') + '\n');
    md.push('## 12. Learning Path\n1. Level I foundations (QM → FSA → EQ/FI → PM).\n2. Level II valuation vignettes.\n3. Level III IPS & constructed-response rubrics.\n4. Daily SM-2 flashcards + mock exams >= 70% MPS.\n');
    return md.join('\n');
  }

  function renderLevelSeg() {
    var l = lang();
    return '<div class="segmented">' + ['ALL', 'L1', 'L2', 'L3'].map(function (lv) {
      return '<button type="button" class="segmented-btn' + (levelFilter === lv ? ' is-active' : '') + '" data-tf-lvl="' + lv + '">' + (lv === 'ALL' ? (l === 'vi' ? 'Tất cả' : 'All') : lv) + '</button>';
    }).join('') + '</div>';
  }

  function renderFormulasTab() {
    var l = lang(), q = searchQuery.trim().toLowerCase(), items = [];
    getAllTopics().forEach(function (tp) {
      if (levelFilter !== 'ALL' && tp.level !== levelFilter) return;
      (tp.formulas || []).forEach(function (f) {
        if (q && (t(f.name) + ' ' + t(f.say) + ' ' + (f.tex || '') + ' ' + tp.code).toLowerCase().indexOf(q) === -1) return;
        items.push({ tp: tp, f: f });
      });
    });
    return '<div class="stack">' +
      '<div class="row-between"><input class="input" type="search" id="tools-search" style="max-width:380px" placeholder="' + (l === 'vi' ? 'Tìm công thức, mã chuyên đề…' : 'Search formulas or code…') + '" value="' + esc(searchQuery) + '" />' + renderLevelSeg() + '</div>' +
      '<div class="text-xs text-muted">' + items.length + ' ' + (l === 'vi' ? 'công thức' : 'formulas') + '</div>' +
      '<div class="grid-2">' + items.map(function (it) {
        return '<article class="formula-card">' +
          '<div class="formula-header"><span class="badge badge-primary mono">' + esc(it.tp.level + ' · ' + it.tp.code) + '</span><a href="#/study/' + esc(it.tp.id) + '" class="text-xs">' + esc(t(it.tp.title)) + '</a></div>' +
          '<div class="formula-name">' + esc(t(it.f.name)) + '</div>' +
          '<div class="formula-tex">' + mathTex(it.f.tex) + '</div>' +
          (it.f.say ? '<div class="formula-spoken">' + esc(t(it.f.say)) + '</div>' : '') +
          (it.f.ba2plus ? '<div class="formula-ba2"><strong>BA II+</strong> ' + esc(t(it.f.ba2plus)) + '</div>' : '') +
        '</article>';
      }).join('') + '</div></div>';
  }

  function renderTrapsTab() {
    var l = lang(), q = searchQuery.trim().toLowerCase(), items = [];
    getAllTopics().forEach(function (tp) {
      if (levelFilter !== 'ALL' && tp.level !== levelFilter) return;
      (tp.callouts || []).forEach(function (c) {
        if (trapFilter !== 'ALL' && c.type !== trapFilter) return;
        if (q && (t(c.title) + ' ' + t(c.body) + ' ' + tp.code).toLowerCase().indexOf(q) === -1) return;
        items.push({ tp: tp, c: c });
      });
    });
    return '<div class="stack">' +
      '<div class="row-between">' +
        '<div class="row-sm" style="flex:1;min-width:240px"><input class="input" type="search" id="tools-search" style="max-width:300px" placeholder="' + (l === 'vi' ? 'Tìm bẫy đề thi hoặc mẹo…' : 'Search traps or tricks…') + '" value="' + esc(searchQuery) + '" />' +
        '<select class="select" id="tools-trap-type" style="width:auto"><option value="ALL">' + (l === 'vi' ? 'Mọi loại' : 'All types') + '</option>' + ['trap', 'trick', 'pattern', 'exam'].map(function (tp) { return '<option value="' + tp + '"' + (trapFilter === tp ? ' selected' : '') + '>' + tp.toUpperCase() + '</option>'; }).join('') + '</select></div>' +
        renderLevelSeg() +
      '</div>' +
      '<div class="grid-2">' + items.map(function (it) {
        return '<article class="callout callout-' + esc(it.c.type) + '">' +
          '<div class="callout-title"><span class="mono">' + esc(it.tp.level + ' · ' + it.tp.code + ' · ' + it.c.type.toUpperCase()) + '</span></div>' +
          '<h3 style="font-size:1rem;margin-bottom:6px">' + esc(t(it.c.title)) + '</h3>' +
          '<div class="text-sm">' + math(it.c.body) + '</div>' +
        '</article>';
      }).join('') + '</div></div>';
  }

  function renderGlossaryTab() {
    var l = lang(), q = searchQuery.trim().toLowerCase(), glossary = (window.CFAMastery.DATA && window.CFAMastery.DATA.glossary) || [];
    var filtered = glossary.filter(function (g) {
      if (levelFilter !== 'ALL' && g.level !== levelFilter) return false;
      return !q || (t(g.term) + ' ' + t(g.def) + ' ' + (g.code || '')).toLowerCase().indexOf(q) !== -1;
    });
    return '<div class="stack">' +
      '<div class="row-between"><input class="input" type="search" id="tools-search" style="max-width:380px" placeholder="' + (l === 'vi' ? 'Tra thuật ngữ song ngữ…' : 'Search bilingual glossary…') + '" value="' + esc(searchQuery) + '" />' + renderLevelSeg() + '</div>' +
      '<div class="text-xs text-muted">' + filtered.length + ' / ' + glossary.length + ' ' + (l === 'vi' ? 'thuật ngữ' : 'terms') + '</div>' +
      '<div class="grid-3">' + filtered.map(function (g) {
        return '<article class="card card-body stack-sm">' +
          '<span class="badge badge-primary mono" style="align-self:flex-start">' + esc(g.level + ' · ' + g.code) + '</span>' +
          '<h3 style="font-size:1.02rem">' + esc(t(g.term)) + '</h3>' +
          '<div class="text-sm text-secondary">' + math(g.def) + '</div>' +
          (g.formula ? '<div class="formula-tex" style="padding:8px">' + mathTex(g.formula) + '</div>' : '') +
          (g.example ? '<div class="text-xs text-muted"><strong>' + (l === 'vi' ? 'VD: ' : 'Ex: ') + '</strong>' + math(g.example) + '</div>' : '') +
        '</article>';
      }).join('') + '</div></div>';
  }

  function renderExportTab() {
    var l = lang();
    return '<div class="grid-2">' +
      '<article class="card card-body stack-sm"><h3>' + (l === 'vi' ? 'Cẩm nang học tập Markdown 12 mục' : '12-Section Markdown Study Guide') + '</h3><p class="text-sm text-muted" style="margin:0">' + (l === 'vi' ? 'Xuất toàn bộ lộ trình, sơ đồ Mermaid, công thức, bẫy thi, bài tập, flashcards và từ điển thành 1 tệp .md.' : 'Downloads a complete 12-section .md study guide.') + '</p><button type="button" class="btn btn-primary" id="btn-exp-md" style="align-self:flex-start">' + icon('download') + '<span>Download .md Guide</span></button></article>' +
      '<article class="card card-body stack-sm"><h3>' + (l === 'vi' ? 'Bộ thẻ Anki (.tsv)' : 'Anki Deck (.tsv)') + '</h3><p class="text-sm text-muted" style="margin:0">' + (l === 'vi' ? 'UTF-8 TSV nhập trực tiếp vào Anki Desktop / AnkiDroid.' : 'UTF-8 TSV ready for 1-click Anki import.') + '</p><button type="button" class="btn btn-secondary" id="btn-exp-anki" style="align-self:flex-start">' + icon('download') + '<span>Export Anki (.tsv)</span></button></article>' +
      '<article class="card card-body stack-sm"><h3>' + (l === 'vi' ? 'Sao lưu & Khôi phục JSON' : 'JSON Backup & Restore') + '</h3><div class="row-sm"><button type="button" class="btn btn-secondary btn-sm" id="btn-exp-json">' + icon('download') + '<span>Backup JSON</span></button><label class="btn btn-secondary btn-sm" style="cursor:pointer">' + icon('upload') + '<span>Restore File</span><input type="file" id="inp-imp-json" accept="application/json,.json" hidden /></label></div><textarea class="textarea" id="json-paste-area" rows="3" placeholder="' + (l === 'vi' ? 'Hoặc dán chuỗi JSON vào đây…' : 'Or paste JSON backup here…') + '"></textarea><button type="button" class="btn btn-primary btn-sm" id="btn-imp-paste" style="align-self:flex-start">' + (l === 'vi' ? 'Khôi phục' : 'Restore Paste') + '</button></article>' +
      '<article class="card card-body stack-sm" style="border-color:var(--danger)"><h3 class="text-danger">' + (l === 'vi' ? 'Đặt lại dữ liệu học tập' : 'Reset All Progress') + '</h3><p class="text-sm text-muted" style="margin:0">' + (l === 'vi' ? 'Xóa toàn bộ tiến độ cục bộ trên trình duyệt này. Không thể hoàn tác.' : 'Permanently clears all local progress. Cannot be undone.') + '</p><button type="button" class="btn btn-danger" id="btn-reset-all" style="align-self:flex-start">' + (l === 'vi' ? 'Xóa toàn bộ dữ liệu' : 'Reset Everything') + '</button></article>' +
    '</div>';
  }

  function renderSettingsTab() {
    var l = lang(), prefs = getState().prefs || {};
    var platform = window.CFAMastery.Core.Bridge ? window.CFAMastery.Core.Bridge.getPlatform() : 'web';
    var looks = [
      { id: 'institutional', name: 'Institutional Light', bg: '#F7F8FA', accent: '#163A6B', desc: l === 'vi' ? 'Trắng giấy học thuật & Navy' : 'Editorial paper & Navy' },
      { id: 'terminal', name: 'Terminal Dark', bg: '#0B111B', accent: '#5B9BFF', desc: l === 'vi' ? 'Nền tối kiểu Bloomberg' : 'Bloomberg-inspired dark' },
      { id: 'archival', name: 'Archival Linen', bg: '#F4F5F0', accent: '#1F4E46', desc: l === 'vi' ? 'Vải lanh dịu mắt' : 'Low-glare linen & spruce' },
      { id: 'high-contrast', name: 'High Contrast AAA', bg: '#000000', accent: '#FFD166', desc: l === 'vi' ? 'WCAG AAA đen & vàng' : 'WCAG AAA black & gold' }
    ];
    return '<div class="card card-body stack-lg">' +
      '<div class="stack-sm"><h2>' + (l === 'vi' ? 'Giao diện đọc (Reader Looks)' : 'Reader Looks') + '</h2>' +
      '<div class="grid-4">' + looks.map(function (lk) {
        var active = (prefs.look || 'institutional') === lk.id;
        return '<button type="button" class="card card-body stack-sm" data-set-look="' + lk.id + '" style="text-align:left;cursor:pointer;' + (active ? 'border-color:var(--primary);border-width:2px' : '') + '">' +
          '<div style="height:28px;border-radius:4px;border:1px solid var(--border);background:linear-gradient(120deg,' + lk.bg + ' 65%,' + lk.accent + ' 65%)"></div>' +
          '<strong class="text-sm">' + esc(lk.name) + '</strong><span class="text-xs text-muted">' + esc(lk.desc) + '</span>' +
        '</button>';
      }).join('') + '</div></div>' +
      '<hr class="divider" />' +
      '<div class="stack">' +
        '<div class="row-between"><div><div class="font-semibold text-sm">' + (l === 'vi' ? 'Ngôn ngữ hiển thị' : 'Language') + '</div><div class="text-xs text-muted">' + (l === 'vi' ? 'Giữ nguyên thuật ngữ CFA tiếng Anh chuẩn.' : 'Keeps official English CFA terms accurate.') + '</div></div><div class="segmented"><button type="button" class="segmented-btn' + (l === 'vi' ? ' is-active' : '') + '" data-set-lang="vi">VI</button><button type="button" class="segmented-btn' + (l === 'en' ? ' is-active' : '') + '" data-set-lang="en">EN</button></div></div>' +
        '<label class="row-between" style="cursor:pointer"><div><div class="font-semibold text-sm">' + (l === 'vi' ? 'Giãn chữ hỗ trợ đọc (Dyslexia-friendly)' : 'Dyslexia-Friendly Spacing') + '</div><div class="text-xs text-muted">' + (l === 'vi' ? 'Tăng khoảng cách chữ và dòng.' : 'Increases letter spacing and line height.') + '</div></div><input type="checkbox" id="set-dyslexia"' + (prefs.dyslexia ? ' checked' : '') + ' style="width:20px;height:20px;accent-color:var(--primary)" /></label>' +
        '<label class="row-between" style="cursor:pointer"><div><div class="font-semibold text-sm">' + (l === 'vi' ? 'Giảm hiệu ứng chuyển động' : 'Reduced Motion') + '</div><div class="text-xs text-muted">' + (l === 'vi' ? 'Tắt hoạt ảnh trang trí.' : 'Minimizes animations.') + '</div></div><input type="checkbox" id="set-motion"' + (prefs.reducedMotion ? ' checked' : '') + ' style="width:20px;height:20px;accent-color:var(--primary)" /></label>' +
        '<div class="row-between"><div class="font-semibold text-sm">' + (l === 'vi' ? 'Nền tảng phát hiện' : 'Detected Platform') + '</div><span class="badge badge-primary mono">' + esc(platform.toUpperCase()) + '</span></div>' +
      '</div>' +
    '</div>';
  }

  function render(container) {
    var l = lang();
    var tabs = [
      { id: 'formulas', label: l === 'vi' ? 'Công thức' : 'Formulas' },
      { id: 'traps', label: l === 'vi' ? 'Bẫy & Mẹo' : 'Traps & Tricks' },
      { id: 'glossary', label: l === 'vi' ? 'Từ điển' : 'Glossary' },
      { id: 'export', label: l === 'vi' ? 'Xuất & Sao lưu' : 'Export & Backup' },
      { id: 'settings', label: l === 'vi' ? 'Cài đặt' : 'Settings' }
    ];
    var body = activeTab === 'formulas' ? renderFormulasTab() : activeTab === 'traps' ? renderTrapsTab() : activeTab === 'glossary' ? renderGlossaryTab() : activeTab === 'export' ? renderExportTab() : renderSettingsTab();

    container.innerHTML =
      '<div class="stack-lg">' +
        '<header class="page-header"><div><h1 class="page-title">' + (l === 'vi' ? 'Tài liệu tra cứu & Công cụ' : 'Reference Library & Tools') + '</h1><p class="page-subtitle">' + (l === 'vi' ? 'Công thức, bẫy thi, từ điển song ngữ, xuất Markdown/Anki và cấu hình giao diện.' : 'Formulas, traps, bilingual glossary, exports, and reader settings.') + '</p></div></header>' +
        '<div class="tabs" role="tablist">' + tabs.map(function (tb) { return '<button type="button" class="tab-btn' + (activeTab === tb.id ? ' is-active' : '') + '" role="tab" aria-selected="' + (activeTab === tb.id) + '" data-tool-tab="' + tb.id + '">' + esc(tb.label) + '</button>'; }).join('') + '</div>' +
        '<div>' + body + '</div>' +
      '</div>';

    container.querySelectorAll('[data-tool-tab]').forEach(function (b) { b.addEventListener('click', function () { activeTab = b.getAttribute('data-tool-tab'); render(container); }); });
    var searchEl = container.querySelector('#tools-search');
    if (searchEl) searchEl.addEventListener('input', function () { searchQuery = searchEl.value; var pos = searchEl.selectionStart; render(container); var next = container.querySelector('#tools-search'); if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} } });
    container.querySelectorAll('[data-tf-lvl]').forEach(function (b) { b.addEventListener('click', function () { levelFilter = b.getAttribute('data-tf-lvl'); render(container); }); });
    var trapSel = container.querySelector('#tools-trap-type'); if (trapSel) trapSel.addEventListener('change', function () { trapFilter = trapSel.value; render(container); });

    var expMd = container.querySelector('#btn-exp-md'); if (expMd) expMd.addEventListener('click', function () { downloadText('cfa-mastery-study-guide.md', generateStudyGuideMarkdown(), 'text/markdown'); if (window.CFAMastery.App && window.CFAMastery.App.toast) window.CFAMastery.App.toast('Downloaded cfa-mastery-study-guide.md', 'success'); });
    var expAnki = container.querySelector('#btn-exp-anki'); if (expAnki) expAnki.addEventListener('click', function () { if (window.CFAMastery.Views.FlashcardsSM2 && window.CFAMastery.Views.FlashcardsSM2.exportAnkiTSV) window.CFAMastery.Views.FlashcardsSM2.exportAnkiTSV(); });
    var expJson = container.querySelector('#btn-exp-json'); if (expJson) expJson.addEventListener('click', function () { downloadText('cfa-mastery-backup.json', window.CFAMastery.Core.State.exportJSON(), 'application/json'); });
    var impFile = container.querySelector('#inp-imp-json'); if (impFile) impFile.addEventListener('change', function () {
      var file = impFile.files && impFile.files[0]; if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { var ok = window.CFAMastery.Core.State.importJSON(String(reader.result)); if (window.CFAMastery.App && window.CFAMastery.App.toast) window.CFAMastery.App.toast(ok ? 'Backup restored!' : 'Invalid JSON file', ok ? 'success' : 'error'); };
      reader.readAsText(file);
    });
    var impPaste = container.querySelector('#btn-imp-paste'); if (impPaste) impPaste.addEventListener('click', function () {
      var raw = (container.querySelector('#json-paste-area') || {}).value || '';
      var ok = window.CFAMastery.Core.State.importJSON(raw);
      if (window.CFAMastery.App && window.CFAMastery.App.toast) window.CFAMastery.App.toast(ok ? 'Backup restored!' : 'Invalid JSON payload', ok ? 'success' : 'error');
    });
    var resetBtn = container.querySelector('#btn-reset-all'); if (resetBtn) resetBtn.addEventListener('click', function () {
      if (window.confirm(l === 'vi' ? 'Bạn chắc chắn muốn XÓA TOÀN BỘ tiến độ học tập?' : 'Permanently delete ALL study progress?')) {
        window.CFAMastery.Core.State.resetAll();
        if (window.CFAMastery.App && window.CFAMastery.App.toast) window.CFAMastery.App.toast(l === 'vi' ? 'Đã đặt lại toàn bộ dữ liệu.' : 'All progress cleared.', 'success');
      }
    });
    container.querySelectorAll('[data-set-look]').forEach(function (b) { b.addEventListener('click', function () { window.CFAMastery.Core.State.setPref('look', b.getAttribute('data-set-look')); }); });
    container.querySelectorAll('[data-set-lang]').forEach(function (b) { b.addEventListener('click', function () { window.CFAMastery.Core.State.setPref('lang', b.getAttribute('data-set-lang')); }); });
    var dys = container.querySelector('#set-dyslexia'); if (dys) dys.addEventListener('change', function () { window.CFAMastery.Core.State.setPref('dyslexia', dys.checked); });
    var mot = container.querySelector('#set-motion'); if (mot) mot.addEventListener('change', function () { window.CFAMastery.Core.State.setPref('reducedMotion', mot.checked); });
  }

  window.CFAMastery.Views.PlannerTools = { render: render };
})();
