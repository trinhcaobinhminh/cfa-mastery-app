window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function () {
  'use strict';

  var filterLevel = 'ALL';
  var filterTag = 'ALL';
  var dueOnly = true;
  var flipped = false;
  var keyHandler = null;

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
  function icon(name, cls) { return window.CFAMastery.Core.Icons ? window.CFAMastery.Core.Icons.get(name, cls || '') : ''; }

  function collectCards() {
    var levels = (window.CFAMastery.DATA && window.CFAMastery.DATA.levels) || {};
    var out = [];
    ['L1', 'L2', 'L3'].forEach(function (lv) {
      ((levels[lv] && levels[lv].topics) || []).forEach(function (tp) {
        (tp.flashcards || []).forEach(function (c) {
          out.push({ id: c.id, front: c.front, back: c.back, tag: c.tag || tp.code, level: lv, topicId: tp.id, topicTitle: t(tp.title) });
        });
      });
    });
    return out;
  }

  function formatInterval(days) {
    if (days < 1) return lang() === 'vi' ? '< 1 ngày' : '< 1d';
    if (days === 1) return lang() === 'vi' ? '1 ngày' : '1d';
    if (days < 30) return days + (lang() === 'vi' ? ' ngày' : 'd');
    return (Math.round((days / 30) * 10) / 10) + (lang() === 'vi' ? ' tháng' : 'mo');
  }

  function previewInterval(sm2Rec, quality) {
    var r = sm2Rec || { reps: 0, interval: 0, ease: 2.5 };
    if (quality === 1) return 1;
    if (quality === 2) return Math.max(1, Math.round((r.interval || 1) * 1.2));
    if (quality === 3) return r.reps === 0 ? 1 : (r.reps === 1 ? 6 : Math.max(1, Math.round((r.interval || 1) * (r.ease || 2.5))));
    return r.reps === 0 ? 4 : (r.reps === 1 ? 9 : Math.max(2, Math.round((r.interval || 1) * (r.ease || 2.5) * 1.3)));
  }

  function exportAnkiTSV(cards) {
    var header = '#separator:tab\n#html:true\n#tags column:3\n';
    var lines = cards.map(function (c) {
      var front = t(c.front).replace(/\t/g, ' ').replace(/\r?\n/g, '<br>');
      var back = (t(c.back) + '<br><small><em>CFA ' + c.level + ' · ' + c.tag + ' — ' + c.topicTitle + '</em></small>').replace(/\t/g, ' ').replace(/\r?\n/g, '<br>');
      var tags = ('CFA ' + c.level + ' ' + c.tag).replace(/\s+/g, ' ');
      return front + '\t' + back + '\t' + tags;
    });
    var blob = new Blob([header + lines.join('\n')], { type: 'text/tab-separated-values;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = 'cfa-mastery-anki.tsv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    if (window.CFAMastery.App && window.CFAMastery.App.toast) {
      window.CFAMastery.App.toast((lang() === 'vi' ? 'Đã xuất ' : 'Exported ') + cards.length + ' Anki cards (.tsv)', 'success');
    }
  }

  function destroy() {
    if (keyHandler) { window.removeEventListener('keydown', keyHandler); keyHandler = null; }
  }

  function render(container) {
    destroy();
    var l = lang();
    var state = getState();
    var sm2 = state.sm2 || {};
    var now = Date.now();
    var allCards = collectCards();

    var tags = [];
    allCards.forEach(function (c) {
      if ((filterLevel === 'ALL' || c.level === filterLevel) && tags.indexOf(c.tag) === -1) tags.push(c.tag);
    });
    if (filterTag !== 'ALL' && tags.indexOf(filterTag) === -1) filterTag = 'ALL';

    var scoped = allCards.filter(function (c) {
      if (filterLevel !== 'ALL' && c.level !== filterLevel) return false;
      if (filterTag !== 'ALL' && c.tag !== filterTag) return false;
      return true;
    });

    var dueCount = 0, learningCount = 0, masteredCount = 0;
    var queue = [];
    scoped.forEach(function (c) {
      var rec = sm2[c.id];
      var isDue = !rec || !rec.due || rec.due <= now;
      if (isDue) dueCount++;
      if (rec && rec.interval >= 21) masteredCount++;
      else if (rec && rec.reps > 0) learningCount++;
      if (!dueOnly || isDue) queue.push(c);
    });

    var card = queue[0] || null;
    var rec = card ? sm2[card.id] : null;

    var stageHtml = card
      ? '<div class="stack">' +
          '<div class="flashcard-stage">' +
            '<button type="button" class="flashcard' + (flipped ? ' is-flipped' : '') + '" id="sm2-card" aria-label="' + esc(l === 'vi' ? 'Chạm hoặc nhấn Space để lật thẻ' : 'Tap or press Space to flip card') + '">' +
              '<div class="flashcard-inner">' +
                '<div class="flashcard-face">' +
                  '<div class="row-between"><span class="badge badge-primary mono">' + esc(card.level + ' · ' + card.tag) + '</span><span class="text-xs text-muted">' + esc(card.topicTitle) + '</span></div>' +
                  '<div style="font-size:1.15rem;text-align:center;margin:auto 0">' + math(card.front) + '</div>' +
                  '<div class="text-xs text-muted" style="text-align:center">' + (l === 'vi' ? 'Nhấn Space / Enter hoặc chạm để xem đáp án' : 'Press Space / Enter or tap to flip') + '</div>' +
                '</div>' +
                '<div class="flashcard-face flashcard-back">' +
                  '<div class="row-between"><span class="badge badge-accent mono">' + esc(card.level + ' · ' + card.tag) + '</span><span class="text-xs text-muted">' + (l === 'vi' ? 'Đáp án' : 'Answer') + '</span></div>' +
                  '<div style="font-size:1.05rem;margin:auto 0">' + math(card.back) + '</div>' +
                  '<div class="text-xs text-muted" style="text-align:center">' + (l === 'vi' ? 'Đánh giá mức độ ghi nhớ (phím 1–4)' : 'Rate recall quality (keys 1–4)') + '</div>' +
                '</div>' +
              '</div>' +
            '</button>' +
          '</div>' +
          '<div class="sm2-actions">' +
            [
              { q: 1, cls: 'sm2-again', lbl: l === 'vi' ? 'Lại (1)' : 'Again (1)' },
              { q: 2, cls: 'sm2-hard', lbl: l === 'vi' ? 'Khó (2)' : 'Hard (2)' },
              { q: 3, cls: 'sm2-good', lbl: l === 'vi' ? 'Tốt (3)' : 'Good (3)' },
              { q: 4, cls: 'sm2-easy', lbl: l === 'vi' ? 'Dễ (4)' : 'Easy (4)' }
            ].map(function (b) {
              return '<button type="button" class="sm2-btn ' + b.cls + '" data-rate="' + b.q + '"' + (!flipped ? ' disabled style="opacity:0.45"' : '') + '>' +
                '<span>' + esc(b.lbl) + '</span>' +
                '<span class="sm2-interval">' + esc(formatInterval(previewInterval(rec, b.q))) + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>'
      : '<div class="empty-state">' +
          icon('check') +
          '<h2>' + (l === 'vi' ? 'Bạn đã hoàn thành toàn bộ thẻ đến hạn!' : 'All due flashcards reviewed!') + '</h2>' +
          '<p class="text-sm text-muted">' + (l === 'vi' ? 'Tắt "Chỉ thẻ đến hạn" để ôn thêm.' : 'Disable "Due Only" to browse or study ahead.') + '</p>' +
          '<button type="button" class="btn btn-secondary" id="btn-show-all-cards">' + (l === 'vi' ? 'Xem tất cả thẻ' : 'Browse All Cards') + '</button>' +
        '</div>';

    container.innerHTML =
      '<div class="stack-lg">' +
        '<header class="page-header">' +
          '<div><h1 class="page-title">' + (l === 'vi' ? 'Flashcards lặp lại ngắt quãng (SM-2)' : 'SM-2 Spaced Repetition Flashcards') + '</h1>' +
          '<p class="page-subtitle">' + (l === 'vi' ? 'Thuật toán SM-2 tự động tính lịch ôn tối ưu · Xuất thẳng sang Anki (.tsv).' : 'True SM-2 scheduling with one-click Anki .tsv deck export.') + '</p></div>' +
          '<button type="button" class="btn btn-secondary" id="btn-export-anki">' + icon('download') + '<span>' + (l === 'vi' ? 'Xuất Anki (.tsv)' : 'Export Anki (.tsv)') + '</span></button>' +
        '</header>' +
        '<section class="grid-4">' +
          '<div class="stat-card"><span class="stat-label">' + (l === 'vi' ? 'Đến hạn hôm nay' : 'Due Now') + '</span><span class="stat-value text-danger">' + dueCount + '</span></div>' +
          '<div class="stat-card"><span class="stat-label">' + (l === 'vi' ? 'Đang học' : 'Learning') + '</span><span class="stat-value text-primary">' + learningCount + '</span></div>' +
          '<div class="stat-card"><span class="stat-label">' + (l === 'vi' ? 'Thành thạo (≥21d)' : 'Mastered (≥21d)') + '</span><span class="stat-value text-success">' + masteredCount + '</span></div>' +
          '<div class="stat-card"><span class="stat-label">' + (l === 'vi' ? 'Tổng số thẻ' : 'Total Cards') + '</span><span class="stat-value">' + scoped.length + '</span></div>' +
        '</section>' +
        '<div class="card card-body row-between">' +
          '<div class="segmented">' + ['ALL', 'L1', 'L2', 'L3'].map(function (lv) {
            return '<button type="button" class="segmented-btn' + (filterLevel === lv ? ' is-active' : '') + '" data-fl="' + lv + '">' + (lv === 'ALL' ? (l === 'vi' ? 'Tất cả' : 'All') : lv) + '</button>';
          }).join('') + '</div>' +
          '<div class="row-sm">' +
            '<select class="select" id="fc-tag-select" style="width:auto;min-width:130px" aria-label="Filter by topic code"><option value="ALL">' + (l === 'vi' ? 'Mọi chuyên đề' : 'All Codes') + '</option>' +
            tags.map(function (tg) { return '<option value="' + esc(tg) + '"' + (filterTag === tg ? ' selected' : '') + '>' + esc(tg) + '</option>'; }).join('') +
            '</select>' +
            '<label class="pill' + (dueOnly ? ' is-active' : '') + '"><input type="checkbox" id="fc-due-only"' + (dueOnly ? ' checked' : '') + ' style="accent-color:var(--primary)" /><span>' + (l === 'vi' ? 'Chỉ đến hạn' : 'Due Only') + '</span></label>' +
          '</div>' +
        '</div>' +
        stageHtml +
      '</div>';

    container.querySelectorAll('[data-fl]').forEach(function (b) {
      b.addEventListener('click', function () { filterLevel = b.getAttribute('data-fl'); flipped = false; render(container); });
    });
    var tagSel = container.querySelector('#fc-tag-select');
    if (tagSel) tagSel.addEventListener('change', function () { filterTag = tagSel.value; flipped = false; render(container); });
    var dueChk = container.querySelector('#fc-due-only');
    if (dueChk) dueChk.addEventListener('change', function () { dueOnly = dueChk.checked; flipped = false; render(container); });
    var showAllBtn = container.querySelector('#btn-show-all-cards');
    if (showAllBtn) showAllBtn.addEventListener('click', function () { dueOnly = false; flipped = false; render(container); });
    var expBtn = container.querySelector('#btn-export-anki');
    if (expBtn) expBtn.addEventListener('click', function () { exportAnkiTSV(scoped.length ? scoped : allCards); });

    var cardEl = container.querySelector('#sm2-card');
    if (cardEl) {
      cardEl.addEventListener('click', function () {
        flipped = !flipped;
        cardEl.classList.toggle('is-flipped', flipped);
        container.querySelectorAll('[data-rate]').forEach(function (b) { b.disabled = !flipped; b.style.opacity = flipped ? '1' : '0.45'; });
      });
    }
    container.querySelectorAll('[data-rate]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!card) return;
        var q = Number(b.getAttribute('data-rate'));
        window.CFAMastery.Core.State.reviewCard(card.id, q);
        if (window.CFAMastery.Core.Bridge) window.CFAMastery.Core.Bridge.haptic(q >= 3 ? 'success' : 'light');
        flipped = false;
        render(container);
      });
    });

    keyHandler = function (e) {
      if (!card) return;
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (cardEl) cardEl.click(); }
      else if (flipped && ['1', '2', '3', '4'].indexOf(e.key) !== -1) {
        var btn = container.querySelector('[data-rate="' + e.key + '"]');
        if (btn && !btn.disabled) btn.click();
      }
    };
    window.addEventListener('keydown', keyHandler);
  }

  window.CFAMastery.Views.FlashcardsSM2 = { render: render, destroy: destroy, exportAnkiTSV: function () { exportAnkiTSV(collectCards()); } };
})();
