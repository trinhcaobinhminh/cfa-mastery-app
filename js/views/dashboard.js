window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function () {
  'use strict';

  var BADGE_META = {
    first_step: { vi: 'Khởi hành', en: 'First Step' },
    streak_3: { vi: 'Chuỗi 3 ngày', en: '3-Day Streak' },
    streak_7: { vi: 'Chuỗi 7 ngày', en: '7-Day Streak' },
    streak_30: { vi: 'Chuỗi 30 ngày', en: '30-Day Streak' },
    master_1: { vi: 'Làm chủ 1 chuyên đề', en: 'First Topic Mastered' },
    master_5: { vi: 'Làm chủ 5 chuyên đề', en: '5 Topics Mastered' },
    mock_pass: { vi: 'Vượt chuẩn Mock Exam', en: 'Mock Exam Passed' },
    cards_25: { vi: '25 thẻ ghi nhớ', en: '25 Cards Reviewed' }
  };

  function getState() { return window.CFAMastery.Core.State.get(); }
  function lang() { return (getState().prefs && getState().prefs.lang) || 'vi'; }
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
  function icon(name, cls) { return window.CFAMastery.Core.Icons ? window.CFAMastery.Core.Icons.get(name, cls || '') : ''; }

  function getLevelsData() { return (window.CFAMastery.DATA && window.CFAMastery.DATA.levels) || {}; }
  function getLevelTopics(lvl) {
    var data = getLevelsData()[lvl];
    if (!data || !Array.isArray(data.topics)) return [];
    return data.topics.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  }
  function getAllTopics() {
    var out = [];
    ['L1', 'L2', 'L3'].forEach(function (lvl) {
      getLevelTopics(lvl).forEach(function (tp) { out.push(tp); });
    });
    return out;
  }
  function findTopic(id) {
    var all = getAllTopics();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  function topicMasteryRecord(state, topicId) {
    return (state.mastery && state.mastery[topicId]) || { status: 'unseen', score: 0, attempts: 0, lastSeen: null, completedSections: [], masteryGatePassed: false };
  }
  function statusScore(status) {
    if (status === 'mastered') return 1;
    if (status === 'developing') return 0.45;
    if (status === 'needs_rematch') return 0.2;
    return 0;
  }
  function computeLevelMastery(state, lvl) {
    var topics = getLevelTopics(lvl);
    if (!topics.length) return { pct: 0, mastered: 0, developing: 0, rematch: 0, total: 0 };
    var sum = 0, mastered = 0, developing = 0, rematch = 0;
    topics.forEach(function (tp) {
      var st = topicMasteryRecord(state, tp.id).status;
      sum += statusScore(st);
      if (st === 'mastered') mastered++;
      else if (st === 'developing') developing++;
      else if (st === 'needs_rematch') rematch++;
    });
    return { pct: Math.round((sum / topics.length) * 100), mastered: mastered, developing: developing, rematch: rematch, total: topics.length };
  }
  function statusLabel(st) {
    var l = lang();
    var map = {
      mastered: { vi: 'Thành thạo', en: 'Mastered' },
      developing: { vi: 'Đang phát triển', en: 'Developing' },
      needs_rematch: { vi: 'Cần ôn lại', en: 'Needs Rematch' },
      unseen: { vi: 'Chưa học', en: 'Unseen' }
    };
    return (map[st] && map[st][l]) || st;
  }
  function statusColorVar(st) {
    if (st === 'mastered') return 'var(--success)';
    if (st === 'developing') return 'var(--primary)';
    if (st === 'needs_rematch') return 'var(--danger)';
    return 'var(--border-strong)';
  }

  function buildPrereqGraphSVG(topics, state) {
    if (!topics.length) return '<p class="text-muted text-sm">' + esc(lang() === 'vi' ? 'Chưa có dữ liệu chuyên đề.' : 'No topic data available.') + '</p>';
    var idSet = {};
    topics.forEach(function (tp) { idSet[tp.id] = tp; });
    var depthMap = {};
    function calcDepth(tp, seen) {
      if (depthMap[tp.id] !== undefined) return depthMap[tp.id];
      if (seen[tp.id]) return 0;
      seen[tp.id] = true;
      var prereqs = (tp.prerequisites || []).filter(function (pid) { return Boolean(idSet[pid]); });
      if (!prereqs.length) { depthMap[tp.id] = 0; return 0; }
      var maxD = 0;
      prereqs.forEach(function (pid) { var d = calcDepth(idSet[pid], seen) + 1; if (d > maxD) maxD = d; });
      depthMap[tp.id] = maxD;
      return maxD;
    }
    topics.forEach(function (tp) { calcDepth(tp, {}); });
    var layers = {}, maxLayer = 0;
    topics.forEach(function (tp) {
      var d = depthMap[tp.id] || 0;
      if (d > maxLayer) maxLayer = d;
      layers[d] = layers[d] || [];
      layers[d].push(tp);
    });
    var numCols = maxLayer + 1, nodeW = 152, nodeH = 56, colGap = 56, rowGap = 18, padX = 20, padY = 20;
    var maxRows = 1;
    Object.keys(layers).forEach(function (k) { if (layers[k].length > maxRows) maxRows = layers[k].length; });
    var svgW = Math.max(640, padX * 2 + numCols * nodeW + (numCols - 1) * colGap);
    var usableW = svgW - padX * 2 - nodeW;
    var colStep = numCols > 1 ? usableW / (numCols - 1) : 0;
    var svgH = padY * 2 + maxRows * nodeH + (maxRows - 1) * rowGap;
    var pos = {};
    for (var c = 0; c <= maxLayer; c++) {
      var arr = layers[c] || [];
      var colH = arr.length * nodeH + Math.max(0, arr.length - 1) * rowGap;
      var startY = padY + (svgH - padY * 2 - colH) / 2;
      arr.forEach(function (tp, idx) {
        pos[tp.id] = { x: numCols === 1 ? (svgW - nodeW) / 2 : padX + c * colStep, y: startY + idx * (nodeH + rowGap) };
      });
    }
    var edges = '';
    topics.forEach(function (tp) {
      var to = pos[tp.id]; if (!to) return;
      (tp.prerequisites || []).forEach(function (pid) {
        var from = pos[pid]; if (!from) return;
        var x1 = from.x + nodeW, y1 = from.y + nodeH / 2, x2 = to.x, y2 = to.y + nodeH / 2, cx = (x1 + x2) / 2;
        edges += '<path d="M ' + x1 + ' ' + y1 + ' C ' + cx + ' ' + y1 + ', ' + cx + ' ' + y2 + ', ' + x2 + ' ' + y2 + '" fill="none" stroke="var(--border-strong)" stroke-width="1.6" marker-end="url(#prereq-arrow)" />';
      });
    });
    var nodes = topics.map(function (tp) {
      var p = pos[tp.id];
      var rec = topicMasteryRecord(state, tp.id);
      var st = rec.status || 'unseen';
      var errs = (state.consecutiveErrors && state.consecutiveErrors[tp.id]) || 0;
      var stroke = statusColorVar(st);
      var shortTitle = t(tp.title);
      if (shortTitle.length > 21) shortTitle = shortTitle.slice(0, 20) + '…';
      return '<g role="link" tabindex="0" style="cursor:pointer" data-nav="#/study/' + esc(tp.id) + '" aria-label="' + esc(tp.code + ' ' + t(tp.title) + ' — ' + statusLabel(st)) + '">' +
        '<rect x="' + p.x + '" y="' + p.y + '" width="' + nodeW + '" height="' + nodeH + '" rx="8" fill="var(--surface)" stroke="' + stroke + '" stroke-width="' + (st === 'unseen' ? '1.25' : '2.2') + '" />' +
        '<rect x="' + p.x + '" y="' + p.y + '" width="5" height="' + nodeH + '" rx="2" fill="' + stroke + '" />' +
        '<text x="' + (p.x + 14) + '" y="' + (p.y + 21) + '" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="' + (st === 'unseen' ? 'var(--ink-muted)' : stroke) + '">' + esc(tp.code) + ' · ' + esc(tp.weight || '') + '</text>' +
        '<text x="' + (p.x + 14) + '" y="' + (p.y + 40) + '" font-family="var(--font-sans)" font-size="11.5" fill="var(--ink)">' + esc(shortTitle) + '</text>' +
        (errs >= 3 ? '<circle cx="' + (p.x + nodeW - 11) + '" cy="' + (p.y + 11) + '" r="5" fill="var(--danger)" />' : '') +
        '</g>';
    }).join('');

    return '<div class="prereq-graph-wrap">' +
      '<svg class="prereq-svg" viewBox="0 0 ' + svgW + ' ' + svgH + '" role="img" aria-label="' + esc(lang() === 'vi' ? 'Sơ đồ tiên quyết chuyên đề' : 'Topic prerequisite graph') + '">' +
      '<defs><marker id="prereq-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">' +
      '<polygon points="0 0, 8 3, 0 6" fill="var(--border-strong)" /></marker></defs>' +
      edges + nodes + '</svg></div>';
  }

  function computeStudyPlanMetrics(plan) {
    var targetLvl = (plan && plan.targetLevel) || 'L1';
    var dailyHours = Math.max(0.5, Number(plan && plan.dailyHours) || 2);
    var topics = getLevelTopics(targetLvl);
    var totalMinutes = topics.reduce(function (acc, tp) { return acc + (Number(tp.studyMinutes) || 60); }, 0);
    var coreHours = totalMinutes / 60;
    var recommendedHours = Math.max(coreHours, Math.round(coreHours * 2.5 * 10) / 10);
    var perTopicHours = topics.length ? Math.round((recommendedHours / topics.length) * 10) / 10 : 0;
    var daysLeft = null, reqHoursPerDay = null, paceStatus = 'unset';
    if (plan && plan.examDate) {
      var targetDate = new Date(plan.examDate + 'T23:59:59');
      daysLeft = Math.ceil((targetDate.getTime() - Date.now()) / 86400000);
      if (daysLeft > 0) {
        reqHoursPerDay = Math.round((recommendedHours / daysLeft) * 100) / 100;
        if (dailyHours >= reqHoursPerDay * 1.1) paceStatus = 'ahead';
        else if (dailyHours >= reqHoursPerDay * 0.9) paceStatus = 'ontrack';
        else paceStatus = 'tight';
      } else paceStatus = 'past';
    }
    var weeksToFinish = Math.max(1, Math.ceil(recommendedHours / (dailyHours * 7)));
    return { targetLvl: targetLvl, dailyHours: dailyHours, coreHours: Math.round(coreHours * 10) / 10, recommendedHours: recommendedHours, perTopicHours: perTopicHours, daysLeft: daysLeft, reqHoursPerDay: reqHoursPerDay, paceStatus: paceStatus, weeksToFinish: weeksToFinish, weeklyHours: Math.round(dailyHours * 7 * 10) / 10 };
  }

  function renderPlanSummary(plan) {
    var l = lang();
    var m = computeStudyPlanMetrics(plan);
    var paceMap = {
      ahead: { cls: 'badge-success', vi: 'Dư thời gian — Có thể tăng luyện đề', en: 'Ahead of pace — Add mock drills' },
      ontrack: { cls: 'badge-primary', vi: 'Đúng tiến độ', en: 'On Track' },
      tight: { cls: 'badge-danger', vi: 'Áp lực cao — Nên tăng giờ học/ngày', en: 'Tight schedule — Increase daily hours' },
      past: { cls: 'badge-danger', vi: 'Ngày thi đã qua — Hãy cập nhật lại', en: 'Exam date passed — Update date' },
      unset: { cls: 'badge-neutral', vi: 'Chọn ngày thi để tính nhịp độ', en: 'Pick an exam date for pacing' }
    };
    var pm = paceMap[m.paceStatus];
    var topics = getLevelTopics(m.targetLvl);
    var rows = '';
    if (topics.length) {
      var perWeek = Math.max(1, Math.ceil(topics.length / Math.min(8, Math.max(2, m.weeksToFinish))));
      var idx = 0, w = 1;
      while (idx < topics.length && w <= 4) {
        var slice = topics.slice(idx, idx + perWeek);
        var label = slice.map(function (x) { return x.code; }).join(', ') + (w === 4 && idx + perWeek < topics.length ? '…' : '');
        rows += '<tr><td>' + (l === 'vi' ? 'Tuần ' + w : 'Week ' + w) + '</td><td>' + esc(label) + '</td><td class="num">' + m.weeklyHours + 'h</td></tr>';
        idx += perWeek; w++;
      }
    }
    return '<div class="stack-sm">' +
      '<div class="kpi-strip">' +
        '<div class="kpi-tile"><div class="stat-label">' + (l === 'vi' ? 'Ngày còn lại' : 'Days Left') + '</div><div class="mono font-semibold" style="font-size:1.25rem">' + (m.daysLeft !== null && m.daysLeft > 0 ? m.daysLeft : '—') + '</div></div>' +
        '<div class="kpi-tile"><div class="stat-label">' + (l === 'vi' ? 'Tổng giờ đề xuất' : 'Est. Hours') + '</div><div class="mono font-semibold" style="font-size:1.25rem">' + m.recommendedHours + 'h</div></div>' +
        '<div class="kpi-tile"><div class="stat-label">' + (l === 'vi' ? 'Giờ/chuyên đề' : 'Hrs/Topic') + '</div><div class="mono font-semibold" style="font-size:1.25rem">' + m.perTopicHours + 'h</div></div>' +
        '<div class="kpi-tile"><div class="stat-label">' + (l === 'vi' ? 'Cần/ngày' : 'Req./Day') + '</div><div class="mono font-semibold" style="font-size:1.25rem">' + (m.reqHoursPerDay !== null ? m.reqHoursPerDay + 'h' : '—') + '</div></div>' +
      '</div>' +
      '<div class="row-sm"><span class="badge ' + pm.cls + '">' + esc(t(pm)) + '</span>' +
      '<span class="text-xs text-muted">' + (l === 'vi' ? 'Đọc cốt lõi ' + m.coreHours + 'h · Hoàn thành ~' + m.weeksToFinish + ' tuần' : 'Core reading ' + m.coreHours + 'h · Finishes ~' + m.weeksToFinish + ' wks') + '</span></div>' +
      (rows ? '<div class="table-wrap"><table class="exhibit-table"><thead><tr><th>' + (l === 'vi' ? 'Mốc' : 'Phase') + '</th><th>' + (l === 'vi' ? 'Chuyên đề' : 'Topics') + '</th><th class="num">' + (l === 'vi' ? 'Giờ/tuần' : 'Hrs/Wk') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : '') +
    '</div>';
  }

  function render(container) {
    var state = getState();
    var l = lang();
    var activeLvl = (state.prefs && state.prefs.level) || 'L1';
    var levelsData = getLevelsData();
    var activeLevelObj = levelsData[activeLvl] || { subtitle: { vi: '', en: '' }, examFormat: { vi: '', en: '' } };
    var topics = getLevelTopics(activeLvl);
    var progress = state.progress || { xp: 0, streak: 0, badges: [] };
    var dueCount = 0;
    if (window.CFAMastery.Core.State.getDueCards) {
      try { dueCount = window.CFAMastery.Core.State.getDueCards(activeLvl).length; } catch (e) {}
    }

    var levelStats = ['L1', 'L2', 'L3'].map(function (lv) {
      return { id: lv, data: computeLevelMastery(state, lv), obj: levelsData[lv] };
    });

    var roadmapCards = levelStats.map(function (item) {
      var isAct = item.id === activeLvl;
      var lvlName = item.obj ? t(item.obj.name) : 'Level ' + item.id.slice(1);
      return '<button type="button" class="card card-body stack-sm" data-select-level="' + item.id + '" aria-pressed="' + isAct + '" style="text-align:left;cursor:pointer;' + (isAct ? 'border-color:var(--primary);border-width:2px' : '') + '">' +
        '<div class="row-between"><span class="badge ' + (isAct ? 'badge-primary' : 'badge-neutral') + ' mono">' + esc(item.id.replace('L', 'Level ')) + '</span>' +
        '<strong class="mono text-primary">' + item.data.pct + '%</strong></div>' +
        '<div class="font-semibold">' + esc(lvlName) + '</div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' + item.data.pct + '%"></div></div>' +
        '<div class="row-between text-xs text-muted"><span>' + item.data.mastered + '/' + item.data.total + ' ' + (l === 'vi' ? 'thành thạo' : 'mastered') + '</span>' +
        (item.data.rematch > 0 ? '<span class="text-danger">' + item.data.rematch + ' ' + (l === 'vi' ? 'cần ôn' : 'rematch') + '</span>' : '') + '</div>' +
      '</button>';
    }).join('');

    var overallMastered = levelStats.reduce(function (a, b) { return a + b.data.mastered; }, 0);
    var overallTopics = Math.max(1, levelStats.reduce(function (a, b) { return a + b.data.total; }, 0));
    var overallPct = Math.round((overallMastered / overallTopics) * 100);
    var badges = Array.isArray(progress.badges) ? progress.badges : [];

    var heatmapCells = topics.map(function (tp) {
      var rec = topicMasteryRecord(state, tp.id);
      var errs = (state.consecutiveErrors && state.consecutiveErrors[tp.id]) || 0;
      return '<a href="#/study/' + esc(tp.id) + '" class="heatmap-cell status-' + esc(rec.status) + '" style="text-decoration:none">' +
        '<div class="row-between"><span class="mono font-semibold" style="color:var(--ink)">' + esc(tp.code) + '</span>' +
        (errs >= 3 ? '<span class="badge badge-danger">' + icon('alert') + ' ' + errs + '</span>' : '<span class="text-xs text-muted">' + esc(tp.weight || '') + '</span>') + '</div>' +
        '<span class="text-xs text-muted">' + esc(statusLabel(rec.status)) + '</span>' +
      '</a>';
    }).join('');

    var unresolvedMisc = (state.misconceptions || []).filter(function (m) { return !m.resolved; }).slice(-8).reverse();
    var miscHtml = unresolvedMisc.length
      ? '<div class="stack-sm">' + unresolvedMisc.map(function (item) {
          var tp = findTopic(item.topicId);
          return '<div class="card-flat row-between" style="padding:10px 12px">' +
            '<div style="min-width:0;flex:1"><div class="row-sm"><span class="badge badge-danger">' + esc(item.category || 'conceptual') + '</span><strong class="text-sm mono">' + esc(tp ? tp.code : item.topicId) + '</strong></div>' +
            '<p class="text-xs text-muted" style="margin:4px 0 0">' + esc(item.note || (l === 'vi' ? 'Xem lại trong bài luyện tập.' : 'Review in quiz drill.')) + '</p></div>' +
            '<a href="#/quiz/' + esc(item.topicId) + '" class="btn btn-sm btn-secondary">' + (l === 'vi' ? 'Ôn lại' : 'Retry') + '</a>' +
          '</div>';
        }).join('') + '</div>'
      : '<div class="row-sm text-sm text-muted">' + icon('check') + '<span>' + (l === 'vi' ? 'Chưa có lỗ hổng kiến thức chưa giải quyết.' : 'No unresolved misconceptions recorded.') + '</span></div>';

    var plan = state.examPlan || { targetLevel: activeLvl, examDate: '', dailyHours: 2 };

    var topicCards = topics.map(function (tp) {
      var rec = topicMasteryRecord(state, tp.id);
      var isBookmarked = Array.isArray(state.bookmarks) && state.bookmarks.indexOf(tp.id) !== -1;
      var totalSec = (tp.sections && tp.sections.length) || 1;
      var doneSec = (rec.completedSections && rec.completedSections.length) || 0;
      var secPct = Math.min(100, Math.round((doneSec / totalSec) * 100));
      var errs = (state.consecutiveErrors && state.consecutiveErrors[tp.id]) || 0;
      var stBadge = rec.status === 'mastered' ? 'badge-success' : (rec.status === 'developing' ? 'badge-primary' : (rec.status === 'needs_rematch' ? 'badge-danger' : 'badge-neutral'));
      return '<article class="card flex" style="display:flex;flex-direction:column">' +
        '<div class="card-body stack-sm" style="flex:1">' +
          '<div class="row-between">' +
            '<div class="row-sm"><span class="badge badge-primary mono">' + esc(tp.code) + '</span><span class="badge badge-neutral">' + esc(tp.weight || '') + '</span><span class="badge ' + stBadge + '">' + esc(statusLabel(rec.status)) + '</span></div>' +
            '<button type="button" class="btn btn-ghost btn-icon" data-bookmark="' + esc(tp.id) + '" aria-label="Bookmark" aria-pressed="' + isBookmarked + '" style="' + (isBookmarked ? 'color:var(--accent)' : '') + '">' + icon('bookmark') + '</button>' +
          '</div>' +
          '<h3 style="font-size:1.08rem"><a href="#/study/' + esc(tp.id) + '" style="color:var(--ink)">' + esc(t(tp.title)) + '</a></h3>' +
          '<p class="text-sm text-muted" style="margin:0">' + esc(t(tp.summary)) + '</p>' +
          (errs >= 3 ? '<div class="badge badge-danger" style="align-self:flex-start">' + icon('alert') + '<span>' + (l === 'vi' ? errs + ' lỗi liên tiếp' : errs + ' consecutive errors') + '</span></div>' : '') +
          '<div class="row-between text-xs text-muted" style="margin-top:auto"><span>' + esc(tp.studyMinutes || 60) + ' ' + (l === 'vi' ? 'phút' : 'min') + ' · ' + doneSec + '/' + totalSec + ' ' + (l === 'vi' ? 'mục' : 'sec') + '</span>' + (rec.attempts > 0 ? '<span class="mono font-semibold">' + Math.round(rec.score || 0) + '%</span>' : '') + '</div>' +
          '<div class="progress-bar"><div class="progress-fill' + (rec.status === 'mastered' ? ' is-success' : '') + '" style="width:' + Math.max(secPct, rec.status === 'mastered' ? 100 : 0) + '%"></div></div>' +
        '</div>' +
        '<div class="card-footer row-sm">' +
          '<a href="#/study/' + esc(tp.id) + '" class="btn btn-primary btn-sm">' + icon('book') + '<span>' + (l === 'vi' ? 'Đọc bài' : 'Study') + '</span></a>' +
          '<a href="#/quiz/' + esc(tp.id) + '" class="btn btn-secondary btn-sm">' + icon('quiz') + '<span>Quiz</span></a>' +
          (tp.labId ? '<a href="#/labs/' + esc(tp.labId) + '" class="btn btn-ghost btn-sm">' + icon('lab') + '<span>Lab</span></a>' : '') +
        '</div>' +
      '</article>';
    }).join('');

    container.innerHTML =
      '<div class="stack-lg">' +
        '<header class="page-header">' +
          '<div><h1 class="page-title">' + esc(l === 'vi' ? 'Lộ trình CFA Charterholder' : 'CFA Charterholder Roadmap') + '</h1>' +
          '<p class="page-subtitle">' + esc(t(activeLevelObj.subtitle) || (l === 'vi' ? 'Hệ thống học sâu từ trực giác đến thực chiến CBT cho cả 3 cấp độ.' : 'Deep mastery workflow from intuition to CBT execution across Levels I, II & III.')) + '</p></div>' +
          '<div class="row-sm">' +
            '<a href="#/cards" class="btn btn-secondary">' + icon('cards') + '<span>' + (l === 'vi' ? 'Thẻ đến hạn' : 'Due Cards') + ' <strong class="mono">(' + dueCount + ')</strong></span></a>' +
            '<a href="#/exam" class="btn btn-primary">' + icon('exam') + '<span>' + (l === 'vi' ? 'Thi thử CBT' : 'Mock Exam') + '</span></a>' +
          '</div>' +
        '</header>' +

        '<section class="grid-3" aria-label="Select CFA Level">' + roadmapCards + '</section>' +

        '<section class="grid-2">' +
          '<div class="stat-card">' +
            '<div class="row-sm text-primary">' + icon('target') + '<span class="stat-label">' + (l === 'vi' ? 'Năng lực làm chủ (Mastery — chỉ tăng qua đánh giá chuẩn)' : 'Demonstrated Mastery (verified assessments only)') + '</span></div>' +
            '<div class="row-between"><span class="stat-value">' + overallPct + '%</span><span class="text-sm text-muted">' + overallMastered + '/' + overallTopics + ' ' + (l === 'vi' ? 'chuyên đề thành thạo' : 'topics mastered') + '</span></div>' +
            '<div class="progress-bar"><div class="progress-fill is-success" style="width:' + overallPct + '%"></div></div>' +
          '</div>' +
          '<div class="stat-card">' +
            '<div class="row-sm text-accent">' + icon('flame') + '<span class="stat-label">' + (l === 'vi' ? 'Nỗ lực & Động lực (tách biệt với điểm Mastery)' : 'Study Effort (kept strictly separate from Mastery)') + '</span></div>' +
            '<div class="grid-3">' +
              '<div><div class="stat-label">XP</div><div class="stat-value">' + (progress.xp || 0) + '</div></div>' +
              '<div><div class="stat-label">' + (l === 'vi' ? 'Chuỗi ngày' : 'Streak') + '</div><div class="stat-value">' + (progress.streak || 0) + 'd</div></div>' +
              '<div><div class="stat-label">' + (l === 'vi' ? 'Huy hiệu' : 'Badges') + '</div><div class="stat-value">' + badges.length + '</div></div>' +
            '</div>' +
            (badges.length ? '<div class="row-sm">' + badges.map(function (b) { return '<span class="badge badge-accent">' + icon('award') + ' ' + esc(BADGE_META[b] ? t(BADGE_META[b]) : b) + '</span>'; }).join('') + '</div>' : '') +
          '</div>' +
        '</section>' +

        '<section class="card">' +
          '<div class="card-header">' +
            '<div><h2>' + esc(activeLvl.replace('L', 'Level ') + ' — ' + (l === 'vi' ? 'Sơ đồ tiên quyết chuyên đề' : 'Topic Prerequisite Graph')) + '</h2>' +
            '<div class="text-xs text-muted">' + (l === 'vi' ? 'Nhấn vào từng nút để mở chương học tương ứng.' : 'Click any node to jump directly to its chapter.') + '</div></div>' +
            '<div class="row-sm"><span class="badge badge-success">' + (l === 'vi' ? 'Thành thạo' : 'Mastered') + '</span><span class="badge badge-primary">' + (l === 'vi' ? 'Đang học' : 'Developing') + '</span><span class="badge badge-danger">' + (l === 'vi' ? 'Cần ôn' : 'Rematch') + '</span><span class="badge badge-neutral">' + (l === 'vi' ? 'Chưa học' : 'Unseen') + '</span></div>' +
          '</div>' +
          '<div class="card-body">' + buildPrereqGraphSVG(topics, state) + '</div>' +
        '</section>' +

        '<section class="grid-2">' +
          '<div class="card"><div class="card-header"><h2>' + (l === 'vi' ? 'Bản đồ điểm yếu & Lỗ hổng' : 'Weak-Spot Heatmap & Misconceptions') + '</h2></div>' +
            '<div class="card-body stack">' +
              '<div class="heatmap-grid">' + heatmapCells + '</div>' +
              '<hr class="divider" />' +
              '<h3>' + (l === 'vi' ? 'Sai lầm chưa khắc phục' : 'Unresolved Misconceptions') + ' (' + unresolvedMisc.length + ')</h3>' +
              miscHtml +
            '</div>' +
          '</div>' +
          '<div class="card"><div class="card-header"><h2>' + (l === 'vi' ? 'Kế hoạch học tập tự điều chỉnh (SRL)' : 'SRL Study Planner') + '</h2></div>' +
            '<div class="card-body stack">' +
              '<form id="srl-plan-form" class="grid-3" autocomplete="off">' +
                '<label class="field"><span class="field-label">' + (l === 'vi' ? 'Mục tiêu' : 'Target') + '</span><select class="select" name="targetLevel" id="plan-target-level">' +
                  ['L1', 'L2', 'L3'].map(function (lv) { return '<option value="' + lv + '"' + (plan.targetLevel === lv ? ' selected' : '') + '>' + lv.replace('L', 'Level ') + '</option>'; }).join('') +
                '</select></label>' +
                '<label class="field"><span class="field-label">' + (l === 'vi' ? 'Ngày thi' : 'Exam Date') + '</span><input class="input" type="date" name="examDate" id="plan-exam-date" value="' + esc(plan.examDate || '') + '" /></label>' +
                '<label class="field"><span class="field-label">' + (l === 'vi' ? 'Giờ/ngày' : 'Hrs/Day') + '</span><input class="input" type="number" name="dailyHours" id="plan-daily-hours" min="0.5" max="10" step="0.5" value="' + esc(plan.dailyHours || 2) + '" /></label>' +
              '</form>' +
              '<div id="srl-plan-summary">' + renderPlanSummary(plan) + '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="stack">' +
          '<div class="row-between"><h2 class="section-heading" style="margin:0">' + esc(activeLvl.replace('L', 'Level ') + ' — ' + (l === 'vi' ? 'Danh mục chuyên đề' : 'Topic Directory')) + ' (' + topics.length + ')</h2><span class="text-xs text-muted">' + esc(t(activeLevelObj.examFormat)) + '</span></div>' +
          '<div class="grid-3">' + topicCards + '</div>' +
        '</section>' +
      '</div>';

    container.querySelectorAll('[data-select-level]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.CFAMastery.Core.State.setPref('level', btn.getAttribute('data-select-level'));
        if (window.CFAMastery.Core.Bridge) window.CFAMastery.Core.Bridge.haptic('light');
      });
    });
    container.querySelectorAll('[data-nav]').forEach(function (node) {
      var go = function () { var d = node.getAttribute('data-nav'); if (d) window.location.hash = d; };
      node.addEventListener('click', go);
      node.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    container.querySelectorAll('[data-bookmark]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.CFAMastery.Core.State.toggleBookmark(btn.getAttribute('data-bookmark'));
        if (window.CFAMastery.Core.Bridge) window.CFAMastery.Core.Bridge.haptic('selection');
      });
    });
    var planForm = container.querySelector('#srl-plan-form');
    if (planForm) {
      var syncPlan = function () {
        var nextPlan = {
          targetLevel: planForm.querySelector('#plan-target-level').value,
          examDate: planForm.querySelector('#plan-exam-date').value || null,
          dailyHours: Math.max(0.5, Number(planForm.querySelector('#plan-daily-hours').value) || 2)
        };
        window.CFAMastery.Core.State.updateExamPlan(nextPlan);
        var summaryEl = container.querySelector('#srl-plan-summary');
        if (summaryEl) summaryEl.innerHTML = renderPlanSummary(nextPlan);
      };
      planForm.querySelectorAll('select, input').forEach(function (el) { el.addEventListener('change', syncPlan); });
    }
  }

  window.CFAMastery.Views.Dashboard = { render: render };
})();
