window.CFAMastery = window.CFAMastery || { DATA: { levels: {}, glossary: [], exams: {} }, Core: {}, Views: {} };

(function (App) {
  'use strict';

  var STORAGE_KEY = 'cfa_mastery_state_v1';
  var DAY_MS = 86400000;
  var listeners = [];

  function defaultState() {
    return {
      prefs: {
        lang: 'vi',
        depth: 'standard',
        look: 'institutional',
        level: 'L1',
        dyslexia: false,
        reducedMotion: false
      },
      examPlan: {
        targetLevel: 'L1',
        examDate: null,
        dailyHours: 2
      },
      mastery: {},
      misconceptions: [],
      consecutiveErrors: {},
      progress: {
        xp: 0,
        streak: 0,
        lastStudyDate: null,
        badges: [],
        completedTopics: []
      },
      sm2: {},
      examHistory: [],
      bookmarks: []
    };
  }

  function todayISO() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function dayDiff(isoA, isoB) {
    if (!isoA || !isoB) return null;
    var a = new Date(isoA + 'T00:00:00');
    var b = new Date(isoB + 'T00:00:00');
    return Math.round((b - a) / DAY_MS);
  }

  function normalizeState(raw) {
    var base = defaultState();
    if (!raw || typeof raw !== 'object') return base;
    if (raw.prefs && typeof raw.prefs === 'object') {
      base.prefs = Object.assign(base.prefs, raw.prefs);
    }
    if (raw.examPlan && typeof raw.examPlan === 'object') {
      base.examPlan = Object.assign(base.examPlan, raw.examPlan);
    }
    if (raw.mastery && typeof raw.mastery === 'object') base.mastery = raw.mastery;
    if (Array.isArray(raw.misconceptions)) base.misconceptions = raw.misconceptions;
    if (raw.consecutiveErrors && typeof raw.consecutiveErrors === 'object') base.consecutiveErrors = raw.consecutiveErrors;
    if (raw.progress && typeof raw.progress === 'object') {
      base.progress = Object.assign(base.progress, raw.progress);
      if (!Array.isArray(base.progress.badges)) base.progress.badges = [];
      if (!Array.isArray(base.progress.completedTopics)) base.progress.completedTopics = [];
    }
    if (raw.sm2 && typeof raw.sm2 === 'object') base.sm2 = raw.sm2;
    if (Array.isArray(raw.examHistory)) base.examHistory = raw.examHistory;
    if (Array.isArray(raw.bookmarks)) base.bookmarks = raw.bookmarks;
    return base;
  }

  function load() {
    try {
      var str = localStorage.getItem(STORAGE_KEY);
      if (!str) return defaultState();
      return normalizeState(JSON.parse(str));
    } catch (e) {
      return defaultState();
    }
  }

  var state = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](state);
      } catch (e) {}
    }
  }

  function touchStudyActivity(xpGain) {
    var today = todayISO();
    var last = state.progress.lastStudyDate;
    if (!last) {
      state.progress.streak = 1;
    } else if (last !== today) {
      var diff = dayDiff(last, today);
      state.progress.streak = diff === 1 ? (state.progress.streak || 0) + 1 : 1;
    }
    state.progress.lastStudyDate = today;
    if (xpGain && xpGain > 0) {
      state.progress.xp = (state.progress.xp || 0) + xpGain;
    }
    evaluateBadges();
  }

  function addBadge(id) {
    if (state.progress.badges.indexOf(id) === -1) {
      state.progress.badges.push(id);
    }
  }

  function evaluateBadges() {
    if (state.progress.xp >= 50) addBadge('first-steps');
    if (state.progress.streak >= 3) addBadge('streak-3');
    if (state.progress.streak >= 7) addBadge('streak-7');
    if (state.progress.completedTopics.length >= 1) addBadge('first-mastery');
    if (state.progress.completedTopics.length >= 5) addBadge('charter-momentum');
    if (Object.keys(state.sm2).length >= 10) addBadge('sm2-scholar');
    if (state.examHistory.some(function (e) { return e && e.passed; })) addBadge('mps-cleared');
  }

  function ensureMastery(topicId) {
    if (!state.mastery[topicId]) {
      state.mastery[topicId] = {
        status: 'unseen',
        score: 0,
        attempts: 0,
        correctCount: 0,
        lastSeen: null,
        completedSections: [],
        masteryGatePassed: false
      };
    }
    if (!Array.isArray(state.mastery[topicId].completedSections)) {
      state.mastery[topicId].completedSections = [];
    }
    return state.mastery[topicId];
  }

  function get() {
    return state;
  }

  function setPref(k, v) {
    if (!k) return state;
    state.prefs[k] = v;
    save();
    notify();
    return state;
  }

  function updateExamPlan(obj) {
    if (!obj || typeof obj !== 'object') return state;
    state.examPlan = Object.assign({}, state.examPlan, obj);
    save();
    notify();
    return state;
  }

  function recordTopicProgress(topicId, patch) {
    if (!topicId) return state;
    var rec = ensureMastery(topicId);
    if (patch && typeof patch === 'object') {
      if (Array.isArray(patch.completedSections)) {
        var merged = rec.completedSections.slice();
        patch.completedSections.forEach(function (sid) {
          if (merged.indexOf(sid) === -1) merged.push(sid);
        });
        rec.completedSections = merged;
      }
      Object.keys(patch).forEach(function (key) {
        if (key !== 'completedSections') {
          rec[key] = patch[key];
        }
      });
    }
    rec.lastSeen = Date.now();
    if (rec.status === 'unseen') {
      rec.status = 'developing';
    }
    if (rec.masteryGatePassed) {
      rec.status = 'mastered';
    }
    if (rec.status === 'mastered' && state.progress.completedTopics.indexOf(topicId) === -1) {
      state.progress.completedTopics.push(topicId);
    }
    touchStudyActivity(10);
    save();
    notify();
    return rec;
  }

  function recordAnswer(payload) {
    if (!payload || !payload.topicId) return state;
    var topicId = payload.topicId;
    var questionId = payload.questionId || ('q-' + Date.now());
    var correct = !!payload.correct;
    var errorCategory = payload.errorCategory || 'conceptual';
    var note = payload.note || '';

    var rec = ensureMastery(topicId);
    rec.attempts = (rec.attempts || 0) + 1;
    if (typeof rec.correctCount !== 'number') {
      rec.correctCount = Math.round(((rec.score || 0) / 100) * Math.max(0, rec.attempts - 1));
    }
    if (correct) {
      rec.correctCount += 1;
    }
    rec.score = Math.round((rec.correctCount / rec.attempts) * 100);
    rec.lastSeen = Date.now();

    if (correct) {
      state.consecutiveErrors[topicId] = 0;
      for (var i = 0; i < state.misconceptions.length; i++) {
        var m = state.misconceptions[i];
        if (m.topicId === topicId && m.questionId === questionId && !m.resolved) {
          m.resolved = true;
        }
      }
    } else {
      state.consecutiveErrors[topicId] = (state.consecutiveErrors[topicId] || 0) + 1;
      var existing = null;
      for (var j = 0; j < state.misconceptions.length; j++) {
        if (state.misconceptions[j].topicId === topicId &&
            state.misconceptions[j].questionId === questionId &&
            !state.misconceptions[j].resolved) {
          existing = state.misconceptions[j];
          break;
        }
      }
      if (existing) {
        existing.category = errorCategory;
        existing.note = note || existing.note;
        existing.timestamp = Date.now();
      } else {
        state.misconceptions.unshift({
          id: 'mc-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
          topicId: topicId,
          questionId: questionId,
          category: errorCategory,
          note: note,
          timestamp: Date.now(),
          resolved: false
        });
      }
    }

    if ((state.consecutiveErrors[topicId] || 0) >= 3) {
      rec.status = 'needs_rematch';
    } else if (rec.masteryGatePassed || (rec.attempts >= 3 && rec.score >= 80)) {
      rec.status = 'mastered';
      rec.masteryGatePassed = true;
      if (state.progress.completedTopics.indexOf(topicId) === -1) {
        state.progress.completedTopics.push(topicId);
      }
    } else {
      rec.status = 'developing';
    }

    // Gamification XP stays strictly separate from mastery score
    touchStudyActivity(correct ? 15 : 5);
    save();
    notify();
    return {
      mastery: rec,
      consecutiveErrors: state.consecutiveErrors[topicId] || 0
    };
  }

  function computeSM2Next(current, quality) {
    var reps = current ? (current.reps || 0) : 0;
    var interval = current ? (current.interval || 0) : 0;
    var ease = current ? (current.ease || 2.5) : 2.5;
    var lapses = current ? (current.lapses || 0) : 0;
    var q = Number(quality);

    if (q === 1) {
      // Again
      reps = 0;
      interval = 0;
      lapses += 1;
      ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
    } else if (q === 2) {
      // Hard
      if (reps === 0) {
        interval = 1;
      } else {
        interval = Math.max(1, Math.round(interval * 1.2));
      }
      reps += 1;
      ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
    } else if (q === 3) {
      // Good
      if (reps === 0) interval = 1;
      else if (reps === 1) interval = 6;
      else interval = Math.max(1, Math.round(interval * ease));
      reps += 1;
    } else {
      // Easy (4)
      if (reps === 0) interval = 4;
      else if (reps === 1) interval = 8;
      else interval = Math.max(2, Math.round(interval * ease * 1.3));
      reps += 1;
      ease = Math.min(3.2, Number((ease + 0.15).toFixed(2)));
    }

    var now = Date.now();
    var due = q === 1 ? (now + 10 * 60 * 1000) : (now + interval * DAY_MS);
    return {
      reps: reps,
      interval: interval,
      ease: ease,
      due: due,
      lapses: lapses
    };
  }

  function formatIntervalLabel(intervalDays, quality) {
    if (quality === 1 || intervalDays === 0) return '10m';
    if (intervalDays < 30) return intervalDays + 'd';
    if (intervalDays < 365) return Math.round(intervalDays / 30) + 'mo';
    return (intervalDays / 365).toFixed(1) + 'y';
  }

  function previewCardIntervals(cardId) {
    var cur = state.sm2[cardId] || null;
    var out = {};
    [1, 2, 3, 4].forEach(function (q) {
      var next = computeSM2Next(cur, q);
      out[q] = formatIntervalLabel(next.interval, q);
    });
    return out;
  }

  function reviewCard(cardId, quality) {
    if (!cardId) return null;
    var q = Math.min(4, Math.max(1, Number(quality) || 3));
    var next = computeSM2Next(state.sm2[cardId], q);
    state.sm2[cardId] = next;
    touchStudyActivity(5);
    save();
    notify();
    return next;
  }

  function getDueCards(levelFilter) {
    var levelsObj = (App.DATA && App.DATA.levels) ? App.DATA.levels : {};
    var keys = Object.keys(levelsObj);
    var filter = levelFilter && levelFilter !== 'ALL' ? String(levelFilter).toUpperCase() : null;
    var now = Date.now();
    var due = [];

    for (var i = 0; i < keys.length; i++) {
      var lvlKey = keys[i];
      if (filter && lvlKey.toUpperCase() !== filter) continue;
      var lvl = levelsObj[lvlKey];
      var topics = (lvl && Array.isArray(lvl.topics)) ? lvl.topics : [];
      for (var t = 0; t < topics.length; t++) {
        var topic = topics[t];
        var cards = Array.isArray(topic.flashcards) ? topic.flashcards : [];
        for (var c = 0; c < cards.length; c++) {
          var card = cards[c];
          if (!card || !card.id) continue;
          var sm = state.sm2[card.id] || null;
          if (!sm || sm.due <= now) {
            due.push({
              id: card.id,
              front: card.front,
              back: card.back,
              tag: card.tag || topic.code,
              topicId: topic.id,
              topicTitle: topic.title,
              topicCode: topic.code,
              level: topic.level || lvlKey,
              sm2: sm
            });
          }
        }
      }
    }

    return due;
  }

  function recordExamResult(res) {
    if (!res || typeof res !== 'object') return state;
    var entry = {
      id: res.id || ('exam-' + Date.now()),
      level: res.level || state.prefs.level || 'L1',
      date: res.date || new Date().toISOString(),
      scorePct: Math.round(Number(res.scorePct) || 0),
      passed: !!res.passed,
      durationSec: Math.max(0, Math.round(Number(res.durationSec) || 0)),
      topicBreakdown: res.topicBreakdown || {}
    };
    state.examHistory.unshift(entry);
    touchStudyActivity(entry.passed ? 100 : 40);
    save();
    notify();
    return entry;
  }

  function toggleBookmark(topicId) {
    if (!topicId) return false;
    var idx = state.bookmarks.indexOf(topicId);
    var active;
    if (idx === -1) {
      state.bookmarks.push(topicId);
      active = true;
    } else {
      state.bookmarks.splice(idx, 1);
      active = false;
    }
    save();
    notify();
    return active;
  }

  function resolveMisconception(id) {
    for (var i = 0; i < state.misconceptions.length; i++) {
      if (state.misconceptions[i].id === id) {
        state.misconceptions[i].resolved = true;
        save();
        notify();
        return true;
      }
    }
    return false;
  }

  function exportJSON() {
    return JSON.stringify({
      schema: 'cfa_mastery_state_v1',
      exportedAt: new Date().toISOString(),
      state: state
    }, null, 2);
  }

  function importJSON(str) {
    try {
      var parsed = typeof str === 'string' ? JSON.parse(str) : str;
      var payload = (parsed && parsed.state && typeof parsed.state === 'object') ? parsed.state : parsed;
      if (!payload || typeof payload !== 'object' || (!payload.prefs && !payload.mastery && !payload.progress)) {
        return { ok: false, error: 'Invalid CFA Mastery backup format.' };
      }
      state = normalizeState(payload);
      save();
      notify();
      return { ok: true };
    } catch (e) {
      return { ok: false, error: e && e.message ? e.message : 'JSON parse error.' };
    }
  }

  function resetAll() {
    state = defaultState();
    save();
    notify();
    return state;
  }

  function subscribe(fn) {
    if (typeof fn !== 'function') return function () {};
    listeners.push(fn);
    return function unsubscribe() {
      var idx = listeners.indexOf(fn);
      if (idx !== -1) listeners.splice(idx, 1);
    };
  }

  App.Core.State = {
    get: get,
    setPref: setPref,
    updateExamPlan: updateExamPlan,
    recordTopicProgress: recordTopicProgress,
    recordAnswer: recordAnswer,
    reviewCard: reviewCard,
    previewCardIntervals: previewCardIntervals,
    getDueCards: getDueCards,
    recordExamResult: recordExamResult,
    toggleBookmark: toggleBookmark,
    resolveMisconception: resolveMisconception,
    exportJSON: exportJSON,
    importJSON: importJSON,
    resetAll: resetAll,
    subscribe: subscribe
  };
})(window.CFAMastery);
