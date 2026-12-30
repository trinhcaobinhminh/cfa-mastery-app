window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function () {
  'use strict';

  var session = null;
  var timerId = null;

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
  function formatTime(sec) {
    var s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function flattenExamItems(level, exam) {
    var items = [];
    if (!exam) return items;
    if (Array.isArray(exam.questions)) exam.questions.forEach(function (q, i) { items.push({ index: i, q: q, vignette: null }); });
    (exam.vignettes || exam.cases || []).forEach(function (g) {
      (g.questions || []).forEach(function (q) { items.push({ index: items.length, q: q, vignette: g }); });
    });
    return items;
  }
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function startTimer(container) {
    stopTimer();
    timerId = setInterval(function () {
      if (!session || session.paused || session.finished) return;
      session.remainingSec = Math.max(0, session.remainingSec - 1);
      var timerEl = container.querySelector('#cbt-timer');
      if (timerEl) { timerEl.textContent = formatTime(session.remainingSec); timerEl.classList.toggle('is-warning', session.remainingSec < 300); }
      if (session.remainingSec <= 0) finishExam(container);
    }, 1000);
  }
  function gradeExam() {
    var totalPts = 0, earnedPts = 0, byTopic = {};
    session.items.forEach(function (it) {
      var q = it.q, code = q.topicCode || (q.topicId ? q.topicId.toUpperCase() : session.level);
      if (!byTopic[code]) byTopic[code] = { code: code, earned: 0, total: 0 };
      var ans = session.answers[it.index];
      if (q.type === 'constructed') {
        var rubric = q.rubric || [];
        var maxM = rubric.reduce(function (a, r) { return a + (Number(r.marks) || 1); }, 0) || 1;
        var checked = session.rubricMarks[it.index] || [];
        var gotM = rubric.reduce(function (a, r, i) { return a + (checked.indexOf(i) !== -1 ? (Number(r.marks) || 1) : 0); }, 0);
        totalPts += maxM; earnedPts += gotM; byTopic[code].total += maxM; byTopic[code].earned += gotM;
        it._correct = (gotM / maxM) >= 0.7; it._scoreText = gotM + '/' + maxM;
      } else {
        totalPts += 1; byTopic[code].total += 1;
        var ok = false;
        if (q.type === 'numeric') {
          var num = Number(ans), tol = q.tolerance !== undefined ? Number(q.tolerance) : 0.05;
          ok = ans !== undefined && ans !== '' && isFinite(num) && Math.abs(num - Number(q.answer)) <= tol;
        } else ok = ans !== undefined && String(ans) === String(q.answer);
        if (ok) { earnedPts += 1; byTopic[code].earned += 1; }
        it._correct = ok;
      }
    });
    var pct = totalPts > 0 ? Math.round((earnedPts / totalPts) * 100) : 0;
    var mps = (session.exam && session.exam.passScorePct) || 70;
    var res = {
      id: 'exam-' + Date.now(),
      level: session.level,
      date: new Date().toISOString(),
      scorePct: pct,
      passed: pct >= mps,
      durationSec: Math.max(0, Math.round((session.exam.durationMin || 45) * 60 - session.remainingSec)),
      topicBreakdown: Object.keys(byTopic).map(function (k) { var b = byTopic[k]; return { code: b.code, pct: b.total > 0 ? Math.round((b.earned / b.total) * 100) : 0, earned: b.earned, total: b.total }; })
    };
    window.CFAMastery.Core.State.recordExamResult(res);
    return res;
  }
  function finishExam(container) {
    stopTimer();
    session.finished = true;
    session.result = gradeExam();
    if (window.CFAMastery.Core.Bridge) window.CFAMastery.Core.Bridge.haptic(session.result.passed ? 'success' : 'warning');
    renderReport(container);
  }

  function renderLobby(container) {
    var l = lang(), exams = (window.CFAMastery.DATA && window.CFAMastery.DATA.exams) || {};
    var history = (getState().examHistory || []).slice(-6).reverse();
    var cards = ['L1', 'L2', 'L3'].map(function (lv) {
      var ex = exams[lv], count = ex ? flattenExamItems(lv, ex).length : 0;
      return '<article class="card card-body stack">' +
        '<div class="row-sm"><span class="badge badge-primary mono">Level ' + lv.slice(1) + '</span><span class="badge badge-accent mono">' + (ex ? ex.durationMin : 45) + ' min</span><span class="badge badge-neutral">' + count + ' Qs</span></div>' +
        '<h2>' + esc(ex ? t(ex.title) : 'CFA ' + lv + ' Mock Exam') + '</h2>' +
        '<p class="text-sm text-muted" style="margin:0">' + esc(ex ? t(ex.description) : '') + '</p>' +
        '<div class="text-xs text-muted">' + (l === 'vi' ? 'Điểm đỗ ước tính (MPS): ' : 'Estimated MPS: ') + '<strong class="mono">' + ((ex && ex.passScorePct) || 70) + '%</strong></div>' +
        '<button type="button" class="btn btn-primary" data-start-exam="' + lv + '"' + (count === 0 ? ' disabled' : '') + ' style="margin-top:auto">' + icon('exam') + '<span>' + (l === 'vi' ? 'Bắt đầu thi ' : 'Start ') + lv + '</span></button>' +
      '</article>';
    }).join('');

    var histHtml = history.length
      ? '<div class="table-wrap"><table class="exhibit-table"><thead><tr><th>' + (l === 'vi' ? 'Ngày' : 'Date') + '</th><th>Level</th><th class="num">' + (l === 'vi' ? 'Điểm' : 'Score') + '</th><th class="num">' + (l === 'vi' ? 'Thời gian' : 'Time') + '</th><th>' + (l === 'vi' ? 'Kết quả' : 'Result') + '</th></tr></thead><tbody>' +
        history.map(function (h) {
          return '<tr><td class="mono">' + esc(String(h.date || '').slice(0, 10)) + '</td><td class="mono">' + esc(h.level) + '</td><td class="num">' + h.scorePct + '%</td><td class="num">' + formatTime(h.durationSec || 0) + '</td><td><span class="badge ' + (h.passed ? 'badge-success' : 'badge-danger') + '">' + (h.passed ? 'PASS' : 'BELOW MPS') + '</span></td></tr>';
        }).join('') + '</tbody></table></div>'
      : '<p class="text-sm text-muted">' + (l === 'vi' ? 'Chưa có lịch sử thi thử nào.' : 'No mock exam attempts recorded yet.') + '</p>';

    container.innerHTML =
      '<div class="stack-lg">' +
        '<header class="page-header"><div><h1 class="page-title">' + (l === 'vi' ? 'Phòng thi thử CBT (Mock Exam)' : 'CBT Mock Exam Simulator') + '</h1><p class="page-subtitle">' + (l === 'vi' ? 'Mô phỏng Prometric CBT với đồng hồ đếm ngược, gắn cờ câu hỏi và chia đôi màn hình Vignette.' : 'Realistic Prometric-style CBT simulator with timer, flags, and split-pane vignettes.') + '</p></div></header>' +
        '<section class="grid-3">' + cards + '</section>' +
        '<section class="card"><div class="card-header"><h2>' + (l === 'vi' ? 'Lịch sử thi thử' : 'Recent Exam History') + '</h2></div><div class="card-body">' + histHtml + '</div></section>' +
      '</div>';

    container.querySelectorAll('[data-start-exam]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lv = btn.getAttribute('data-start-exam'), ex = exams[lv]; if (!ex) return;
        session = { level: lv, exam: ex, items: flattenExamItems(lv, ex), idx: 0, answers: {}, flags: {}, rubricMarks: {}, remainingSec: (ex.durationMin || 45) * 60, paused: false, finished: false, result: null };
        renderActive(container); startTimer(container);
      });
    });
  }

  function renderExhibitHTML(vig) {
    var exhibits = (vig.exhibits || []).map(function (ex) {
      var th = (ex.headers || []).map(function (h) { return '<th>' + esc(t(h)) + '</th>'; }).join('');
      var tr = (ex.rows || []).map(function (row) {
        return '<tr>' + row.map(function (cell, i) {
          var v = t(cell);
          return '<td' + (i > 0 && /^[+-]?[\d.,%$€¥()–-]+$/.test(String(v).trim()) ? ' class="num"' : '') + '>' + esc(v) + '</td>';
        }).join('') + '</tr>';
      }).join('');
      return '<div class="exhibit-card"><div class="exhibit-title">' + esc(t(ex.title)) + '</div><div class="table-wrap"><table class="exhibit-table"><thead><tr>' + th + '</tr></thead><tbody>' + tr + '</tbody></table></div></div>';
    }).join('');
    return '<aside class="cbt-pane stack"><span class="badge badge-accent" style="align-self:flex-start">' + esc(session.level) + ' Vignette</span><h3>' + esc(t(vig.title)) + '</h3><div class="prose text-sm">' + math(vig.context) + '</div>' + exhibits + '</aside>';
  }

  function renderActive(container) {
    var l = lang(), item = session.items[session.idx], q = item.q;
    var isFlagged = Boolean(session.flags[item.index]), curAns = session.answers[item.index];
    var letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    var navGrid = session.items.map(function (it) {
      var ans = session.answers[it.index] !== undefined && session.answers[it.index] !== '';
      var cls = 'q-nav-btn' + (it.index === session.idx ? ' is-current' : '') + (ans ? ' is-answered' : '') + (session.flags[it.index] ? ' is-flagged' : '');
      return '<button type="button" class="' + cls + '" data-jump="' + it.index + '">' + (it.index + 1) + '</button>';
    }).join('');

    var qInputHtml = '';
    if (q.type === 'constructed') {
      var rubric = q.rubric || [], chk = session.rubricMarks[item.index] || [];
      qInputHtml = '<textarea class="textarea" id="cbt-essay" rows="5" placeholder="' + (l === 'vi' ? 'Trình bày lập luận theo chuẩn CFA (Determine / Justify / Calculate)…' : 'Enter constructed response bullets…') + '">' + esc(curAns || '') + '</textarea>' +
        '<div class="stack-sm"><h4>' + (l === 'vi' ? 'Rubric tự chấm' : 'Self-Check Rubric') + '</h4><div class="rubric-list">' + rubric.map(function (r, idx) {
          return '<label class="rubric-item"><input type="checkbox" data-cbt-rubric="' + idx + '"' + (chk.indexOf(idx) !== -1 ? ' checked' : '') + ' style="accent-color:var(--primary);margin-top:3px" /><span style="flex:1">' + math(r.point) + '</span><strong class="mono text-primary">+' + (r.marks || 1) + '</strong></label>';
        }).join('') + '</div></div>';
    } else if (q.type === 'numeric') {
      qInputHtml = '<input type="number" step="any" class="input" id="cbt-numeric" style="max-width:240px" value="' + esc(curAns !== undefined ? curAns : '') + '" placeholder="' + (l === 'vi' ? 'Nhập kết quả số…' : 'Enter numeric value…') + '" />';
    } else {
      qInputHtml = '<div class="option-list">' + (q.options || []).map(function (opt, idx) {
        var sel = String(curAns) === String(opt.id);
        return '<button type="button" class="option-card' + (sel ? ' is-selected' : '') + '" data-cbt-pick="' + esc(opt.id) + '"><span class="option-letter">' + letters[idx] + '</span><span>' + math(opt.text) + '</span></button>';
      }).join('') + '</div>';
    }

    container.innerHTML =
      '<div class="stack">' +
        '<div class="cbt-topbar">' +
          '<div class="row-sm"><span class="badge badge-primary mono">' + esc(session.level) + ' CBT</span><span class="mono text-sm text-muted">Q ' + (session.idx + 1) + ' / ' + session.items.length + '</span></div>' +
          '<div class="row-sm"><span class="cbt-timer' + (session.remainingSec < 300 ? ' is-warning' : '') + '">' + icon('clock') + '<span id="cbt-timer">' + formatTime(session.remainingSec) + '</span></span><button type="button" class="btn btn-ghost btn-sm" id="cbt-pause">' + (session.paused ? (l === 'vi' ? 'Tiếp tục' : 'Resume') : (l === 'vi' ? 'Tạm dừng' : 'Pause')) + '</button></div>' +
          '<div class="row-sm"><button type="button" class="btn btn-sm ' + (isFlagged ? 'btn-primary' : 'btn-secondary') + '" id="cbt-flag">' + icon('flag') + '<span>' + (isFlagged ? (l === 'vi' ? 'Đã gắn cờ' : 'Flagged') : 'Flag') + '</span></button>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="cbt-calc">' + icon('calculator') + '<span>BA II</span></button>' +
          '<button type="button" class="btn btn-ghost btn-sm" id="cbt-exit">' + icon('chevronLeft') + '<span>' + (l === 'vi' ? 'Đổi đề' : 'Switch') + '</span></button>' +
          '<button type="button" class="btn btn-danger btn-sm" id="cbt-finish">' + (l === 'vi' ? 'Nộp bài' : 'Finish') + '</button></div>' +
        '</div>' +
        (item.vignette ? '<div class="cbt-split">' + renderExhibitHTML(item.vignette) : '') +
        '<section class="' + (item.vignette ? 'cbt-pane' : 'card card-body') + ' stack">' +
          '<div class="row-sm"><span class="badge badge-neutral mono">' + esc(q.topicCode || session.level) + '</span><span class="badge badge-neutral">' + esc((q.type || 'mcq').toUpperCase()) + '</span></div>' +
          '<div class="quiz-prompt">' + math(q.prompt) + '</div>' +
          qInputHtml +
          '<div class="row-between" style="padding-top:8px;border-top:1px solid var(--border)">' +
            '<button type="button" class="btn btn-secondary" id="cbt-prev"' + (session.idx === 0 ? ' disabled' : '') + '>' + icon('chevronLeft') + '<span>' + (l === 'vi' ? 'Câu trước' : 'Previous') + '</span></button>' +
            '<button type="button" class="btn btn-primary" id="cbt-next"' + (session.idx >= session.items.length - 1 ? ' disabled' : '') + '><span>' + (l === 'vi' ? 'Câu tiếp' : 'Next') + '</span>' + icon('chevronRight') + '</button>' +
          '</div>' +
        '</section>' +
        (item.vignette ? '</div>' : '') +
        '<div class="card card-body stack-sm"><div class="row-between text-xs"><strong class="text-secondary">' + (l === 'vi' ? 'Điều hướng câu hỏi' : 'Question Navigator') + '</strong><span class="text-muted mono">' + Object.keys(session.answers).length + '/' + session.items.length + ' done · ' + Object.keys(session.flags).filter(function (k) { return session.flags[k]; }).length + ' flagged</span></div><div class="q-nav-grid">' + navGrid + '</div></div>' +
      '</div>';

    container.querySelector('#cbt-pause').addEventListener('click', function () { session.paused = !session.paused; renderActive(container); });
    container.querySelector('#cbt-flag').addEventListener('click', function () { session.flags[item.index] = !session.flags[item.index]; renderActive(container); });
    container.querySelector('#cbt-calc').addEventListener('click', function () { if (window.CFAMastery.Views.Labs && window.CFAMastery.Views.Labs.openCalculator) window.CFAMastery.Views.Labs.openCalculator(); });
    container.querySelector('#cbt-exit').addEventListener('click', function () {
      var hasAnswers = Object.keys(session.answers).length > 0;
      if (!hasAnswers || window.confirm(l === 'vi' ? 'Thoát bài thi hiện tại để chọn đề khác? (Kết quả chưa nộp sẽ không được lưu)' : 'Exit current exam and return to lobby? (Unsubmitted answers will be discarded)')) {
        stopTimer();
        session = null;
        renderLobby(container);
      }
    });
    container.querySelector('#cbt-finish').addEventListener('click', function () { if (window.confirm(l === 'vi' ? 'Nộp bài thi và chấm điểm ngay?' : 'Submit exam and generate score report?')) finishExam(container); });
    container.querySelector('#cbt-prev').addEventListener('click', function () { if (session.idx > 0) { session.idx--; renderActive(container); } });
    container.querySelector('#cbt-next').addEventListener('click', function () { if (session.idx < session.items.length - 1) { session.idx++; renderActive(container); } });
    container.querySelectorAll('[data-jump]').forEach(function (b) { b.addEventListener('click', function () { session.idx = Number(b.getAttribute('data-jump')); renderActive(container); }); });
    container.querySelectorAll('[data-cbt-pick]').forEach(function (b) { b.addEventListener('click', function () { session.answers[item.index] = b.getAttribute('data-cbt-pick'); renderActive(container); }); });
    var numInp = container.querySelector('#cbt-numeric'); if (numInp) numInp.addEventListener('input', function () { session.answers[item.index] = numInp.value; });
    var essayInp = container.querySelector('#cbt-essay'); if (essayInp) essayInp.addEventListener('input', function () { session.answers[item.index] = essayInp.value; });
    container.querySelectorAll('[data-cbt-rubric]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var idx = Number(chk.getAttribute('data-cbt-rubric'));
        var arr = (session.rubricMarks[item.index] || []).slice(), p = arr.indexOf(idx);
        if (chk.checked && p === -1) arr.push(idx); else if (!chk.checked && p !== -1) arr.splice(p, 1);
        session.rubricMarks[item.index] = arr;
      });
    });
  }

  function renderReport(container) {
    var l = lang(), res = session.result;
    var bars = (res.topicBreakdown || []).map(function (b) {
      var bg = b.pct >= 70 ? 'var(--success)' : (b.pct >= 50 ? 'var(--primary)' : 'var(--danger)');
      return '<div class="bar-row"><span class="mono font-semibold">' + esc(b.code) + '</span><div class="bar-track"><div class="bar-fill" style="width:' + b.pct + '%;background:' + bg + '"></div></div><strong class="mono" style="text-align:right">' + b.pct + '%</strong></div>';
    }).join('');
    var review = session.items.map(function (it) {
      var q = it.q;
      return '<article class="card card-body stack-sm" style="border-left:4px solid ' + (it._correct ? 'var(--success)' : 'var(--danger)') + '">' +
        '<div class="row-between"><span class="badge ' + (it._correct ? 'badge-success' : 'badge-danger') + '">' + (it._correct ? (l === 'vi' ? 'Đạt' : 'Correct') : (l === 'vi' ? 'Cần ôn' : 'Missed')) + (it._scoreText ? ' (' + it._scoreText + ')' : '') + '</span><span class="mono text-xs text-muted">Q' + (it.index + 1) + ' · ' + esc(q.topicCode || session.level) + '</span></div>' +
        '<div class="text-sm">' + math(q.prompt) + '</div>' +
        '<div class="card-flat text-sm" style="padding:10px 12px"><strong>' + (l === 'vi' ? 'Giải thích: ' : 'Rationale: ') + '</strong>' + math(q.modelAnswer || q.why) + '</div>' +
      '</article>';
    }).join('');
    container.innerHTML =
      '<div class="stack-lg">' +
        '<section class="card card-body row-between" style="border-left:5px solid ' + (res.passed ? 'var(--success)' : 'var(--danger)') + '">' +
          '<div class="stack-sm"><span class="badge ' + (res.passed ? 'badge-success' : 'badge-danger') + '" style="align-self:flex-start">' + (res.passed ? (l === 'vi' ? 'VƯỢT NGƯỠNG MPS' : 'EST. PASS (≥ MPS)') : (l === 'vi' ? 'DƯỚI NGƯỠNG MPS' : 'BELOW EST. MPS')) + '</span><h1>' + esc(session.level + ' — ') + '<span class="mono">' + res.scorePct + '%</span></h1><p class="text-sm text-muted" style="margin:0">' + (l === 'vi' ? 'Thời gian: ' : 'Elapsed: ') + '<strong class="mono">' + formatTime(res.durationSec) + '</strong></p></div>' +
          '<button type="button" class="btn btn-primary" id="btn-back-lobby">' + (l === 'vi' ? 'Về phòng thi' : 'Back to Lobby') + '</button>' +
        '</section>' +
        '<section class="card"><div class="card-header"><h2>' + (l === 'vi' ? 'Phân tích theo chuyên đề' : 'Topic Breakdown') + '</h2></div><div class="card-body"><div class="bar-list">' + bars + '</div></div></section>' +
        '<section class="stack"><h2 class="section-heading" style="margin:0">' + (l === 'vi' ? 'Xem lại chi tiết' : 'Question Review') + '</h2>' + review + '</section>' +
      '</div>';
    container.querySelector('#btn-back-lobby').addEventListener('click', function () { session = null; renderLobby(container); });
  }

  function render(container) {
    if (session && !session.finished) renderActive(container);
    else if (session && session.finished) renderReport(container);
    else renderLobby(container);
  }

  window.CFAMastery.Views.ExamSim = { render: render, destroy: stopTimer };
})();
