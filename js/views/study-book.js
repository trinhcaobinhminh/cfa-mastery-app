window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function () {
  'use strict';

  var currentTopicId = null;
  var activeExampleDiff = 'basic';
  var revealedStepsByEx = {};
  var speaking = false;

  function getState() { return window.CFAMastery.Core.State.get(); }
  function lang() { return (getState().prefs && getState().prefs.lang) || 'vi'; }
  function depth() { return (getState().prefs && getState().prefs.depth) || 'standard'; }
  function t(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    var l = lang();
    return val[l] !== undefined ? val[l] : (val.vi !== undefined ? val.vi : (val.en !== undefined ? val.en : ''));
  }
  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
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

  function getLevelTopics(lvl) {
    var data = window.CFAMastery.DATA && window.CFAMastery.DATA.levels && window.CFAMastery.DATA.levels[lvl];
    if (!data || !Array.isArray(data.topics)) return [];
    return data.topics.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  }
  function findTopic(id) {
    var levels = ['L1', 'L2', 'L3'];
    for (var i = 0; i < levels.length; i++) {
      var arr = getLevelTopics(levels[i]);
      for (var j = 0; j < arr.length; j++) if (arr[j].id === id) return arr[j];
    }
    return null;
  }
  function stopSpeech() {
    speaking = false;
    if (typeof window.speechSynthesis !== 'undefined') { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }
  function calloutMeta(type) {
    var l = lang();
    var map = {
      trap: { cls: 'callout-trap', icon: 'alert', label: l === 'vi' ? 'Bẫy phòng thi (Exam Trap)' : 'Exam Trap' },
      trick: { cls: 'callout-trick', icon: 'sparkles', label: l === 'vi' ? 'Mẹo nhớ nhanh' : 'Memory Trick' },
      pattern: { cls: 'callout-pattern', icon: 'layers', label: l === 'vi' ? 'Mẫu đề lặp lại' : 'Recurring Pattern' },
      exam: { cls: 'callout-exam', icon: 'target', label: l === 'vi' ? 'Trọng tâm thi CBT' : 'CBT Exam Focus' }
    };
    return map[type] || map.exam;
  }
  function buildSpeechText(topic) {
    var d = depth();
    var parts = [t(topic.title), t(topic.summary)];
    (topic.sections || []).forEach(function (sec) {
      parts.push(t(sec.title));
      parts.push(t(sec.intuition));
      parts.push(t(sec[d] || sec.standard));
    });
    return parts.join('. ').replace(/\$+/g, '').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}]/g, '');
  }

  function renderExampleCard(topic, diff) {
    var l = lang();
    var list = topic.examples || [];
    var ex = list.filter(function (x) { return (x.difficulty || 'standard') === diff; })[0] || list[0];
    if (!ex) return '';
    var key = topic.id + '::' + diff;
    var steps = ex.steps || [];
    if (revealedStepsByEx[key] === undefined) revealedStepsByEx[key] = 1;
    var shown = Math.min(steps.length, revealedStepsByEx[key]);

    var stepsHtml = steps.slice(0, shown).map(function (st, idx) {
      return '<div class="example-step">' +
        '<div class="text-sm"><strong class="mono text-primary">' + (idx + 1) + '.</strong> ' + math(st.text) + '</div>' +
        (st.why ? '<details class="example-step-why"><summary style="cursor:pointer;font-weight:600">' + (l === 'vi' ? 'Tại sao?' : 'Why?') + '</summary><div>' + math(st.why) + '</div></details>' : '') +
      '</div>';
    }).join('');

    var doneAll = shown >= steps.length;
    return '<article class="example-card">' +
      '<div class="example-header"><span class="badge badge-accent">' + esc(diff.toUpperCase()) + '</span><strong>' + esc(t(ex.title)) + '</strong></div>' +
      '<div class="example-body">' +
        '<div class="prose">' + math(ex.problem) + '</div>' +
        '<div class="example-steps">' + stepsHtml + '</div>' +
        (doneAll ? '<div class="example-answer">' + (l === 'vi' ? 'Đáp án: ' : 'Answer: ') + math(ex.answer) + '</div>' : '') +
        '<div class="row-sm">' +
          (!doneAll ? '<button type="button" class="btn btn-primary btn-sm" data-ex-action="next">' + (l === 'vi' ? 'Bước tiếp theo' : 'Next Step') + ' (' + shown + '/' + steps.length + ')</button>' : '') +
          (!doneAll ? '<button type="button" class="btn btn-secondary btn-sm" data-ex-action="all">' + (l === 'vi' ? 'Hiện toàn bộ' : 'Show All') + '</button>' : '') +
          (shown > 1 ? '<button type="button" class="btn btn-ghost btn-sm" data-ex-action="reset">' + icon('refresh') + '<span>' + (l === 'vi' ? 'Thu gọn' : 'Reset') + '</span></button>' : '') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function render(container, topicId) {
    stopSpeech();
    var state = getState();
    var l = lang();
    var d = depth();

    var topic = topicId ? findTopic(topicId) : null;
    if (!topic && currentTopicId) {
      var prev = findTopic(currentTopicId);
      if (prev && prev.level === state.prefs.level) topic = prev;
    }
    if (!topic) {
      var levelList = getLevelTopics(state.prefs.level || 'L1');
      topic = levelList[0] || getLevelTopics('L1')[0] || null;
    }
    if (!topic) {
      container.innerHTML = '<div class="empty-state"><h2>' + (l === 'vi' ? 'Chưa có nội dung học' : 'No study chapters loaded') + '</h2></div>';
      return;
    }
    if (topic.level && state.prefs.level !== topic.level && topicId) {
      window.CFAMastery.Core.State.setPref('level', topic.level);
      return;
    }
    currentTopicId = topic.id;

    var levelTopics = getLevelTopics(topic.level);
    var tIdx = -1;
    for (var i = 0; i < levelTopics.length; i++) if (levelTopics[i].id === topic.id) { tIdx = i; break; }
    var prevTopic = tIdx > 0 ? levelTopics[tIdx - 1] : null;
    var nextTopic = tIdx >= 0 && tIdx < levelTopics.length - 1 ? levelTopics[tIdx + 1] : null;

    var rec = (state.mastery && state.mastery[topic.id]) || { status: 'unseen', completedSections: [] };
    var completedSet = {};
    (rec.completedSections || []).forEach(function (sid) { completedSet[sid] = true; });
    var isBookmarked = Array.isArray(state.bookmarks) && state.bookmarks.indexOf(topic.id) !== -1;

    var tocHtml = levelTopics.map(function (tp) {
      var mRec = (state.mastery && state.mastery[tp.id]) || { status: 'unseen' };
      var badge = mRec.status === 'mastered' ? '✓' : (mRec.status === 'needs_rematch' ? '!' : '');
      return '<a href="#/study/' + esc(tp.id) + '" class="toc-item' + (tp.id === topic.id ? ' is-active' : '') + '" style="text-decoration:none">' +
        '<span><strong class="mono">' + esc(tp.code) + '</strong> ' + esc(t(tp.title)) + '</span>' +
        (badge ? '<span class="mono font-semibold">' + badge + '</span>' : '') +
      '</a>';
    }).join('');

    var losHtml = (topic.los || []).length
      ? '<div class="section-card stack-sm"><h3>' + (l === 'vi' ? 'Mục tiêu chuẩn đầu ra (LOS)' : 'Learning Outcome Statements (LOS)') + '</h3><ul class="los-list">' +
        topic.los.map(function (lo) { return '<li>' + math(lo) + '</li>'; }).join('') + '</ul></div>'
      : '';

    var sectionsHtml = (topic.sections || []).map(function (sec, idx) {
      var isDone = Boolean(completedSet[sec.id]);
      var bodyText = sec[d] || sec.standard || sec.eli5 || '';
      var kp = Array.isArray(sec.keyPoints) ? sec.keyPoints : [];
      var dLbl = d === 'eli5' ? (l === 'vi' ? 'Chế độ ELI5' : 'ELI5 Mode') : (d === 'expert' ? (l === 'vi' ? 'Chuyên sâu CFA' : 'Expert Depth') : (l === 'vi' ? 'Chuẩn thi CFA' : 'Standard Depth'));
      return '<section class="section-card stack" id="sec-' + esc(sec.id) + '">' +
        '<div class="row-between">' +
          '<h2><span class="mono text-primary">0' + (idx + 1) + '</span> ' + esc(t(sec.title)) + '</h2>' +
          '<button type="button" class="btn btn-sm ' + (isDone ? 'btn-success' : 'btn-secondary') + '" data-toggle-section="' + esc(sec.id) + '">' +
            icon('check') + '<span>' + (isDone ? (l === 'vi' ? 'Đã đọc' : 'Done') : (l === 'vi' ? 'Đánh dấu đã đọc' : 'Mark read')) + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="prose stack-sm">' +
          (sec.intuition ? '<div class="callout callout-intuition"><div class="callout-title">' + icon('sparkles') + '<span>' + (l === 'vi' ? 'Trực giác cốt lõi' : 'Core Intuition') + '</span></div><div>' + math(sec.intuition) + '</div></div>' : '') +
          '<div><span class="badge badge-primary">' + esc(dLbl) + '</span></div>' +
          '<div>' + math(bodyText).replace(/\n\n+/g, '</p><p>').replace(/\n/g, '<br>') + '</div>' +
          (kp.length ? '<div class="key-points"><h4>' + (l === 'vi' ? 'Điểm ghi nhớ then chốt' : 'Key Takeaways') + '</h4><ul>' + kp.map(function (p) { return '<li>' + math(p) + '</li>'; }).join('') + '</ul></div>' : '') +
        '</div>' +
      '</section>';
    }).join('');

    var formulasHtml = (topic.formulas || []).length
      ? '<section class="stack" id="study-formulas">' +
          '<div class="row-between"><h2 class="section-heading" style="margin:0">' + (l === 'vi' ? 'Hệ thống công thức trọng tâm' : 'Core Formula Sheet') + '</h2>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-open-calc="1">' + icon('calculator') + '<span>BA II Plus</span></button></div>' +
          '<div class="grid-2">' +
          topic.formulas.map(function (f, idx) {
            var spoken = t(f.say) || (window.CFAMastery.Core.Math && window.CFAMastery.Core.Math.toSpoken ? window.CFAMastery.Core.Math.toSpoken(f.tex || '') : '');
            return '<article class="formula-card">' +
              '<div class="formula-header"><span class="formula-name">' + esc(t(f.name)) + '</span>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-toggle-spoken="f-' + idx + '" aria-expanded="false">' + icon('volume') + '<span>' + (l === 'vi' ? 'Đọc' : 'Spoken') + '</span></button></div>' +
              '<div class="formula-tex">' + mathTex(f.tex) + '</div>' +
              '<div class="formula-spoken" id="spoken-f-' + idx + '" style="display:none">' + esc(spoken) + '</div>' +
              (f.variables ? '<div class="formula-vars">' + math(f.variables) + '</div>' : '') +
              (f.ba2plus ? '<div class="formula-ba2"><strong>BA II+</strong> ' + esc(t(f.ba2plus)) + '</div>' : '') +
            '</article>';
          }).join('') +
          '</div></section>'
      : '';

    var examples = topic.examples || [];
    var exampleDiffs = [];
    examples.forEach(function (ex) { var df = ex.difficulty || 'standard'; if (exampleDiffs.indexOf(df) === -1) exampleDiffs.push(df); });
    if (exampleDiffs.length && exampleDiffs.indexOf(activeExampleDiff) === -1) activeExampleDiff = exampleDiffs[0];

    var examplesHtml = examples.length
      ? '<section class="stack" id="study-examples">' +
          '<div class="row-between"><h2 class="section-heading" style="margin:0">' + (l === 'vi' ? 'Ví dụ giải từng bước' : 'Graded Worked Examples') + '</h2>' +
          '<div class="segmented">' + exampleDiffs.map(function (df) {
            var lbl = df === 'basic' ? (l === 'vi' ? 'Cơ bản' : 'Basic') : (df === 'exam' ? (l === 'vi' ? 'Đề thi' : 'Exam') : (l === 'vi' ? 'Chuẩn' : 'Standard'));
            return '<button type="button" class="segmented-btn' + (df === activeExampleDiff ? ' is-active' : '') + '" data-ex-diff="' + esc(df) + '">' + esc(lbl) + '</button>';
          }).join('') + '</div></div>' +
          '<div id="example-stage">' + renderExampleCard(topic, activeExampleDiff) + '</div>' +
        '</section>'
      : '';

    var calloutsHtml = (topic.callouts || []).length
      ? '<section class="stack" id="study-callouts"><h2 class="section-heading" style="margin:0">' + (l === 'vi' ? 'Bẫy đề thi & Mẹo giải nhanh' : 'Traps, Tricks & Exam Patterns') + '</h2>' +
          '<div class="grid-2">' + topic.callouts.map(function (c) {
            var cm = calloutMeta(c.type);
            return '<article class="callout ' + cm.cls + '">' +
              '<div class="callout-title">' + icon(cm.icon) + '<span>' + esc(cm.label) + '</span></div>' +
              '<h3 style="font-size:1rem;margin-bottom:6px">' + esc(t(c.title)) + '</h3>' +
              '<div class="text-sm">' + math(c.body) + '</div>' +
            '</article>';
          }).join('') + '</div></section>'
      : '';

    var vig = topic.vignette;
    var vignetteHtml = vig
      ? '<section class="section-card stack" id="study-vignette">' +
          '<div class="row-between"><h2>' + esc(t(vig.title) || 'Case Vignette') + '</h2><span class="badge badge-accent">' + esc(topic.level) + ' Case</span></div>' +
          '<div class="prose">' + math(vig.context) + '</div>' +
          (vig.exhibits || []).map(function (ex) {
            var hdrs = (ex.headers || []).map(function (h) { return '<th>' + esc(t(h)) + '</th>'; }).join('');
            var rows = (ex.rows || []).map(function (r) {
              return '<tr>' + r.map(function (cell, ci) {
                var val = t(cell);
                var isNum = ci > 0 && /^[+-]?[\d.,%$€¥()–-]+$/.test(String(val).trim());
                return '<td' + (isNum ? ' class="num"' : '') + '>' + esc(val) + '</td>';
              }).join('') + '</tr>';
            }).join('');
            return '<div class="exhibit-card"><div class="exhibit-title">' + esc(t(ex.title)) + '</div><div class="table-wrap"><table class="exhibit-table"><thead><tr>' + hdrs + '</tr></thead><tbody>' + rows + '</tbody></table></div></div>';
          }).join('') +
        '</section>'
      : '';

    var flowStages = [
      { id: 'sec-' + ((topic.sections && topic.sections[0] && topic.sections[0].id) || ''), label: l === 'vi' ? '1. Trực giác' : '1. Intuition' },
      { id: 'sec-' + ((topic.sections && topic.sections[0] && topic.sections[0].id) || ''), label: l === 'vi' ? '2. Khái niệm' : '2. Concept' },
      { id: 'study-formulas', label: l === 'vi' ? '3. Công thức' : '3. Formulas' },
      { id: 'study-examples', label: l === 'vi' ? '4. Ví dụ' : '4. Examples' },
      { id: 'study-callouts', label: l === 'vi' ? '5. Bẫy thi' : '5. Traps' },
      { id: 'study-gate', label: l === 'vi' ? '6. Gate Check' : '6. Gate Check' }
    ];

    container.innerHTML =
      '<div class="chapter-layout">' +
        '<aside class="chapter-toc stack-sm" aria-label="Chapters">' +
          '<div class="row-between text-xs text-muted" style="padding:4px 8px"><strong class="mono">' + esc(topic.level.replace('L', 'Level ')) + '</strong><span>' + levelTopics.length + ' ' + (l === 'vi' ? 'chương' : 'ch.') + '</span></div>' +
          tocHtml +
        '</aside>' +
        '<div class="stack-lg">' +
          '<header class="section-card stack">' +
            '<div class="row-sm">' +
              '<span class="badge badge-primary mono">' + esc(topic.level + ' · ' + topic.code) + '</span>' +
              '<span class="badge badge-neutral">' + esc(topic.weight || '') + '</span>' +
              '<span class="badge badge-neutral">' + esc(topic.studyMinutes || 60) + ' ' + (l === 'vi' ? 'phút' : 'min') + '</span>' +
            '</div>' +
            '<h1>' + esc(t(topic.title)) + '</h1>' +
            '<p class="text-secondary" style="margin:0">' + math(topic.summary) + '</p>' +
            '<div class="row-between">' +
              '<div class="segmented" role="group" aria-label="Explanation depth">' +
                ['eli5', 'standard', 'expert'].map(function (lv) {
                  var lbl = lv === 'eli5' ? 'ELI5' : (lv === 'standard' ? (l === 'vi' ? 'Chuẩn' : 'Standard') : (l === 'vi' ? 'Chuyên sâu' : 'Expert'));
                  return '<button type="button" class="segmented-btn' + (d === lv ? ' is-active' : '') + '" data-set-depth="' + lv + '">' + lbl + '</button>';
                }).join('') +
              '</div>' +
              '<div class="row-sm">' +
                '<button type="button" class="btn btn-secondary btn-sm" id="btn-read-aloud">' + icon('volume') + '<span>' + (l === 'vi' ? 'Nghe đọc' : 'Read Aloud') + '</span></button>' +
                '<button type="button" class="btn btn-secondary btn-sm" id="btn-bookmark-topic" aria-pressed="' + isBookmarked + '" style="' + (isBookmarked ? 'color:var(--accent);border-color:var(--accent)' : '') + '">' + icon('bookmark') + '<span>' + (isBookmarked ? (l === 'vi' ? 'Đã lưu' : 'Saved') : (l === 'vi' ? 'Lưu' : 'Save')) + '</span></button>' +
                (topic.labId ? '<a href="#/labs/' + esc(topic.labId) + '" class="btn btn-primary btn-sm">' + icon('lab') + '<span>' + (l === 'vi' ? 'Mở Lab' : 'Open Lab') + '</span></a>' : '') +
              '</div>' +
            '</div>' +
            '<div class="row-sm">' + flowStages.map(function (st) {
              return '<button type="button" class="pill" data-scroll-to="' + esc(st.id) + '">' + esc(st.label) + '</button>';
            }).join('') + '</div>' +
          '</header>' +
          losHtml + sectionsHtml + formulasHtml + examplesHtml + calloutsHtml + vignetteHtml +
          '<section class="card card-body row-between" id="study-gate">' +
            '<div class="stack-sm" style="gap:4px"><h2>' + (l === 'vi' ? 'Kiểm tra đạt chuẩn (Mastery Gate)' : 'Mastery Gate Check') + '</h2><p class="text-sm text-muted" style="margin:0">' + (l === 'vi' ? 'Kiểm chứng năng lực chuyên đề ' + topic.code + ' với bộ câu hỏi chẩn đoán lỗi sai.' : 'Verify ' + topic.code + ' mastery with multi-type diagnostic questions.') + '</p></div>' +
            '<div class="row-sm"><a href="#/quiz/' + esc(topic.id) + '" class="btn btn-primary">' + icon('quiz') + '<span>' + (l === 'vi' ? 'Bắt đầu kiểm tra' : 'Start Gate Quiz') + '</span></a><a href="#/cards" class="btn btn-secondary">' + icon('cards') + '<span>Flashcards</span></a></div>' +
          '</section>' +
          '<nav class="row-between" aria-label="Chapter navigation">' +
            (prevTopic ? '<a href="#/study/' + esc(prevTopic.id) + '" class="btn btn-secondary">' + icon('chevronLeft') + '<span>' + esc(prevTopic.code + ' · ' + t(prevTopic.title)) + '</span></a>' : '<span></span>') +
            (nextTopic ? '<a href="#/study/' + esc(nextTopic.id) + '" class="btn btn-secondary"><span>' + esc(nextTopic.code + ' · ' + t(nextTopic.title)) + '</span>' + icon('chevronRight') + '</a>' : '<span></span>') +
          '</nav>' +
        '</div>' +
      '</div>';

    bindEvents(container, topic);
  }

  function bindExampleControls(container, topic) {
    var stage = container.querySelector('#example-stage');
    if (!stage) return;
    stage.querySelectorAll('[data-ex-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var action = btn.getAttribute('data-ex-action');
        var key = topic.id + '::' + activeExampleDiff;
        var ex = (topic.examples || []).filter(function (x) { return (x.difficulty || 'standard') === activeExampleDiff; })[0] || (topic.examples || [])[0];
        var max = (ex && ex.steps && ex.steps.length) || 0;
        if (action === 'next') revealedStepsByEx[key] = Math.min(max, (revealedStepsByEx[key] || 1) + 1);
        else if (action === 'all') revealedStepsByEx[key] = max;
        else if (action === 'reset') revealedStepsByEx[key] = 1;
        stage.innerHTML = renderExampleCard(topic, activeExampleDiff);
        bindExampleControls(container, topic);
      });
    });
  }

  function bindEvents(container, topic) {
    var l = lang();
    container.querySelectorAll('[data-set-depth]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.CFAMastery.Core.State.setPref('depth', btn.getAttribute('data-set-depth')); });
    });
    container.querySelectorAll('[data-scroll-to]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var el = container.querySelector('#' + btn.getAttribute('data-scroll-to'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    container.querySelectorAll('[data-toggle-section]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sid = btn.getAttribute('data-toggle-section');
        var rec = (getState().mastery && getState().mastery[topic.id]) || { completedSections: [] };
        var arr = (rec.completedSections || []).slice();
        var idx = arr.indexOf(sid);
        if (idx === -1) arr.push(sid); else arr.splice(idx, 1);
        window.CFAMastery.Core.State.recordTopicProgress(topic.id, { completedSections: arr, lastSeen: Date.now() });
        if (window.CFAMastery.Core.Bridge) window.CFAMastery.Core.Bridge.haptic('light');
      });
    });
    container.querySelectorAll('[data-toggle-spoken]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var el = container.querySelector('#spoken-' + btn.getAttribute('data-toggle-spoken'));
        if (el) {
          var hide = el.style.display !== 'none';
          el.style.display = hide ? 'none' : 'block';
          btn.setAttribute('aria-expanded', hide ? 'false' : 'true');
        }
      });
    });
    container.querySelectorAll('[data-open-calc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.CFAMastery.Views.Labs && window.CFAMastery.Views.Labs.openCalculator) window.CFAMastery.Views.Labs.openCalculator();
      });
    });
    container.querySelectorAll('[data-ex-diff]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeExampleDiff = btn.getAttribute('data-ex-diff');
        container.querySelectorAll('[data-ex-diff]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        var stage = container.querySelector('#example-stage');
        if (stage) { stage.innerHTML = renderExampleCard(topic, activeExampleDiff); bindExampleControls(container, topic); }
      });
    });
    bindExampleControls(container, topic);
    var bmBtn = container.querySelector('#btn-bookmark-topic');
    if (bmBtn) bmBtn.addEventListener('click', function () { window.CFAMastery.Core.State.toggleBookmark(topic.id); });

    var readBtn = container.querySelector('#btn-read-aloud');
    if (readBtn) readBtn.addEventListener('click', function () {
      if (typeof window.speechSynthesis === 'undefined') {
        if (window.CFAMastery.App && window.CFAMastery.App.toast) window.CFAMastery.App.toast(l === 'vi' ? 'Trình duyệt không hỗ trợ đọc văn bản.' : 'Speech synthesis unavailable.', 'warning');
        return;
      }
      if (speaking) {
        stopSpeech();
        readBtn.innerHTML = icon('volume') + '<span>' + (l === 'vi' ? 'Nghe đọc' : 'Read Aloud') + '</span>';
        return;
      }
      var utt = new SpeechSynthesisUtterance(buildSpeechText(topic));
      utt.lang = l === 'vi' ? 'vi-VN' : 'en-US';
      utt.rate = 0.98;
      utt.onend = function () { speaking = false; readBtn.innerHTML = icon('volume') + '<span>' + (l === 'vi' ? 'Nghe đọc' : 'Read Aloud') + '</span>'; };
      utt.onerror = function () { speaking = false; };
      speaking = true;
      readBtn.innerHTML = icon('x') + '<span>' + (l === 'vi' ? 'Dừng đọc' : 'Stop') + '</span>';
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utt);
    });
  }

  window.CFAMastery.Views.StudyBook = { render: render, destroy: stopSpeech };
})();
