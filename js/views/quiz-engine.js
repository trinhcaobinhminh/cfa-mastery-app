window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function () {
  'use strict';

  var filterLevel = 'L1';
  var filterTopic = 'ALL';
  var filterDiff = 'ALL';
  var retryMissedOnly = false;
  var activePool = [];
  var currentIdx = 0;
  var lastPoolSig = null;
  var answeredMap = {};
  var shuffledOptsMap = {};
  var showHint = false;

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

  function getAllTopics() {
    var levels = (window.CFAMastery.DATA && window.CFAMastery.DATA.levels) || {};
    var out = [];
    ['L1', 'L2', 'L3'].forEach(function (lv) {
      ((levels[lv] && levels[lv].topics) || []).forEach(function (tp) { out.push(tp); });
    });
    return out;
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function buildPool() {
    var state = getState();
    var missedSet = {};
    (state.misconceptions || []).forEach(function (m) { if (!m.resolved && m.questionId) missedSet[m.questionId] = true; });
    var pool = [];
    getAllTopics().forEach(function (tp) {
      if (filterLevel !== 'ALL' && tp.level !== filterLevel) return;
      if (filterTopic !== 'ALL' && tp.id !== filterTopic) return;
      (tp.questions || []).forEach(function (q) {
        if (filterDiff !== 'ALL' && q.difficulty !== filterDiff) return;
        if (retryMissedOnly && !missedSet[q.id]) return;
        pool.push({ topic: tp, q: q, key: tp.id + '::' + q.id });
      });
    });
    activePool = pool;
    currentIdx = 0;
  }
  function getShuffledOpts(entry) {
    if (!shuffledOptsMap[entry.key]) shuffledOptsMap[entry.key] = shuffle(entry.q.options || []);
    return shuffledOptsMap[entry.key];
  }
  function errorBreakdownForTopic(state, topicId) {
    var counts = { conceptual: 0, formula: 0, calculation: 0, trap: 0 };
    (state.misconceptions || []).forEach(function (m) {
      if (m.topicId === topicId && !m.resolved) counts[m.category || 'conceptual'] = (counts[m.category || 'conceptual'] || 0) + 1;
    });
    return counts;
  }

  function renderRecoveryBanner(topic, state) {
    var errs = (state.consecutiveErrors && state.consecutiveErrors[topic.id]) || 0;
    if (errs < 3) return '';
    var l = lang();
    var counts = errorBreakdownForTopic(state, topic.id);
    var catLabels = { conceptual: l === 'vi' ? 'Khái niệm' : 'Conceptual', formula: l === 'vi' ? 'Công thức' : 'Formula', calculation: l === 'vi' ? 'Tính toán' : 'Calculation', trap: l === 'vi' ? 'Bẫy đề' : 'Exam Trap' };
    return '<div class="recovery-panel" role="alert">' +
      '<div class="row-sm text-sm font-semibold">' + icon('alert') + '<span>' + (l === 'vi' ? 'Phục hồi chẩn đoán (3+ lỗi liên tiếp tại ' + topic.code + ')' : '3-Error Diagnostic Recovery (' + topic.code + ')') + '</span></div>' +
      '<p class="text-sm" style="margin:0">' + (l === 'vi' ? 'Bạn đã sai ' + errs + ' câu liên tiếp ở chuyên đề này. Hãy tạm dừng để vá gốc khái niệm trước khi làm tiếp.' : 'You have ' + errs + ' consecutive errors in this topic. Pause to fix the root misconception.') + '</p>' +
      '<div class="row-sm">' + Object.keys(counts).map(function (k) { return '<span class="badge badge-danger">' + esc(catLabels[k]) + ': <strong class="mono">' + counts[k] + '</strong></span>'; }).join('') + '</div>' +
      '<div class="row-sm">' +
        '<button type="button" class="btn btn-secondary btn-sm" id="btn-rec-hint">' + icon('sparkles') + '<span>' + (l === 'vi' ? 'Gợi ý Socratic' : 'Socratic Hint') + '</span></button>' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-rec-eli5" data-rec-topic="' + esc(topic.id) + '">' + icon('book') + '<span>' + (l === 'vi' ? 'Đọc chế độ ELI5' : 'Switch to ELI5') + '</span></button>' +
        (topic.labId ? '<a href="#/labs/' + esc(topic.labId) + '" class="btn btn-secondary btn-sm">' + icon('lab') + '<span>' + (l === 'vi' ? 'Mở Lab' : 'Open Lab') + '</span></a>' : '') +
      '</div>' +
    '</div>';
  }

  function renderQuestionBody(entry, ansState) {
    var l = lang(), q = entry.q, type = q.type || 'mcq';
    var letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    if (type === 'mcq') {
      var opts = getShuffledOpts(entry);
      return '<div class="option-list">' + opts.map(function (opt, idx) {
        var isPicked = ansState && ansState.userVal === opt.id;
        var isCorrect = String(opt.id) === String(q.answer);
        var cls = 'option-card';
        if (ansState && ansState.submitted) {
          if (isCorrect) cls += ' is-correct';
          else if (isPicked && !isCorrect) cls += ' is-wrong';
        } else if (isPicked) cls += ' is-selected';
        return '<button type="button" class="' + cls + '" data-pick-mcq="' + esc(opt.id) + '"' + (ansState && ansState.submitted ? ' disabled' : '') + '>' +
          '<span class="option-letter">' + letters[idx] + '</span>' +
          '<div style="min-width:0;flex:1"><div>' + math(opt.text) + '</div>' +
          (ansState && ansState.submitted && isPicked && !isCorrect && opt.wrong ? '<div class="option-wrong-note">' + math(opt.wrong) + '</div>' : '') +
          '</div></button>';
      }).join('') + '</div>';
    }

    if (type === 'truefalse') {
      var picked = ansState && ansState.userVal;
      var normAns = String(q.answer).toLowerCase() === 'true' || q.answer === true ? 'true' : 'false';
      return '<div class="grid-2">' + [['true', l === 'vi' ? 'Đúng (True)' : 'True', 'T'], ['false', l === 'vi' ? 'Sai (False)' : 'False', 'F']].map(function (pair) {
        var cls = 'option-card';
        if (ansState && ansState.submitted) {
          if (pair[0] === normAns) cls += ' is-correct';
          else if (picked === pair[0]) cls += ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-pick-tf="' + pair[0] + '"' + (ansState && ansState.submitted ? ' disabled' : '') + '><span class="option-letter">' + pair[2] + '</span><span>' + esc(pair[1]) + '</span></button>';
      }).join('') + '</div>';
    }

    if (type === 'multi') {
      var optsM = getShuffledOpts(entry);
      var sel = (ansState && Array.isArray(ansState.userVal)) ? ansState.userVal : [];
      var corrSet = {};
      (Array.isArray(q.answer) ? q.answer : String(q.answer).split(',')).forEach(function (x) { corrSet[String(x).trim()] = true; });
      return '<div class="option-list">' + optsM.map(function (opt) {
        var checked = sel.indexOf(opt.id) !== -1;
        var cls = 'option-card';
        if (ansState && ansState.submitted) {
          if (corrSet[String(opt.id)]) cls += ' is-correct';
          else if (checked) cls += ' is-wrong';
        }
        return '<label class="' + cls + '"><input type="checkbox" data-pick-multi="' + esc(opt.id) + '"' + (checked ? ' checked' : '') + (ansState && ansState.submitted ? ' disabled' : '') + ' style="accent-color:var(--primary);margin-top:3px" /><span>' + math(opt.text) + '</span></label>';
      }).join('') + (!ansState || !ansState.submitted ? '<button type="button" class="btn btn-primary" id="btn-submit-multi" style="align-self:flex-start">' + (l === 'vi' ? 'Chấm đáp án' : 'Check Answer') + '</button>' : '') + '</div>';
    }

    if (type === 'numeric') {
      var val = ansState && ansState.userVal !== undefined ? ansState.userVal : '';
      return '<form id="quiz-numeric-form" class="row-sm" autocomplete="off">' +
        '<input type="number" step="any" class="input" id="quiz-numeric-input" style="max-width:240px" placeholder="' + (l === 'vi' ? 'Nhập kết quả số…' : 'Enter numeric answer…') + '" value="' + esc(val) + '"' + (ansState && ansState.submitted ? ' disabled' : '') + ' />' +
        (!ansState || !ansState.submitted ? '<button type="submit" class="btn btn-primary">' + (l === 'vi' ? 'Kiểm tra' : 'Submit') + '</button>' : '') +
      '</form><div class="text-xs text-muted">' + (l === 'vi' ? 'Sai số cho phép: ±' : 'Tolerance: ±') + esc(q.tolerance !== undefined ? q.tolerance : 0.05) + '</div>';
    }

    if (type === 'constructed') {
      var essay = (ansState && ansState.userVal) || '';
      var rubric = q.rubric || [];
      var checkedArr = (ansState && ansState.rubricChecked) || [];
      var totalMarks = rubric.reduce(function (a, r) { return a + (Number(r.marks) || 1); }, 0);
      var earnedMarks = rubric.reduce(function (a, r, i) { return a + (checkedArr.indexOf(i) !== -1 ? (Number(r.marks) || 1) : 0); }, 0);
      return '<div class="stack">' +
        '<textarea class="textarea" id="quiz-essay-text" rows="5" placeholder="' + (l === 'vi' ? 'Trình bày theo chuẩn CFA Constructed Response (Determine / Justify / Calculate)…' : 'Write concise CFA bullets (Determine / Justify / Calculate)…') + '">' + esc(essay) + '</textarea>' +
        (!ansState || !ansState.submitted
          ? '<button type="button" class="btn btn-primary" id="btn-reveal-rubric" style="align-self:flex-start">' + (l === 'vi' ? 'Hiện đáp án mẫu & Rubric' : 'Reveal Model Answer & Rubric') + '</button>'
          : '<div class="stack-sm">' +
              '<div class="model-answer-box"><strong>' + (l === 'vi' ? 'Đáp án mẫu: ' : 'Model Answer: ') + '</strong><br>' + math(q.modelAnswer || q.why) + '</div>' +
              '<div class="row-between"><h4>' + (l === 'vi' ? 'Tự chấm điểm theo CFA Rubric' : 'Self-Grade with CFA Rubric') + '</h4><span class="badge badge-primary mono">' + earnedMarks + ' / ' + totalMarks + '</span></div>' +
              '<div class="rubric-list">' + rubric.map(function (r, idx) {
                var isChk = checkedArr.indexOf(idx) !== -1;
                return '<label class="rubric-item"><input type="checkbox" data-rubric-idx="' + idx + '"' + (isChk ? ' checked' : '') + ' style="accent-color:var(--primary);margin-top:3px" /><span style="flex:1">' + math(r.point) + '</span><strong class="mono text-primary">+' + (r.marks || 1) + '</strong></label>';
              }).join('') + '</div>' +
              '<button type="button" class="btn btn-success btn-sm" id="btn-save-rubric" style="align-self:flex-start">' + icon('check') + '<span>' + (l === 'vi' ? 'Lưu kết quả tự chấm' : 'Save Self-Grade') + '</span></button>' +
            '</div>') +
      '</div>';
    }
    return '';
  }

  function render(container, topicParam) {
    var state = getState();
    var targetTopic = topicParam || filterTopic;
    var targetLevel = filterLevel;
    if (topicParam) {
      var matched = getAllTopics().filter(function (tp) { return tp.id === topicParam; })[0];
      if (matched) targetLevel = matched.level;
    } else if (targetTopic === 'ALL') {
      targetLevel = state.prefs.level || 'L1';
    }
    filterTopic = targetTopic;
    filterLevel = targetLevel;

    var sig = filterLevel + '|' + filterTopic + '|' + filterDiff + '|' + (retryMissedOnly ? '1' : '0');
    if (sig !== lastPoolSig || !activePool.length) {
      var prevKey = activePool[currentIdx] ? activePool[currentIdx].key : null;
      buildPool();
      lastPoolSig = sig;
      if (prevKey) {
        for (var i = 0; i < activePool.length; i++) {
          if (activePool[i].key === prevKey) { currentIdx = i; break; }
        }
      }
    } else if (currentIdx >= activePool.length) {
      currentIdx = Math.max(0, activePool.length - 1);
    }
    paint(container);
  }

  function paint(container) {
    var l = lang(), state = getState();
    var allTopics = getAllTopics();
    var levelTopics = filterLevel === 'ALL' ? allTopics : allTopics.filter(function (tp) { return tp.level === filterLevel; });
    var missedCount = (state.misconceptions || []).filter(function (m) { return !m.resolved; }).length;

    var filtersHtml = '<div class="card card-body grid-4" style="align-items:end">' +
      '<label class="field"><span class="field-label">' + (l === 'vi' ? 'Cấp độ' : 'Level') + '</span><select class="select" id="qf-level"><option value="ALL"' + (filterLevel === 'ALL' ? ' selected' : '') + '>' + (l === 'vi' ? 'Tất cả' : 'All') + '</option>' + ['L1', 'L2', 'L3'].map(function (lv) { return '<option value="' + lv + '"' + (filterLevel === lv ? ' selected' : '') + '>' + lv + '</option>'; }).join('') + '</select></label>' +
      '<label class="field"><span class="field-label">' + (l === 'vi' ? 'Chuyên đề' : 'Topic') + '</span><select class="select" id="qf-topic"><option value="ALL">' + (l === 'vi' ? 'Tất cả chuyên đề' : 'All Topics') + '</option>' + levelTopics.map(function (tp) { return '<option value="' + esc(tp.id) + '"' + (filterTopic === tp.id ? ' selected' : '') + '>' + esc(tp.code + ' — ' + t(tp.title)) + '</option>'; }).join('') + '</select></label>' +
      '<label class="field"><span class="field-label">' + (l === 'vi' ? 'Độ khó' : 'Difficulty') + '</span><select class="select" id="qf-diff"><option value="ALL">' + (l === 'vi' ? 'Mọi mức độ' : 'All') + '</option>' + ['basic', 'standard', 'hard', 'exam'].map(function (d) { return '<option value="' + d + '"' + (filterDiff === d ? ' selected' : '') + '>' + d + '</option>'; }).join('') + '</select></label>' +
      '<button type="button" class="btn ' + (retryMissedOnly ? 'btn-danger' : 'btn-secondary') + '" id="qf-missed">' + icon('refresh') + '<span>' + (l === 'vi' ? 'Câu đã sai' : 'Missed') + ' (' + missedCount + ')</span></button>' +
    '</div>';

    var entry = activePool[currentIdx] || null;
    var bodyHtml = '';
    if (!entry) {
      bodyHtml = '<div class="empty-state"><h2>' + (l === 'vi' ? 'Không có câu hỏi khớp bộ lọc' : 'No matching questions') + '</h2><p class="text-sm text-muted">' + (retryMissedOnly ? (l === 'vi' ? 'Không còn câu sai cần ôn lại.' : 'No unresolved missed questions here.') : (l === 'vi' ? 'Thử mở rộng bộ lọc chuyên đề hoặc độ khó.' : 'Try broadening topic or difficulty filters.')) + '</p><button type="button" class="btn btn-primary" id="btn-reset-filters">' + (l === 'vi' ? 'Đặt lại bộ lọc' : 'Reset Filters') + '</button></div>';
    } else {
      var ansState = answeredMap[entry.key] || null;
      var q = entry.q;
      bodyHtml = renderRecoveryBanner(entry.topic, state) +
        '<article class="quiz-card">' +
          '<div class="row-between">' +
            '<div class="row-sm"><span class="badge badge-primary mono">' + esc(entry.topic.level + ' · ' + entry.topic.code) + '</span><span class="badge badge-neutral">' + esc((q.type || 'mcq').toUpperCase()) + '</span><span class="badge badge-accent">' + esc(q.errorCategory || 'conceptual') + '</span></div>' +
            '<span class="mono text-sm text-muted">' + (currentIdx + 1) + ' / ' + activePool.length + '</span>' +
          '</div>' +
          '<div class="progress-bar"><div class="progress-fill" style="width:' + Math.round(((currentIdx + 1) / activePool.length) * 100) + '%"></div></div>' +
          '<div class="quiz-prompt">' + math(q.prompt) + '</div>' +
          (q.hint && showHint ? '<div class="callout callout-intuition"><div class="callout-title">' + icon('sparkles') + '<span>' + (l === 'vi' ? 'Gợi ý Socratic' : 'Socratic Hint') + '</span></div><div>' + math(q.hint) + '</div></div>' : '') +
          renderQuestionBody(entry, ansState) +
          (ansState && ansState.submitted && q.type !== 'constructed'
            ? '<div class="feedback-box ' + (ansState.correct ? 'feedback-correct' : 'feedback-wrong') + '"><strong>' + (ansState.correct ? (l === 'vi' ? 'Chính xác!' : 'Correct!') : (l === 'vi' ? 'Chưa chính xác — Giải thích' : 'Incorrect — Rationale')) + '</strong><div style="margin-top:6px">' + math(q.why) + '</div></div>'
            : '') +
          '<div class="row-between" style="padding-top:8px;border-top:1px solid var(--border)">' +
            '<div class="row-sm">' +
              '<button type="button" class="btn btn-ghost btn-sm" id="btn-prev-q"' + (currentIdx === 0 ? ' disabled' : '') + '>' + icon('chevronLeft') + '<span>' + (l === 'vi' ? 'Trước' : 'Prev') + '</span></button>' +
              (q.hint ? '<button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-hint">' + icon('sparkles') + '<span>' + (l === 'vi' ? 'Gợi ý' : 'Hint') + '</span></button>' : '') +
              '<button type="button" class="btn btn-ghost btn-sm" id="btn-open-calc-q">' + icon('calculator') + '<span>BA II</span></button>' +
            '</div>' +
            '<button type="button" class="btn btn-primary btn-sm" id="btn-next-q"' + (currentIdx >= activePool.length - 1 ? ' disabled' : '') + '><span>' + (l === 'vi' ? 'Câu tiếp' : 'Next') + '</span>' + icon('chevronRight') + '</button>' +
          '</div>' +
        '</article>';
    }

    container.innerHTML =
      '<div class="stack-lg">' +
        '<header class="page-header"><div><h1 class="page-title">' + (l === 'vi' ? 'Luyện tập & Chẩn đoán lỗi sai' : 'Adaptive Quiz & Diagnostics') + '</h1><p class="page-subtitle">' + (l === 'vi' ? '5 dạng câu hỏi (MCQ, Multi, Numeric, Đúng/Sai, Rubric Essay) kèm vòng phục hồi khi sai 3 câu liên tiếp.' : '5 question formats including Level III rubric self-grading and 3-error diagnostic recovery.') + '</p></div></header>' +
        filtersHtml +
        bodyHtml +
      '</div>';

    bindEvents(container, entry);
  }

  function recordResult(entry, correct, userVal) {
    answeredMap[entry.key] = { submitted: true, correct: correct, userVal: userVal };
    window.CFAMastery.Core.State.recordAnswer({
      topicId: entry.topic.id,
      questionId: entry.q.id,
      correct: correct,
      errorCategory: entry.q.errorCategory || 'conceptual',
      note: correct ? '' : t(entry.q.prompt).slice(0, 120)
    });
    if (window.CFAMastery.Core.Bridge) window.CFAMastery.Core.Bridge.haptic(correct ? 'success' : 'error');
  }

  function bindEvents(container, entry) {
    var qfLevel = container.querySelector('#qf-level'), qfTopic = container.querySelector('#qf-topic'), qfDiff = container.querySelector('#qf-diff'), qfMissed = container.querySelector('#qf-missed');
    var syncPool = function () { buildPool(); lastPoolSig = filterLevel + '|' + filterTopic + '|' + filterDiff + '|' + (retryMissedOnly ? '1' : '0'); showHint = false; paint(container); };
    if (qfLevel) qfLevel.addEventListener('change', function () { filterLevel = qfLevel.value; filterTopic = 'ALL'; syncPool(); });
    if (qfTopic) qfTopic.addEventListener('change', function () { filterTopic = qfTopic.value; syncPool(); });
    if (qfDiff) qfDiff.addEventListener('change', function () { filterDiff = qfDiff.value; syncPool(); });
    if (qfMissed) qfMissed.addEventListener('click', function () { retryMissedOnly = !retryMissedOnly; syncPool(); });
    var resetBtn = container.querySelector('#btn-reset-filters');
    if (resetBtn) resetBtn.addEventListener('click', function () { filterTopic = 'ALL'; filterDiff = 'ALL'; retryMissedOnly = false; syncPool(); });
    if (!entry) return;

    container.querySelectorAll('[data-pick-mcq]').forEach(function (btn) {
      btn.addEventListener('click', function () { var p = btn.getAttribute('data-pick-mcq'); recordResult(entry, String(p) === String(entry.q.answer), p); paint(container); });
    });
    container.querySelectorAll('[data-pick-tf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = btn.getAttribute('data-pick-tf');
        var normAns = String(entry.q.answer).toLowerCase() === 'true' || entry.q.answer === true ? 'true' : 'false';
        recordResult(entry, p === normAns, p); paint(container);
      });
    });
    var submitMulti = container.querySelector('#btn-submit-multi');
    if (submitMulti) submitMulti.addEventListener('click', function () {
      var picked = [];
      container.querySelectorAll('[data-pick-multi]:checked').forEach(function (c) { picked.push(c.getAttribute('data-pick-multi')); });
      var ansArr = (Array.isArray(entry.q.answer) ? entry.q.answer : String(entry.q.answer).split(',')).map(function (x) { return String(x).trim(); }).sort();
      recordResult(entry, JSON.stringify(picked.slice().sort()) === JSON.stringify(ansArr), picked); paint(container);
    });
    var numForm = container.querySelector('#quiz-numeric-form');
    if (numForm) numForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = container.querySelector('#quiz-numeric-input').value;
      var num = Number(raw);
      var tol = entry.q.tolerance !== undefined ? Number(entry.q.tolerance) : 0.05;
      recordResult(entry, raw !== '' && isFinite(num) && Math.abs(num - Number(entry.q.answer)) <= tol, raw); paint(container);
    });
    var revealRubric = container.querySelector('#btn-reveal-rubric');
    if (revealRubric) revealRubric.addEventListener('click', function () {
      var essay = (container.querySelector('#quiz-essay-text') || {}).value || '';
      answeredMap[entry.key] = { submitted: true, correct: false, userVal: essay, rubricChecked: [] }; paint(container);
    });
    container.querySelectorAll('[data-rubric-idx]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var st = answeredMap[entry.key]; if (!st) return;
        var idx = Number(chk.getAttribute('data-rubric-idx'));
        var arr = (st.rubricChecked || []).slice(), pos = arr.indexOf(idx);
        if (chk.checked && pos === -1) arr.push(idx); else if (!chk.checked && pos !== -1) arr.splice(pos, 1);
        st.rubricChecked = arr; paint(container);
      });
    });
    var saveRubric = container.querySelector('#btn-save-rubric');
    if (saveRubric) saveRubric.addEventListener('click', function () {
      var st = answeredMap[entry.key] || { rubricChecked: [] };
      var rubric = entry.q.rubric || [];
      var total = rubric.reduce(function (a, r) { return a + (Number(r.marks) || 1); }, 0) || 1;
      var got = rubric.reduce(function (a, r, i) { return a + ((st.rubricChecked || []).indexOf(i) !== -1 ? (Number(r.marks) || 1) : 0); }, 0);
      var ok = (got / total) >= 0.7; st.correct = ok;
      window.CFAMastery.Core.State.recordAnswer({ topicId: entry.topic.id, questionId: entry.q.id, correct: ok, errorCategory: entry.q.errorCategory || 'conceptual', note: ok ? '' : 'Rubric ' + got + '/' + total });
      if (window.CFAMastery.App && window.CFAMastery.App.toast) window.CFAMastery.App.toast((lang() === 'vi' ? 'Đã lưu điểm Rubric: ' : 'Rubric saved: ') + got + '/' + total, ok ? 'success' : 'warning');
      paint(container);
    });
    var hintBtn = container.querySelector('#btn-toggle-hint'); if (hintBtn) hintBtn.addEventListener('click', function () { showHint = !showHint; paint(container); });
    var recHint = container.querySelector('#btn-rec-hint'); if (recHint) recHint.addEventListener('click', function () { showHint = true; paint(container); });
    var recEli5 = container.querySelector('#btn-rec-eli5'); if (recEli5) recEli5.addEventListener('click', function () { window.CFAMastery.Core.State.setPref('depth', 'eli5'); window.location.hash = '#/study/' + recEli5.getAttribute('data-rec-topic'); });
    var calcBtn = container.querySelector('#btn-open-calc-q'); if (calcBtn) calcBtn.addEventListener('click', function () { if (window.CFAMastery.Views.Labs && window.CFAMastery.Views.Labs.openCalculator) window.CFAMastery.Views.Labs.openCalculator(); });
    var prevBtn = container.querySelector('#btn-prev-q'); if (prevBtn) prevBtn.addEventListener('click', function () { if (currentIdx > 0) { currentIdx--; showHint = false; paint(container); } });
    var nextBtn = container.querySelector('#btn-next-q'); if (nextBtn) nextBtn.addEventListener('click', function () { if (currentIdx < activePool.length - 1) { currentIdx++; showHint = false; paint(container); } });
  }

  window.CFAMastery.Views.QuizEngine = { render: render };
})();
