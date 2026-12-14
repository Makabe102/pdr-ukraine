/**
 * ПДР України 2026 — Локальне збереження прогресу + Алгоритм SM-2 + Метрика готовності МВС
 */
(function () {
  const STORAGE_KEY = 'pdr_ua_2026_v1';
  const DAILY_GOAL = 25;

  function todayKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      theme: 'light',
      activeTab: 'exam',
      studyDays: [],
      dailyActivity: {},
      dailyFocusSec: {},
      masteredQuestions: [],
      mistakeQuestions: [],
      examHistory: [], // [{ date, score, total, errors, passed, durationSec, strictStopped }]
      controllerPassed: [],
      signQuizBest: 0,
      srs: {}, // { [cardId]: { reps, interval, ease, due } }
      weeksDone: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed || {});
    } catch {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota / private mode errors cleanly
    }
  }

  function touchStudyDay(state) {
    const today = todayKey();
    if (!Array.isArray(state.studyDays)) state.studyDays = [];
    if (!state.studyDays.includes(today)) {
      state.studyDays.push(today);
      state.studyDays.sort();
    }
  }

  function recordDailyAnswer(state) {
    const today = todayKey();
    if (!state.dailyActivity || typeof state.dailyActivity !== 'object') {
      state.dailyActivity = {};
    }
    state.dailyActivity[today] = (state.dailyActivity[today] || 0) + 1;
    touchStudyDay(state);
  }

  function getTodayAnswerCount(state) {
    const today = todayKey();
    return (state.dailyActivity && state.dailyActivity[today]) || 0;
  }

  function recordFocusSecond(state, seconds = 1) {
    const today = todayKey();
    if (!state.dailyFocusSec || typeof state.dailyFocusSec !== 'object') {
      state.dailyFocusSec = {};
    }
    state.dailyFocusSec[today] = (state.dailyFocusSec[today] || 0) + seconds;
    return state.dailyFocusSec[today];
  }

  function getTodayFocusSeconds(state) {
    const today = todayKey();
    return (state.dailyFocusSec && state.dailyFocusSec[today]) || 0;
  }

  /**
   * Адаптивна вибірка для «Розумного тренування»:
   * 1) Усі відкриті помилки -> 2) Неопановані пастки МВС -> 3) Найслабші теми -> 4) Решта питань.
   */
  function getSmartDrillQuestions(state, allQuestions, limit = 15) {
    const mistakes = new Set(state.mistakeQuestions || []);
    const mastered = new Set(state.masteredQuestions || []);

    // Calculate mastery rate per topic so weakest topics bubble to top
    const topicTotals = {};
    const topicDone = {};
    allQuestions.forEach((q) => {
      topicTotals[q.topicId] = (topicTotals[q.topicId] || 0) + 1;
      if (mastered.has(q.id)) topicDone[q.topicId] = (topicDone[q.topicId] || 0) + 1;
    });

    const scored = allQuestions.map((q) => {
      const rate = topicTotals[q.topicId] ? (topicDone[q.topicId] || 0) / topicTotals[q.topicId] : 0;
      let priority = 0;
      if (mistakes.has(q.id)) priority = 400;
      else if (!mastered.has(q.id) && q.trap) priority = 300 + (1 - rate) * 50;
      else if (!mastered.has(q.id)) priority = 200 + (1 - rate) * 50;
      else priority = (q.trap ? 80 : 30) + (1 - rate) * 20;
      return { q, score: priority + Math.random() * 15 };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((item) => item.q);
  }

  function calculateStreak(studyDays) {
    if (!Array.isArray(studyDays) || !studyDays.length) return 0;
    const set = new Set(studyDays);
    const cur = new Date();
    if (!set.has(todayKey(cur))) {
      cur.setDate(cur.getDate() - 1);
      if (!set.has(todayKey(cur))) return 0;
    }
    let streak = 0;
    while (set.has(todayKey(cur))) {
      streak += 1;
      cur.setDate(cur.getDate() - 1);
    }
    return streak;
  }

  /* ==================== REAL SM-2 SPACED REPETITION ==================== */

  function getCardRecord(state, cardId) {
    return (
      (state.srs && state.srs[cardId]) || {
        reps: 0,
        interval: 0,
        ease: 2.5,
        due: 0
      }
    );
  }

  /**
   * quality: 1 (Знову), 2 (Важко), 3 (Добре), 4 (Легко)
   */
  function previewNextIntervalDays(rec, quality) {
    if (quality === 1) return 0; // 10 min retry
    if (rec.reps === 0) {
      if (quality === 2) return 1;
      if (quality === 3) return 1;
      return 4;
    }
    if (rec.reps === 1) {
      if (quality === 2) return 2;
      if (quality === 3) return 6;
      return 9;
    }
    const base = Math.max(1, rec.interval);
    if (quality === 2) return Math.max(2, Math.round(base * 1.2));
    if (quality === 3) return Math.max(3, Math.round(base * rec.ease));
    return Math.max(4, Math.round(base * rec.ease * 1.3));
  }

  function formatIntervalLabel(days) {
    if (days <= 0) return '10 хв';
    if (days === 1) return '1 день';
    if (days >= 2 && days <= 4) return `${days} дні`;
    return `${days} дн.`;
  }

  function reviewSrsCard(state, cardId, quality) {
    if (!state.srs) state.srs = {};
    const rec = Object.assign({}, getCardRecord(state, cardId));
    const now = Date.now();
    const nextDays = previewNextIntervalDays(rec, quality);

    if (quality === 1) {
      rec.reps = 0;
      rec.interval = 0;
      rec.ease = Math.max(1.3, +(rec.ease - 0.2).toFixed(2));
      rec.due = now + 10 * 60 * 1000;
    } else {
      rec.reps += 1;
      rec.interval = nextDays;
      const qMap = { 2: 3, 3: 4, 4: 5 };
      const q = qMap[quality] || 4;
      const nextEase = rec.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
      rec.ease = Math.max(1.3, +nextEase.toFixed(2));
      rec.due = now + nextDays * 24 * 60 * 60 * 1000;
    }

    state.srs[cardId] = rec;
    touchStudyDay(state);
    saveState(state);
    return rec;
  }

  function getDueSrsCards(state, allCards, now = Date.now()) {
    return allCards.filter((c) => {
      const rec = state.srs && state.srs[c.id];
      return !rec || rec.due <= now;
    });
  }

  function getSrsStats(state, allCards, now = Date.now()) {
    const due = getDueSrsCards(state, allCards, now).length;
    const mastered = allCards.filter((c) => {
      const rec = state.srs && state.srs[c.id];
      return rec && rec.reps >= 1 && rec.interval >= 1;
    }).length;
    return { due, mastered, total: allCards.length };
  }

  /* ==================== MVS READINESS SCORE (0..100%) ==================== */

  function computeReadiness(state, totalQuestions, totalCards, totalController, totalWeeks) {
    const passedExams = (state.examHistory || []).filter((e) => e.passed).length;
    const examPart = Math.min(1, passedExams / 5) * 35;

    const masteredQ = (state.masteredQuestions || []).length;
    const qPart = totalQuestions > 0 ? Math.min(1, masteredQ / totalQuestions) * 30 : 0;

    const srsMastered = Object.values(state.srs || {}).filter((r) => r && r.reps >= 1 && r.interval >= 1).length;
    const srsPart = totalCards > 0 ? Math.min(1, srsMastered / totalCards) * 15 : 0;

    const ctrlDone = (state.controllerPassed || []).length;
    const ctrlPart = totalController > 0 ? Math.min(1, ctrlDone / totalController) * 10 : 0;

    const weeksDone = (state.weeksDone || []).length;
    const planPart = totalWeeks > 0 ? Math.min(1, weeksDone / totalWeeks) * 10 : 0;

    return Math.round(examPart + qPart + srsPart + ctrlPart + planPart);
  }

  window.PdrStorage = {
    STORAGE_KEY,
    DAILY_GOAL,
    todayKey,
    defaultState,
    loadState,
    saveState,
    touchStudyDay,
    recordDailyAnswer,
    getTodayAnswerCount,
    recordFocusSecond,
    getTodayFocusSeconds,
    getSmartDrillQuestions,
    calculateStreak,
    getCardRecord,
    previewNextIntervalDays,
    formatIntervalLabel,
    reviewSrsCard,
    getDueSrsCards,
    getSrsStats,
    computeReadiness
  };
})();
