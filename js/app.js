/**
 * ПДР України 2026 — Головна логіка інтерактивного тренажера (Категорія B, ГСЦ МВС)
 * 6 студій: Симулятор іспиту МВС (20/20), Тести по 12 темах + Помилки/Пастки,
 * Атлас знаків ДСТУ + Бліц-квіз, Тренажер Регулювальника, Картки SM-2 + Цифри, План на 60 днів.
 */
(function () {
  const S = window.PdrStorage;
  const TOPICS = window.PDR_TOPICS || [];
  const ALL_QUESTIONS = []
    .concat(window.PDR_QUESTIONS_PART1 || [])
    .concat(window.PDR_QUESTIONS_PART2 || [])
    .concat(window.PDR_QUESTIONS_PART3 || [])
    .concat(window.PDR_QUESTIONS_PART4 || []);
  const SIGN_GROUPS = window.PDR_SIGN_GROUPS || [];
  const SIGNS = window.PDR_SIGNS || [];
  const CTRL_SCENARIOS = window.PDR_CONTROLLER_SCENARIOS || [];
  const TOPIC_THEORY = window.PDR_TOPIC_THEORY || {};
  const VISUAL_OVERRIDES = window.PDR_VISUAL_OVERRIDES || {};
  const SRS_CARDS = window.PDR_SRS_CARDS || [];

  function resolveQuestionVisual(q) {
    if (!q) return { visualId: null, svg: '', isSign: false };
    const vid = q.visualId || VISUAL_OVERRIDES[q.id] || null;
    if (!vid || !window.getPdrVisualSvg) return { visualId: null, svg: '', isSign: false };
    return {
      visualId: vid,
      svg: window.getPdrVisualSvg(vid) || '',
      isSign: vid.startsWith('sign:')
    };
  }
  const CHEATSHEETS = window.PDR_CHEATSHEETS || [];
  const PLAN_WEEKS = window.PDR_PLAN_8_WEEKS || [];

  const BLOCK_LABELS = {
    pdr: 'ПДР України',
    safety: 'Безпека руху',
    tech: 'Будова й техстан',
    med: 'Домедична допомога'
  };

  const LETTERS = ['1', '2', '3', '4', '5'];

  /**
   * Перемішує варіанти відповідей як на реальному іспиті ГСЦ МВС,
   * зберігаючи порядок для бінарних (Так/Ні) та комбінованих («Відповіді 1 і 2», «Усі відповіді») питань.
   */
  function prepareQuestionForQuiz(q) {
    if (!q || !Array.isArray(q.options)) return q;
    const keepOrder =
      q.noShuffle ||
      q.options.length <= 2 ||
      q.options.some((o) => /(відповіді\s+\d|усі\s+(перелічені|відповіді|вище)|жодн[аеи]|обидва\s+варіант)/i.test(o));
    if (keepOrder) return q;
    const indexed = q.options.map((text, origIdx) => ({ text, isCorrect: origIdx === q.correct }));
    const mixed = shuffle(indexed);
    return Object.assign({}, q, {
      options: mixed.map((item) => item.text),
      correct: mixed.findIndex((item) => item.isCorrect)
    });
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  /**
   * Офіційний генератор білета ГСЦ МВС (Категорія B):
   * 10 ПДР + 4 Безпека руху + 4 Будова й техстан + 2 Домедична допомога = 20 унікальних питань.
   */
  function generateMvsTicket(pool = ALL_QUESTIONS) {
    const quotas = { pdr: 10, safety: 4, tech: 4, med: 2 };
    const picked = [];
    const usedIds = new Set();

    Object.entries(quotas).forEach(([block, count]) => {
      const candidates = shuffle(pool.filter((q) => q.block === block && !usedIds.has(q.id)));
      candidates.slice(0, count).forEach((q) => {
        picked.push(q);
        usedIds.add(q.id);
      });
    });

    // Safety fallback if pool ever has fewer than quota in any block
    if (picked.length < 20) {
      const rest = shuffle(pool.filter((q) => !usedIds.has(q.id)));
      rest.slice(0, 20 - picked.length).forEach((q) => {
        picked.push(q);
        usedIds.add(q.id);
      });
    }

    return shuffle(picked);
  }

  window.PdrExamEngine = { generateMvsTicket, BLOCK_LABELS };

  if (typeof document === 'undefined') return;

  const $ = (id) => document.getElementById(id);

  let state = S.loadState();

  // Ephemeral UI state
  let examSession = null;
  let examTimerId = null;

  let topicMode = 'all'; // 'all' | 'traps' | 'mistakes'
  let activeTopicId = TOPICS[0] ? TOPICS[0].id : 't1';
  let topicList = [];
  let topicIdx = 0;
  let topicAnswered = {};

  let activeSignGroup = 'all';
  let signSearchQuery = '';
  let signQuizOpen = false;
  let signQuizStreak = 0;
  let signQuizCurrent = null;
  let signQuizLocked = false;

  let ctrlIdx = 0;
  let ctrlAnswered = {};

  let srsPracticeAll = false;
  let srsQueue = [];
  let srsCurrentCard = null;
  let srsFlipped = false;

  const POMO_FOCUS_SEC = 25 * 60;
  const POMO_BREAK_SEC = 5 * 60;
  const POMO_IDLE_MS = 30 * 1000;
  const POMO_ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7 5 19 12 7 19 7 5"/></svg>';
  const POMO_ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>';

  let pomoMode = 'focus'; // 'focus' | 'break'
  let pomoSeconds = POMO_FOCUS_SEC;
  let pomoRunning = false;
  let pomoSessionArmed = false; // TRUE only after user explicitly clicks Start (never auto-starts on page open!)
  let pomoManualPaused = false;
  let pomoIdlePaused = false;
  let pomoHasStartedOnce = false;
  let pomoLastActivityTs = 0;
  let pomoLastMouseX = null;
  let pomoLastMouseY = null;
  let pomoIntervalId = null;
  let pomoUnsavedFocusSec = 0;

  /* ==================== TOAST & GLOBAL SYNC ==================== */

  function toast(msg) {
    const stack = $('toast-stack');
    if (!stack) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = msg;
    stack.appendChild(item);
    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(8px)';
      setTimeout(() => item.remove(), 260);
    }, 2800);
  }

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    const meta = $('meta-theme-color');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#090e16' : '#f3f6fb');
    const lbl = $('theme-toggle-label');
    if (lbl) lbl.textContent = resolved === 'dark' ? 'Денний режим (Світла)' : 'Нічний режим (Темна)';
    const mobThemeBtn = $('mobile-theme-btn');
    if (mobThemeBtn) {
      mobThemeBtn.innerHTML = resolved === 'dark'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }
    state.theme = resolved;
    S.saveState(state);
  }

  let smartCoachAction = null;

  function openLightbox(svgHtml) {
    const lb = $('visual-lightbox');
    const content = $('lightbox-content');
    if (!lb || !content || !svgHtml) return;
    content.innerHTML = svgHtml;
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = $('visual-lightbox');
    if (lb) lb.hidden = true;
  }

  function recordQuestionResult(qId, isCorrect) {
    if (!Array.isArray(state.masteredQuestions)) state.masteredQuestions = [];
    if (!Array.isArray(state.mistakeQuestions)) state.mistakeQuestions = [];

    if (isCorrect) {
      if (!state.masteredQuestions.includes(qId)) state.masteredQuestions.push(qId);
      state.mistakeQuestions = state.mistakeQuestions.filter((id) => id !== qId);
    } else {
      if (!state.mistakeQuestions.includes(qId)) state.mistakeQuestions.push(qId);
    }
    const prevToday = S.getTodayAnswerCount(state);
    S.recordDailyAnswer(state);
    S.saveState(state);
    if (prevToday < S.DAILY_GOAL && S.getTodayAnswerCount(state) >= S.DAILY_GOAL) {
      toast(`🎉 Денну ціль виконано (${S.DAILY_GOAL}/${S.DAILY_GOAL} відповідей)! Відмінний темп!`);
    }
  }

  function renderSmartCoach() {
    const titleEl = $('smart-coach-title');
    const descEl = $('smart-coach-desc');
    const btnEl = $('smart-coach-btn');
    if (!titleEl || !descEl || !btnEl) return;

    const mistakes = (state.mistakeQuestions || []).length;
    const masteredSet = new Set(state.masteredQuestions || []);
    const ctrlDone = (state.controllerPassed || []).length;
    const srsStats = S.getSrsStats(state, SRS_CARDS);

    // Find weakest topic
    let weakestTopic = null;
    let weakestPct = 2;
    TOPICS.forEach((t) => {
      const qs = ALL_QUESTIONS.filter((q) => q.topicId === t.id);
      const done = qs.filter((q) => masteredSet.has(q.id)).length;
      const pct = qs.length ? done / qs.length : 1;
      if (pct < weakestPct) {
        weakestPct = pct;
        weakestTopic = { t, done, total: qs.length };
      }
    });

    if (mistakes >= 3) {
      titleEl.textContent = `Закрий ${mistakes} відкритих помилок перед новим іспитом`;
      descEl.textContent = 'Повторення власних помилок піднімає результат іспиту МВС найшвидше.';
      btnEl.textContent = 'Відпрацювати помилки →';
      smartCoachAction = () => {
        topicMode = 'mistakes';
        topicIdx = 0;
        topicAnswered = {};
        switchTab('topics');
      };
    } else if (weakestTopic && weakestTopic.done < weakestTopic.total) {
      titleEl.textContent = `Тема ${weakestTopic.t.number}: ${weakestTopic.t.title}`;
      descEl.textContent = `Прочитай 6 тез короткої теорії (30 сек) і закрий тему (${weakestTopic.done}/${weakestTopic.total} опановано).`;
      btnEl.textContent = `Вчити Тему ${weakestTopic.t.number} →`;
      smartCoachAction = () => {
        topicMode = 'all';
        activeTopicId = weakestTopic.t.id;
        topicIdx = 0;
        topicAnswered = {};
        switchTab('topics');
        const tb = $('tq-theory-box');
        if (tb) tb.open = true;
      };
    } else if (ctrlDone < CTRL_SCENARIOS.length) {
      titleEl.textContent = `Закріпи Регулювальника (${ctrlDone}/${CTRL_SCENARIOS.length})`;
      descEl.textContent = 'Потренуй вигляд з місця водія + схему дозволених напрямків — це гарантовані бали на іспиті.';
      btnEl.textContent = 'До Регулювальника →';
      smartCoachAction = () => switchTab('controller');
    } else if (srsStats.due > 0) {
      titleEl.textContent = `Повтори ${srsStats.due} карток пам’яті SM-2 (5–10 хв)`;
      descEl.textContent = 'Закріпи всі швидкості, метри зупинки/обгону та оновлення 2024–2026 у довготривалій пам’яті.';
      btnEl.textContent = 'Повторити картки →';
      smartCoachAction = () => switchTab('memory');
    } else {
      titleEl.textContent = 'База опанована! Закріплюй швидкість на іспиті МВС';
      descEl.textContent = 'Складай 2–3 білети підряд без помилок, а далі проганяй повний офіційний банк на pdr.infotech.gov.ua.';
      btnEl.textContent = 'Запустити іспит 20/20 →';
      smartCoachAction = () => startExam();
    }
  }

  function syncGlobalChrome() {
    const passedExams = (state.examHistory || []).filter((e) => e.passed).length;
    const masteredCnt = (state.masteredQuestions || []).length;
    const mistakesCnt = (state.mistakeQuestions || []).length;
    const ctrlCnt = (state.controllerPassed || []).length;
    const weeksCnt = (state.weeksDone || []).length;
    const streak = S.calculateStreak(state.studyDays);
    const srsStats = S.getSrsStats(state, SRS_CARDS);

    const readiness = S.computeReadiness(
      state,
      ALL_QUESTIONS.length,
      SRS_CARDS.length,
      CTRL_SCENARIOS.length,
      PLAN_WEEKS.length
    );

    $('sidebar-readiness').textContent = `${readiness}%`;
    $('sidebar-readiness-bar').style.width = `${readiness}%`;
    const ringEl = $('sidebar-readiness-ring');
    if (ringEl) {
      const circ = 138.23;
      ringEl.style.strokeDashoffset = String((circ * (1 - readiness / 100)).toFixed(2));
    }
    $('mobile-ready-pill').textContent = `${readiness}% МВС`;

    const todayCnt = S.getTodayAnswerCount(state);
    const goalPct = Math.min(100, Math.round((todayCnt / S.DAILY_GOAL) * 100));
    if ($('daily-goal-label')) $('daily-goal-label').textContent = `${todayCnt} / ${S.DAILY_GOAL}`;
    if ($('daily-goal-bar')) $('daily-goal-bar').style.width = `${goalPct}%`;
    renderSmartCoach();

    const note = $('sidebar-readiness-note');
    if (readiness >= 85) {
      note.textContent = 'Ти готовий до запису в ТСЦ МВС! Зроби 2 контрольних білети й вперед.';
    } else if (readiness >= 50) {
      note.textContent = 'Чудовий темп! Закрий залишок помилок та доведи серію іспитів до 5+.';
    } else {
      note.textContent = 'Ціль: скласти іспит 18+/20 мінімум 5 разів поспіль';
    }

    $('badge-exams').textContent = `${passedExams} складено`;
    $('badge-topics').textContent = `${masteredCnt}/${ALL_QUESTIONS.length}`;
    $('badge-signs').textContent = String(SIGNS.length);
    $('badge-controller').textContent = `${ctrlCnt}/${CTRL_SCENARIOS.length}`;
    $('badge-srs').textContent = String(srsStats.due);
    $('badge-plan').textContent = `${weeksCnt}/${PLAN_WEEKS.length}`;

    $('kpi-streak').textContent = `${streak} дн.`;
    $('kpi-exams').textContent = String(passedExams);
    $('kpi-mastered').textContent = `${masteredCnt} / ${ALL_QUESTIONS.length}`;
    $('kpi-mistakes').textContent = String(mistakesCnt);
    $('topics-mistakes-cnt').textContent = String(mistakesCnt);

    $('srs-due-num').textContent = String(srsStats.due);
    $('srs-mastered-num').textContent = String(srsStats.mastered);
    $('plan-progress-pill').textContent = `${weeksCnt} / ${PLAN_WEEKS.length} тижнів`;
  }

  /* ==================== TAB NAVIGATION ==================== */

  function switchTab(tabId) {
    const valid = ['exam', 'topics', 'signs', 'controller', 'memory', 'plan'];
    const target = valid.includes(tabId) ? tabId : 'exam';
    state.activeTab = target;
    S.saveState(state);

    valid.forEach((id) => {
      const panel = $(`panel-${id}`);
      if (panel) {
        const isActive = id === target;
        panel.hidden = !isActive;
        panel.classList.toggle('active', isActive);
      }
    });

    document.querySelectorAll('.rail-btn[data-tab], .dock-btn[data-tab]').forEach((btn) => {
      const active = btn.dataset.tab === target;
      btn.classList.toggle('active', active);
      if (btn.hasAttribute('aria-selected')) {
        btn.setAttribute('aria-selected', String(active));
      }
    });

    if (target === 'topics') renderTopicsStudio();
    if (target === 'memory') renderSrsCard();
    if (target === 'exam' && !examSession) renderExamHistory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== SMART ACTIVITY-AWARE FOCUS TIMER ==================== */

  function formatFocusToday(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    if (s === 0) return '0 хв';
    if (s < 60) return `${s} с`;
    const mins = Math.floor(s / 60);
    if (mins < 60) return `${mins} хв`;
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem ? `${hrs}г ${rem}хв` : `${hrs}г`;
  }

  function flushFocusSeconds() {
    if (pomoUnsavedFocusSec > 0) {
      pomoUnsavedFocusSec = 0;
      S.saveState(state);
    }
  }

  function renderPomo() {
    const card = $('pomo-card');
    const clockEl = $('pomo-time-display');
    const statusTextEl = $('pomo-status-text');
    const todayEl = $('pomo-today-label');
    const idleBarEl = $('pomo-idle-bar');
    const idleTagEl = $('pomo-idle-tag');
    const toggleBtn = $('pomo-toggle-btn');
    const toggleLbl = $('pomo-toggle-label');
    const toggleIco = $('pomo-toggle-ico');
    const tabFocus = $('pomo-tab-focus');
    const tabBreak = $('pomo-tab-break');

    if (clockEl) clockEl.textContent = formatMMSS(pomoSeconds);
    if (tabFocus) tabFocus.classList.toggle('active', pomoMode === 'focus');
    if (tabBreak) tabBreak.classList.toggle('active', pomoMode === 'break');

    const btnText = pomoRunning ? 'Пауза' : (pomoHasStartedOnce ? 'Продовжити' : 'Старт');
    const btnIcon = pomoRunning ? POMO_ICON_PAUSE : POMO_ICON_PLAY;
    if (toggleLbl) toggleLbl.textContent = btnText;
    if (toggleIco) toggleIco.innerHTML = btnIcon;
    if (toggleBtn) toggleBtn.classList.toggle('primary', !pomoRunning);

    const totalSec = pomoMode === 'focus' ? POMO_FOCUS_SEC : POMO_BREAK_SEC;
    const progress = Math.min(1, Math.max(0, (totalSec - pomoSeconds) / totalSec));
    if (todayEl) todayEl.textContent = formatFocusToday(S.getTodayFocusSeconds(state));

    let stateCls = '';
    let isWarn = false;
    let statusMsg = 'Готовий до старту';
    let idleFillPct = 0;
    let idleTagText = '30 с';

    if (pomoMode === 'break') {
      idleFillPct = Math.round(progress * 100);
      idleTagText = '5 хв';
      if (pomoRunning) {
        stateCls = 'is-break';
        statusMsg = 'Перерва · відпочинок';
      } else if (pomoHasStartedOnce) {
        statusMsg = 'Перерва на паузі';
      } else {
        statusMsg = 'Перерва · готовий';
      }
    } else if (pomoRunning) {
      stateCls = 'is-active';
      const idleSec = pomoLastActivityTs ? Math.floor((Date.now() - pomoLastActivityTs) / 1000) : 0;
      const maxIdleSec = Math.round(POMO_IDLE_MS / 1000);
      const left = Math.max(0, maxIdleSec - idleSec);
      idleFillPct = Math.round((left / maxIdleSec) * 100);
      idleTagText = `${left} с`;
      if (idleSec >= 15) {
        isWarn = true;
        statusMsg = `Авто-пауза через ${Math.max(1, left)} с`;
      } else {
        statusMsg = 'Активний · авто 30 с';
      }
    } else if (pomoIdlePaused) {
      stateCls = 'is-idle';
      idleFillPct = 0;
      idleTagText = '0 с';
      statusMsg = 'Авто-пауза · чекає дію';
    } else if (pomoManualPaused) {
      idleFillPct = 0;
      idleTagText = 'пауза';
      statusMsg = 'На паузі';
    } else {
      idleFillPct = 0;
      idleTagText = '30 с';
      statusMsg = 'Готовий до старту';
    }

    if (idleBarEl) idleBarEl.style.width = `${idleFillPct}%`;
    if (idleTagEl) idleTagEl.textContent = idleTagText;
    if (card) {
      card.classList.remove('is-active', 'is-idle', 'is-break', 'is-warn');
      if (stateCls) card.classList.add(stateCls);
      if (isWarn) card.classList.add('is-warn');
    }
    if (statusTextEl) statusTextEl.textContent = statusMsg;
    const mobFocusBtn = $('mobile-focus-btn');
    const mobFocusTime = $('mobile-focus-time');
    if (mobFocusTime) mobFocusTime.textContent = formatMMSS(pomoSeconds);
    if (mobFocusBtn) {
      mobFocusBtn.classList.remove('is-active', 'is-idle', 'is-break', 'is-warn');
      if (stateCls) mobFocusBtn.classList.add(stateCls);
      if (isWarn) mobFocusBtn.classList.add('is-warn');
    }
  }

  function openMobileFocusSheet() {
    const sheet = $('mobile-focus-sheet');
    const slot = $('pomo-sheet-slot');
    const card = $('pomo-card');
    if (!sheet || !slot || !card) return;
    slot.appendChild(card);
    sheet.hidden = false;
  }

  function closeMobileFocusSheet() {
    const sheet = $('mobile-focus-sheet');
    const home = $('pomo-desktop-slot');
    const card = $('pomo-card');
    if (sheet) sheet.hidden = true;
    if (home && card && card.parentElement !== home) {
      home.appendChild(card);
    }
  }

  function stopPomo() {
    pomoRunning = false;
    if (pomoIntervalId) {
      clearInterval(pomoIntervalId);
      pomoIntervalId = null;
    }
    flushFocusSeconds();
    renderPomo();
  }

  function pausePomoForIdle() {
    if (!pomoRunning || pomoMode !== 'focus') return;
    pomoIdlePaused = true;
    stopPomo();
  }

  function startPomoLoop() {
    if (pomoRunning) return;
    pomoRunning = true;
    if (pomoMode === 'focus') pomoSessionArmed = true;
    pomoIdlePaused = false;
    pomoHasStartedOnce = true;
    pomoLastActivityTs = Date.now();
    renderPomo();

    pomoIntervalId = setInterval(() => {
      if (pomoMode === 'focus') {
        const idleMs = Date.now() - pomoLastActivityTs;
        if (document.hidden || idleMs >= POMO_IDLE_MS) {
          pausePomoForIdle();
          return;
        }
        pomoSeconds -= 1;
        S.recordFocusSecond(state, 1);
        pomoUnsavedFocusSec += 1;
        if (pomoUnsavedFocusSec >= 10) flushFocusSeconds();
      } else {
        pomoSeconds -= 1;
      }

      if (pomoSeconds <= 0) {
        stopPomo();
        pomoSessionArmed = false;
        pomoManualPaused = false;
        pomoIdlePaused = false;
        pomoHasStartedOnce = false;
        if (pomoMode === 'focus') {
          toast('25 хв активного фокусу завершено! Перемкнись на 5 хв перерви.');
          pomoMode = 'break';
          pomoSeconds = POMO_BREAK_SEC;
        } else {
          toast('Перерва закінчилась! Натисни «Старт», щоб почати новий цикл фокусу.');
          pomoMode = 'focus';
          pomoSeconds = POMO_FOCUS_SEC;
        }
        S.touchStudyDay(state);
        S.saveState(state);
        syncGlobalChrome();
      }
      renderPomo();
    }, 1000);
  }

  function switchPomoMode(targetMode) {
    const next = targetMode === 'break' ? 'break' : 'focus';
    if (next === pomoMode) return;
    stopPomo();
    pomoMode = next;
    pomoSeconds = pomoMode === 'focus' ? POMO_FOCUS_SEC : POMO_BREAK_SEC;
    pomoSessionArmed = false;
    pomoManualPaused = false;
    pomoIdlePaused = false;
    pomoHasStartedOnce = false;
    renderPomo();
  }

  function resetPomo() {
    stopPomo();
    pomoSeconds = pomoMode === 'focus' ? POMO_FOCUS_SEC : POMO_BREAK_SEC;
    pomoSessionArmed = false;
    pomoManualPaused = false;
    pomoIdlePaused = false;
    pomoHasStartedOnce = false;
    renderPomo();
  }

  function recordUserActivity(e) {
    if (document.hidden) return;
    if (e && e.target && typeof e.target.closest === 'function') {
      if (e.target.closest('#pomo-card')) return;
    }
    // Filter tiny 1-8px accidental mouse jitter so sensor stays calm
    if (e && e.type === 'mousemove' && typeof e.clientX === 'number' && typeof e.clientY === 'number') {
      if (pomoLastMouseX !== null && Math.hypot(e.clientX - pomoLastMouseX, e.clientY - pomoLastMouseY) < 10) {
        return;
      }
      pomoLastMouseX = e.clientX;
      pomoLastMouseY = e.clientY;
    }
    // Never auto-start before the user starts Focus! Only sustain or auto-resume an armed Focus session.
    if (pomoMode !== 'focus' || !pomoSessionArmed || pomoManualPaused) return;

    const now = Date.now();
    const prevIdleSec = pomoLastActivityTs ? Math.floor((now - pomoLastActivityTs) / 1000) : 0;
    pomoLastActivityTs = now;

    if (!pomoRunning && pomoIdlePaused) {
      startPomoLoop();
    } else if (pomoRunning && prevIdleSec >= 1) {
      renderPomo();
    }
  }

  function togglePomo() {
    if (pomoRunning) {
      pomoManualPaused = true;
      pomoIdlePaused = false;
      stopPomo();
      return;
    }
    pomoManualPaused = false;
    pomoIdlePaused = false;
    if (pomoMode === 'focus') pomoSessionArmed = true;
    pomoLastActivityTs = Date.now();
    startPomoLoop();
  }

  /* ==================== TAB 1: OFFICIAL MVS EXAM SIMULATOR ==================== */

  function renderExamHistory() {
    const list = $('exam-history-list');
    const bestLbl = $('exam-best-label');
    const hist = state.examHistory || [];

    if (!hist.length) {
      bestLbl.textContent = 'Поки що без спроб';
      list.innerHTML = '<p class="muted-sm">Склади перший пробний білет МВС — отримаєш повний розбір помилок і статистику по блоках.</p>';
      return;
    }

    const bestScore = Math.max(...hist.map((h) => h.score));
    const passedTotal = hist.filter((h) => h.passed).length;
    bestLbl.textContent = `Найкращий: ${bestScore}/20 · Складено: ${passedTotal} із ${hist.length}`;

    list.innerHTML = hist
      .slice(0, 8)
      .map((item) => {
        const badge = item.passed ? '✅ СКЛАДЕНО' : '❌ НЕ СКЛАДЕНО';
        const dur = formatMMSS(item.durationSec || 0);
        return `
          <div class="history-row ${item.passed ? 'pass' : 'fail'}">
            <div>
              <strong>${badge} · ${item.score} / ${item.total || 20}</strong>
              <span class="muted-sm"> · Помилок: ${item.errors} · Час: ${dur}</span>
            </div>
            <span class="muted-sm">${esc(item.date)}</span>
          </div>
        `;
      })
      .join('');
  }

  function clearExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function startExam() {
    clearExamTimer();
    const ticket = generateMvsTicket(ALL_QUESTIONS).map(prepareQuestionForQuiz);
    examSession = {
      questions: ticket,
      answers: new Array(ticket.length).fill(null),
      idx: 0,
      errors: 0,
      strict: Boolean($('exam-strict-mode').checked),
      secondsLeft: 20 * 60,
      startedAt: Date.now(),
      finished: false
    };

    $('exam-lobby').hidden = true;
    $('exam-result').hidden = true;
    $('exam-active').hidden = false;

    renderExamQuestion();

    examTimerId = setInterval(() => {
      if (!examSession || examSession.finished) return;
      examSession.secondsLeft -= 1;
      $('exam-timer').textContent = formatMMSS(examSession.secondsLeft);
      if (examSession.secondsLeft <= 0) {
        finishExam('timeout');
      }
    }, 1000);
  }

  function renderExamTicketNav() {
    const nav = $('exam-ticket-nav');
    nav.innerHTML = examSession.questions
      .map((q, i) => {
        const ans = examSession.answers[i];
        let cls = 'ticket-num';
        if (i === examSession.idx) cls += ' current';
        else if (ans !== null) cls += ans === q.correct ? ' ok' : ' bad';
        return `<button type="button" class="${cls}" data-ticket-i="${i}" aria-label="Питання ${i + 1}">${i + 1}</button>`;
      })
      .join('');
  }

  function renderExamQuestion() {
    if (!examSession) return;
    const q = examSession.questions[examSession.idx];
    const chosen = examSession.answers[examSession.idx];

    $('exam-q-counter').textContent = `Питання ${examSession.idx + 1} / ${examSession.questions.length}`;
    $('exam-block-tag').textContent = BLOCK_LABELS[q.block] || 'ПДР';
    const errPill = $('exam-err-pill');
    errPill.textContent = `Помилок: ${examSession.errors} / 2`;
    errPill.classList.toggle('danger', examSession.errors >= 2);
    $('exam-timer').textContent = formatMMSS(examSession.secondsLeft);

    renderExamTicketNav();

    const visWrap = $('exam-visual');
    const stageGrid = $('exam-stage-grid');
    const vis = resolveQuestionVisual(q);
    if (vis.svg) {
      visWrap.innerHTML = vis.svg;
      visWrap.classList.toggle('is-sign', vis.isSign);
      visWrap.hidden = false;
      if (stageGrid) {
        stageGrid.classList.add('has-visual');
        stageGrid.classList.toggle('has-sign', vis.isSign);
      }
    } else {
      visWrap.innerHTML = '';
      visWrap.classList.remove('is-sign');
      visWrap.hidden = true;
      if (stageGrid) {
        stageGrid.classList.remove('has-visual', 'has-sign');
      }
    }

    $('exam-question-text').textContent = q.question;

    const optsBox = $('exam-options');
    optsBox.innerHTML = q.options
      .map((opt, idx) => {
        let cls = 'opt-btn';
        if (chosen !== null) {
          if (idx === q.correct) cls += ' correct';
          else if (idx === chosen) cls += ' wrong';
        }
        return `
          <button type="button" class="${cls}" data-exam-opt="${idx}" ${chosen !== null ? 'disabled' : ''}>
            <span class="opt-key">${LETTERS[idx] || idx + 1}</span>
            <span>${esc(opt)}</span>
          </button>
        `;
      })
      .join('');

    const expBox = $('exam-explain');
    const nextBtn = $('exam-next-btn');
    const skipBtn = $('exam-skip-btn');

    if (chosen !== null) {
      const ok = chosen === q.correct;
      expBox.hidden = false;
      expBox.className = `q-explain ${ok ? 'ok' : 'bad'}`;
      $('exam-explain-head').textContent = ok
        ? '✅ Правильно!'
        : `❌ Помилка. Правильна відповідь: №${LETTERS[q.correct]} — ${q.options[q.correct]}`;
      $('exam-explain-text').textContent = q.explanation;
      $('exam-explain-ref').textContent = q.ref || 'ПДР України';

      const unansweredIdx = examSession.answers.findIndex((a) => a === null);
      if (skipBtn) skipBtn.hidden = true;
      nextBtn.hidden = false;
      nextBtn.textContent = unansweredIdx === -1 ? 'Показати результат іспиту →' : 'Наступне питання →';
    } else {
      expBox.hidden = true;
      nextBtn.hidden = true;
      const otherUnanswered = examSession.answers.some((a, i) => a === null && i !== examSession.idx);
      if (skipBtn) skipBtn.hidden = !otherUnanswered;
    }
  }

  function handleExamAnswer(optIdx) {
    if (!examSession || examSession.finished) return;
    if (examSession.answers[examSession.idx] !== null) return;

    const q = examSession.questions[examSession.idx];
    if (optIdx < 0 || optIdx >= q.options.length) return;
    const isCorrect = optIdx === q.correct;
    examSession.answers[examSession.idx] = optIdx;
    if (!isCorrect) examSession.errors += 1;

    recordQuestionResult(q.id, isCorrect);
    syncGlobalChrome();
    renderExamQuestion();

    if (!isCorrect && examSession.strict && examSession.errors >= 3) {
      toast('3-тя помилка! Суворий режим ГСЦ МВС автоматично завершив іспит.');
      setTimeout(() => finishExam('strict'), 700);
    }
  }

  function advanceExam() {
    if (!examSession || examSession.finished) return;
    // Look forward first, then wrap to any skipped unanswered question
    let next = -1;
    for (let i = examSession.idx + 1; i < examSession.questions.length; i += 1) {
      if (examSession.answers[i] === null) {
        next = i;
        break;
      }
    }
    if (next === -1) {
      next = examSession.answers.findIndex((a) => a === null);
    }
    if (next === -1) {
      finishExam('completed');
    } else {
      examSession.idx = next;
      renderExamQuestion();
    }
  }

  function finishExam(reason) {
    if (!examSession || examSession.finished) return;
    examSession.finished = true;
    clearExamTimer();

    const total = examSession.questions.length;
    let correctCnt = 0;
    let wrongCnt = 0;
    let skippedCnt = 0;

    examSession.questions.forEach((q, i) => {
      const a = examSession.answers[i];
      if (a === null) skippedCnt += 1;
      else if (a === q.correct) correctCnt += 1;
      else wrongCnt += 1;
    });

    const totalMistakes = wrongCnt + skippedCnt;
    const passed = totalMistakes <= 2 && correctCnt >= 18;
    const durationSec = Math.max(1, Math.round((Date.now() - examSession.startedAt) / 1000));

    const dateStr = new Date().toLocaleString('uk-UA', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });

    if (!Array.isArray(state.examHistory)) state.examHistory = [];
    state.examHistory.unshift({
      date: dateStr,
      score: correctCnt,
      total,
      errors: totalMistakes,
      passed,
      durationSec,
      strictStopped: reason === 'strict'
    });
    state.examHistory = state.examHistory.slice(0, 30);
    S.touchStudyDay(state);
    S.saveState(state);
    syncGlobalChrome();

    $('exam-active').hidden = true;
    $('exam-result').hidden = false;

    const banner = $('exam-result-banner');
    banner.className = `result-banner ${passed ? 'pass' : 'fail'}`;
    let reasonNote = '';
    if (reason === 'strict') reasonNote = 'Іспит зупинено автоматично після 3-ї помилки (суворий режим МВС).';
    else if (reason === 'timeout') reasonNote = 'Час (20 хвилин) вичерпано.';
    else if (reason === 'abort') reasonNote = 'Іспит завершено достроково.';

    banner.innerHTML = `
      <h2>${passed ? '🎉 ІСПИТ ГСЦ МВС СКЛАДЕНО!' : '❌ ІСПИТ НЕ СКЛАДЕНО'}</h2>
      <p>${
        passed
          ? `Вітаємо! Ви дали ${correctCnt} із ${total} правильних відповідей (допустимо не більше 2 помилок).`
          : `Потрібно щонайменше 18 правильних відповідей (максимум 2 помилки). ${esc(reasonNote)} Усі помилки додано у чергу «Мої помилки».`
      }</p>
    `;

    $('exam-result-stats').innerHTML = `
      <div class="result-stat-box"><strong>${correctCnt} / ${total}</strong><span class="muted-sm">Правильних</span></div>
      <div class="result-stat-box"><strong>${totalMistakes}</strong><span class="muted-sm">Помилок / пропусків</span></div>
      <div class="result-stat-box"><strong>${formatMMSS(durationSec)}</strong><span class="muted-sm">Витрачений час</span></div>
    `;

    $('exam-review-mistakes-btn').hidden = (state.mistakeQuestions || []).length === 0;

    $('exam-result-breakdown').innerHTML = examSession.questions
      .map((q, i) => {
        const a = examSession.answers[i];
        const ok = a === q.correct;
        const yourAns = a === null ? 'Не відповіли' : q.options[a];
        return `
          <div class="bd-item ${ok ? '' : 'wrong'}">
            <strong>${i + 1}. ${ok ? '✅' : '❌'} ${esc(q.question)}</strong>
            <div>Ваша відповідь: <em>${esc(yourAns)}</em></div>
            ${ok ? '' : `<div>Правильно: <strong>${esc(q.options[q.correct])}</strong></div>`}
            <div class="muted-sm">${esc(q.explanation)} (${esc(q.ref || 'ПДР')})</div>
          </div>
        `;
      })
      .join('');

    examSession = null;
  }

  /* ==================== TAB 2: TOPICS + TRAPS + MISTAKES ==================== */

  function buildTopicQueue() {
    let raw = [];
    if (topicMode === 'mistakes') {
      const mSet = new Set(state.mistakeQuestions || []);
      raw = ALL_QUESTIONS.filter((q) => mSet.has(q.id));
    } else if (topicMode === 'smart') {
      raw = S.getSmartDrillQuestions(state, ALL_QUESTIONS, 15);
    } else if (topicMode === 'traps') {
      raw = ALL_QUESTIONS.filter((q) => q.trap);
    } else {
      raw = ALL_QUESTIONS.filter((q) => q.topicId === activeTopicId);
    }
    topicList = raw.map(prepareQuestionForQuiz);
    if (topicIdx >= topicList.length) topicIdx = 0;
  }

  function renderTopicTheory() {
    const box = $('tq-theory-box');
    const list = $('tq-theory-list');
    if (!box || !list) return;
    if (topicMode !== 'all') {
      box.hidden = true;
      return;
    }
    const bullets = TOPIC_THEORY[activeTopicId] || [];
    if (!bullets.length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    list.innerHTML = bullets.map((line) => `<li>${esc(line)}</li>`).join('');
  }

  function renderTopicSidebar() {
    const masteredSet = new Set(state.masteredQuestions || []);
    const box = $('topic-sidebar-list');

    box.innerHTML = TOPICS.map((t) => {
      const qs = ALL_QUESTIONS.filter((q) => q.topicId === t.id);
      const done = qs.filter((q) => masteredSet.has(q.id)).length;
      const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
      const barCls = pct >= 100 ? 'done' : pct > 0 && pct < 50 ? 'weak' : '';
      const isActive = topicMode === 'all' && activeTopicId === t.id;
      const label = t.short || `Тема ${t.number}`;
      return `
        <button type="button" class="topic-item-btn ${isActive ? 'active' : ''}" data-topic-id="${t.id}">
          <div class="topic-item-top">
            <span>${esc(label)}</span>
            <span>${done}/${qs.length}</span>
          </div>
          <strong>${esc(t.title)}</strong>
          <div class="topic-mini-bar"><div class="topic-mini-fill ${barCls}" style="width:${pct}%"></div></div>
        </button>
      `;
    }).join('');
  }

  function renderTopicQuestion() {
    const visual = $('tq-visual');
    const opts = $('tq-options');
    const exp = $('tq-explain');
    const prevBtn = $('tq-prev-btn');
    const nextBtn = $('tq-next-btn');

    if (!topicList.length) {
      visual.hidden = true;
      visual.innerHTML = '';
      exp.hidden = true;
      opts.innerHTML = '';
      $('tq-topic-pill').textContent = topicMode === 'mistakes' ? 'Черга помилок порожня' : 'Питань немає';
      $('tq-pdr-block').textContent = 'Чудова робота!';
      $('tq-progress').textContent = '0 / 0';
      $('tq-question').textContent =
        topicMode === 'mistakes'
          ? '🎉 У вас немає відкритих помилок! Переходьте до «Іспит МВС» або оберіть наступну тему ліворуч.'
          : 'Оберіть тему ліворуч.';
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
    }

    const q = topicList[topicIdx];
    const topicObj = TOPICS.find((t) => t.id === q.topicId);
    const chosen = topicAnswered[q.id];

    $('tq-topic-pill').textContent =
      topicMode === 'mistakes'
        ? 'Робота над помилками'
        : topicMode === 'smart'
          ? '🎯 Розумне тренування'
          : topicMode === 'traps'
            ? '⚠️ Пастка МВС'
            : topicObj
              ? topicObj.short || `Тема ${topicObj.number}`
              : 'Тема';
    $('tq-pdr-block').textContent = BLOCK_LABELS[q.block] || 'ПДР';
    $('tq-progress').textContent = `Питання ${topicIdx + 1} / ${topicList.length}`;

    const vis = resolveQuestionVisual(q);
    if (vis.svg) {
      visual.innerHTML = vis.svg;
      visual.classList.toggle('is-sign', vis.isSign);
      visual.hidden = false;
    } else {
      visual.innerHTML = '';
      visual.classList.remove('is-sign');
      visual.hidden = true;
    }

    $('tq-question').textContent = q.question;

    opts.innerHTML = q.options
      .map((opt, idx) => {
        let cls = 'opt-btn';
        if (chosen !== undefined) {
          if (idx === q.correct) cls += ' correct';
          else if (idx === chosen) cls += ' wrong';
        }
        return `
          <button type="button" class="${cls}" data-tq-opt="${idx}" ${chosen !== undefined ? 'disabled' : ''}>
            <span class="opt-key">${LETTERS[idx] || idx + 1}</span>
            <span>${esc(opt)}</span>
          </button>
        `;
      })
      .join('');

    if (chosen !== undefined) {
      const ok = chosen === q.correct;
      exp.hidden = false;
      exp.className = `q-explain ${ok ? 'ok' : 'bad'}`;
      $('tq-explain-head').textContent = ok
        ? '✅ Правильно! Питання зараховано.'
        : `❌ Помилка! Додано в чергу «Мої помилки». Правильно: ${LETTERS[q.correct]}`;
      $('tq-explain-text').textContent = q.explanation;
      $('tq-explain-ref').textContent = q.ref || 'ПДР України';
    } else {
      exp.hidden = true;
    }

    prevBtn.disabled = topicIdx <= 0;
    nextBtn.disabled = topicList.length <= 1;
    nextBtn.textContent = topicIdx < topicList.length - 1 ? 'Далі →' : 'Почати тему знову ↺';
  }

  function renderTopicsStudio() {
    document.querySelectorAll('[data-topic-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.topicMode === topicMode);
    });
    buildTopicQueue();
    renderTopicTheory();
    renderTopicSidebar();
    renderTopicQuestion();
  }

  function handleTopicAnswer(optIdx) {
    if (!topicList.length) return;
    const q = topicList[topicIdx];
    if (optIdx < 0 || optIdx >= q.options.length) return;
    if (topicAnswered[q.id] !== undefined) return;

    const isCorrect = optIdx === q.correct;
    topicAnswered[q.id] = optIdx;
    recordQuestionResult(q.id, isCorrect);
    syncGlobalChrome();
    renderTopicSidebar();
    renderTopicQuestion();
  }

  /* ==================== TAB 3: ROAD SIGNS ATLAS + BLITZ QUIZ ==================== */

  function renderSignFilters() {
    const box = $('sign-group-filters');
    box.innerHTML = SIGN_GROUPS.map((g) => {
      const label = g.id === 'all' ? `Усі ${SIGNS.length} знаків` : g.label;
      return `<button type="button" class="chip-btn ${activeSignGroup === g.id ? 'active' : ''}" data-sign-group="${g.id}">${esc(label)}</button>`;
    }).join('');
  }

  function renderSignsGrid() {
    const grid = $('signs-grid');
    let items = activeSignGroup === 'all' ? SIGNS : SIGNS.filter((s) => s.group === activeSignGroup);
    if (signSearchQuery) {
      const q = signSearchQuery.toLowerCase();
      items = items.filter(
        (s) =>
          s.code.toLowerCase().includes(q) ||
          s.name.toLowerCase().includes(q) ||
          s.rule.toLowerCase().includes(q) ||
          (s.trap && s.trap.toLowerCase().includes(q))
      );
    }

    if (!items.length) {
      grid.innerHTML = '<p class="muted-sm">За таким запитом знаків не знайдено. Спробуй інше слово або номер (наприклад, 3.25 чи «обгін»).</p>';
      return;
    }

    grid.innerHTML = items
      .map((s) => `
        <article class="sign-card">
          <div class="sign-card-top">
            <span>Знак ${esc(s.code)}</span>
            <span>Група ${esc(s.group)}</span>
          </div>
          <div class="sign-svg-slot">${s.imgHtml || s.svg}</div>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.rule)}</p>
          ${s.trap ? `<div class="sign-trap">⚠️ ${esc(s.trap)}</div>` : ''}
        </article>
      `)
      .join('');
  }

  function nextSignQuizQuestion() {
    if (SIGNS.length < 4) return;
    signQuizLocked = false;
    const target = SIGNS[Math.floor(Math.random() * SIGNS.length)];
    const distractors = shuffle(SIGNS.filter((s) => s.code !== target.code)).slice(0, 3);
    const options = shuffle([target, ...distractors]);
    signQuizCurrent = { target, options };

    $('sign-quiz-score').textContent = `Серія правильних: ${signQuizStreak} (Рекорд: ${state.signQuizBest || 0})`;
    $('sign-quiz-svg').innerHTML = target.imgHtml || target.svg;
    $('sign-quiz-prompt').textContent = `Що означає цей дорожній знак (${target.code})?`;
    $('sign-quiz-explain').hidden = true;
    $('sign-quiz-next-btn').hidden = true;

    $('sign-quiz-options').innerHTML = options
      .map((s, idx) => `
        <button type="button" class="opt-btn" data-sign-opt="${idx}">
          <span class="opt-key">${LETTERS[idx]}</span>
          <span>${esc(s.name)}</span>
        </button>
      `)
      .join('');
  }

  function handleSignQuizAnswer(idx) {
    if (!signQuizCurrent || signQuizLocked) return;
    signQuizLocked = true;
    const { target, options } = signQuizCurrent;
    const chosen = options[idx];
    const ok = chosen.code === target.code;

    if (ok) {
      signQuizStreak += 1;
      if (signQuizStreak > (state.signQuizBest || 0)) {
        state.signQuizBest = signQuizStreak;
      }
    } else {
      signQuizStreak = 0;
    }
    S.recordDailyAnswer(state);
    S.saveState(state);
    syncGlobalChrome();

    $('sign-quiz-score').textContent = `Серія правильних: ${signQuizStreak} (Рекорд: ${state.signQuizBest || 0})`;

    document.querySelectorAll('[data-sign-opt]').forEach((btn, i) => {
      btn.disabled = true;
      if (options[i].code === target.code) btn.classList.add('correct');
      else if (i === idx) btn.classList.add('wrong');
    });

    const exp = $('sign-quiz-explain');
    exp.hidden = false;
    exp.className = `q-explain ${ok ? 'ok' : 'bad'}`;
    $('sign-quiz-fb-head').textContent = ok
      ? `✅ Точно! Знак ${target.code} — «${target.name}»`
      : `❌ Це знак ${target.code} — «${target.name}»`;
    $('sign-quiz-fb-text').textContent = `${target.rule} ${target.trap || ''}`;
    $('sign-quiz-next-btn').hidden = false;
  }

  function toggleSignQuiz() {
    signQuizOpen = !signQuizOpen;
    $('sign-quiz-box').hidden = !signQuizOpen;
    $('signs-atlas-view').hidden = signQuizOpen;
    $('signs-toggle-quiz-btn').textContent = signQuizOpen
      ? '← Повернутися до Атласу знаків'
      : 'Запустити Бліц-квіз по знаках';
    if (signQuizOpen) nextSignQuizQuestion();
  }

  /* ==================== TAB 4: INTERACTIVE TRAFFIC CONTROLLER ==================== */

  function renderControllerScenario() {
    if (!CTRL_SCENARIOS.length) return;
    const sc = CTRL_SCENARIOS[ctrlIdx];
    const chosen = ctrlAnswered[sc.id];

    $('ctrl-scenario-num').textContent = `Ситуація ${ctrlIdx + 1} / ${CTRL_SCENARIOS.length}`;
    $('ctrl-vehicle-badge').textContent = sc.vehicle === 'tram' ? '🚃 Трамвай' : '🚗 Легкове авто';
    $('ctrl-svg-box').innerHTML = window.renderControllerSvg(sc.pose, sc.side, sc.vehicle, {
      reveal: chosen !== undefined,
      allowed: sc.allowed || []
    });
    $('ctrl-caption').textContent = sc.caption;

    $('ctrl-options').innerHTML = sc.options
      .map((opt, idx) => {
        let cls = 'opt-btn';
        if (chosen !== undefined) {
          if (idx === sc.correct) cls += ' correct';
          else if (idx === chosen) cls += ' wrong';
        }
        return `
          <button type="button" class="${cls}" data-ctrl-opt="${idx}" ${chosen !== undefined ? 'disabled' : ''}>
            <span class="opt-key">${LETTERS[idx]}</span>
            <span>${esc(opt)}</span>
          </button>
        `;
      })
      .join('');

    const exp = $('ctrl-explain');
    if (chosen !== undefined) {
      const ok = chosen === sc.correct;
      exp.hidden = false;
      exp.className = `q-explain ${ok ? 'ok' : 'bad'}`;
      $('ctrl-fb-head').textContent = ok
        ? '✅ Правильно! Регулювальник пройдений.'
        : `❌ Неправильно! Вірно: ${sc.options[sc.correct]}`;
      $('ctrl-fb-text').textContent = sc.explanation;
    } else {
      exp.hidden = true;
    }

    $('ctrl-prev-btn').disabled = ctrlIdx <= 0;
    $('ctrl-next-btn').textContent =
      ctrlIdx < CTRL_SCENARIOS.length - 1 ? 'Наступна ситуація →' : 'Почати з 1-ї ситуації ↺';
  }

  function handleControllerAnswer(idx) {
    const sc = CTRL_SCENARIOS[ctrlIdx];
    if (!sc || ctrlAnswered[sc.id] !== undefined) return;
    ctrlAnswered[sc.id] = idx;
    const ok = idx === sc.correct;
    if (ok) {
      if (!Array.isArray(state.controllerPassed)) state.controllerPassed = [];
      if (!state.controllerPassed.includes(sc.id)) {
        state.controllerPassed.push(sc.id);
      }
    }
    S.recordDailyAnswer(state);
    S.saveState(state);
    syncGlobalChrome();
    renderControllerScenario();
  }

  /* ==================== TAB 5: SM-2 FLASHCARDS + GOLDEN CHEATSHEET ==================== */

  function refreshSrsQueue() {
    srsQueue = srsPracticeAll ? SRS_CARDS.slice() : S.getDueSrsCards(state, SRS_CARDS);
    srsCurrentCard = srsQueue[0] || null;
  }

  function renderSrsCard() {
    refreshSrsQueue();
    const scene = $('srs-card-scene');
    const doneBox = $('srs-done-box');
    const rateBar = $('srs-rating-bar');
    const cardEl = $('srs-flip-card');

    if (!srsCurrentCard) {
      scene.hidden = true;
      rateBar.hidden = true;
      doneBox.hidden = false;
      return;
    }

    scene.hidden = false;
    rateBar.hidden = false;
    doneBox.hidden = true;

    srsFlipped = false;
    cardEl.classList.remove('flipped');
    rateBar.classList.remove('ready');

    const rec = S.getCardRecord(state, srsCurrentCard.id);
    $('srs-card-topic').textContent = srsCurrentCard.topic;
    $('srs-card-back-topic').textContent = srsCurrentCard.topic;
    $('srs-card-meta').textContent =
      rec.reps === 0 ? 'Нова картка' : `Повторень: ${rec.reps} · Інтервал ${rec.interval} дн.`;
    $('srs-card-front').textContent = srsCurrentCard.front;
    $('srs-card-back').textContent = srsCurrentCard.back;

    [1, 2, 3, 4].forEach((q) => {
      const days = S.previewNextIntervalDays(rec, q);
      const hint = $(`rate-hint-${q}`);
      if (hint) hint.textContent = S.formatIntervalLabel(days);
    });
  }

  function flipSrsCard() {
    if (!srsCurrentCard) return;
    srsFlipped = !srsFlipped;
    $('srs-flip-card').classList.toggle('flipped', srsFlipped);
    $('srs-rating-bar').classList.toggle('ready', srsFlipped);
  }

  function rateSrsCard(quality) {
    if (!srsCurrentCard || !srsFlipped) return;
    const finishedId = srsCurrentCard.id;
    S.reviewSrsCard(state, finishedId, quality);

    if (srsPracticeAll) {
      srsQueue = srsQueue.filter((c) => c.id !== finishedId);
      if (quality === 1) srsQueue.push(srsCurrentCard);
      srsCurrentCard = srsQueue[0] || null;
      if (!srsCurrentCard) {
        srsPracticeAll = false;
        toast('Усю колоду з 36 карток пройдено!');
      }
    }

    syncGlobalChrome();
    renderSrsCard();
  }

  function renderCheatsheets() {
    $('cheatsheet-grid').innerHTML = CHEATSHEETS.map(
      (sheet) => `
        <article class="cheat-card">
          <h3>${esc(sheet.title)}</h3>
          <ul class="cheat-list">
            ${sheet.items
              .map(
                (it) => `
                  <li>
                    <span class="cheat-num">${esc(it.num)}</span>
                    <span>${esc(it.text)}</span>
                  </li>
                `
              )
              .join('')}
          </ul>
        </article>
      `
    ).join('');
  }

  /* ==================== TAB 6: 60-DAY (8-WEEK) PLAN ==================== */

  function renderPlanWeeks() {
    const doneSet = new Set(state.weeksDone || []);
    $('plan-weeks-grid').innerHTML = PLAN_WEEKS.map((w) => {
      const checked = doneSet.has(w.week);
      return `
        <label class="week-card ${checked ? 'done' : ''}">
          <input type="checkbox" data-week-num="${w.week}" ${checked ? 'checked' : ''} />
          <div>
            <strong>Тиждень ${w.week} (${esc(w.days)}) — ${esc(w.title)}</strong>
            <p>${esc(w.desc)}</p>
            <span class="week-goal">${esc(w.goal)}</span>
          </div>
        </label>
      `;
    }).join('');
  }

  /* ==================== BACKUP / IMPORT / RESET ==================== */

  function exportProgress() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pdr-ukraine-progress-${S.todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Резервну копію прогресу ПДР збережено!');
  }

  function importProgress(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        state = Object.assign(S.defaultState(), parsed);
        S.saveState(state);
        applyTheme(state.theme);
        syncGlobalChrome();
        renderExamHistory();
        renderTopicsStudio();
        renderPlanWeeks();
        renderSrsCard();
        renderPomo();
        toast('Прогрес ПДР успішно відновлено!');
      } catch {
        toast('Помилка читання JSON-файлу бекапу.');
      }
    };
    reader.readAsText(file);
  }

  function resetAllProgress() {
    if (!window.confirm('Скинути весь прогрес підготовки ПДР (іспити, помилки, картки SM-2 та план)?')) return;
    clearExamTimer();
    examSession = null;
    topicAnswered = {};
    ctrlAnswered = {};
    signQuizStreak = 0;
    pomoUnsavedFocusSec = 0;
    stopPomo();
    pomoMode = 'focus';
    pomoSeconds = POMO_FOCUS_SEC;
    pomoSessionArmed = false;
    pomoManualPaused = false;
    pomoIdlePaused = false;
    pomoHasStartedOnce = false;
    state = S.defaultState();
    S.saveState(state);
    applyTheme(state.theme);
    $('exam-active').hidden = true;
    $('exam-result').hidden = true;
    $('exam-lobby').hidden = false;
    syncGlobalChrome();
    renderPomo();
    renderExamHistory();
    renderTopicsStudio();
    renderControllerScenario();
    renderSrsCard();
    renderPlanWeeks();
    toast('Прогрес скинуто. Починаємо підготовку з чистого аркуша!');
  }

  /* ==================== EVENT WIRING ==================== */

  function bindEvents() {
    // Tabs & jumps
    document.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('[data-tab]');
      if (tabBtn) {
        switchTab(tabBtn.dataset.tab);
        return;
      }

      const jumpBtn = e.target.closest('[data-jump]');
      if (jumpBtn) {
        switchTab(jumpBtn.dataset.jump);
        return;
      }

      const ticketBtn = e.target.closest('[data-ticket-i]');
      if (ticketBtn && examSession) {
        examSession.idx = Number(ticketBtn.dataset.ticketI);
        renderExamQuestion();
        return;
      }

      const examOpt = e.target.closest('[data-exam-opt]');
      if (examOpt) {
        handleExamAnswer(Number(examOpt.dataset.examOpt));
        return;
      }

      const modeBtn = e.target.closest('[data-topic-mode]');
      if (modeBtn) {
        topicMode = modeBtn.dataset.topicMode;
        topicIdx = 0;
        topicAnswered = {};
        renderTopicsStudio();
        return;
      }

      const topicBtn = e.target.closest('[data-topic-id]');
      if (topicBtn) {
        topicMode = 'all';
        activeTopicId = topicBtn.dataset.topicId;
        topicIdx = 0;
        topicAnswered = {};
        renderTopicsStudio();
        return;
      }

      const tqOpt = e.target.closest('[data-tq-opt]');
      if (tqOpt) {
        handleTopicAnswer(Number(tqOpt.dataset.tqOpt));
        return;
      }

      const sgBtn = e.target.closest('[data-sign-group]');
      if (sgBtn) {
        activeSignGroup = sgBtn.dataset.signGroup;
        renderSignFilters();
        renderSignsGrid();
        return;
      }

      const signOpt = e.target.closest('[data-sign-opt]');
      if (signOpt) {
        handleSignQuizAnswer(Number(signOpt.dataset.signOpt));
        return;
      }

      const ctrlOpt = e.target.closest('[data-ctrl-opt]');
      if (ctrlOpt) {
        handleControllerAnswer(Number(ctrlOpt.dataset.ctrlOpt));
        return;
      }

      const rateBtn = e.target.closest('[data-rate]');
      if (rateBtn) {
        rateSrsCard(Number(rateBtn.dataset.rate));
      }
    });

    // Plan checkboxes
    $('plan-weeks-grid').addEventListener('change', (e) => {
      const cb = e.target.closest('[data-week-num]');
      if (!cb) return;
      const num = Number(cb.dataset.weekNum);
      if (!Array.isArray(state.weeksDone)) state.weeksDone = [];
      if (cb.checked) {
        if (!state.weeksDone.includes(num)) state.weeksDone.push(num);
      } else {
        state.weeksDone = state.weeksDone.filter((n) => n !== num);
      }
      S.touchStudyDay(state);
      S.saveState(state);
      renderPlanWeeks();
      syncGlobalChrome();
    });

    // Exam controls + Smart Drill + Coach
    $('start-exam-btn').addEventListener('click', startExam);
    $('start-smart-btn').addEventListener('click', () => {
      topicMode = 'smart';
      topicIdx = 0;
      topicAnswered = {};
      switchTab('topics');
    });
    const quickTrapsBtn = $('quick-traps-btn');
    if (quickTrapsBtn) {
      quickTrapsBtn.addEventListener('click', () => {
        topicMode = 'traps';
        topicIdx = 0;
        topicAnswered = {};
        switchTab('topics');
      });
    }
    const kpiMistakesCard = $('kpi-mistakes-card');
    if (kpiMistakesCard) {
      kpiMistakesCard.addEventListener('click', () => {
        topicMode = 'mistakes';
        topicIdx = 0;
        topicAnswered = {};
        switchTab('topics');
      });
    }
    $('smart-coach-btn').addEventListener('click', () => {
      if (typeof smartCoachAction === 'function') smartCoachAction();
    });
    $('exam-retry-btn').addEventListener('click', startExam);

    // Lightbox zoom for road diagrams & official signs
    ['exam-visual', 'tq-visual', 'ctrl-svg-box'].forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener('click', () => {
          const media = el.querySelector('.ctrl-real-photo, .real-scene-photo, .real-sign-img, svg, img');
          if (media) openLightbox(media.outerHTML);
        });
      }
    });
    $('signs-grid').addEventListener('click', (e) => {
      const slot = e.target.closest('.sign-svg-slot');
      if (!slot) return;
      const media = slot.querySelector('img, svg');
      if (media) openLightbox(media.outerHTML);
    });
    $('lightbox-close').addEventListener('click', closeLightbox);
    $('visual-lightbox').addEventListener('click', (e) => {
      if (e.target === $('visual-lightbox')) closeLightbox();
    });
    $('exam-next-btn').addEventListener('click', advanceExam);
    $('exam-skip-btn').addEventListener('click', advanceExam);
    $('exam-abort-btn').addEventListener('click', () => {
      if (window.confirm('Завершити поточний іспит достроково та підрахувати результат?')) {
        finishExam('abort');
      }
    });
    $('exam-review-mistakes-btn').addEventListener('click', () => {
      topicMode = 'mistakes';
      topicIdx = 0;
      topicAnswered = {};
      switchTab('topics');
    });

    // Topic navigation
    $('tq-prev-btn').addEventListener('click', () => {
      if (topicIdx > 0) {
        topicIdx -= 1;
        renderTopicQuestion();
      }
    });
    $('tq-next-btn').addEventListener('click', () => {
      if (!topicList.length) return;
      if (topicIdx < topicList.length - 1) {
        topicIdx += 1;
      } else {
        topicIdx = 0;
        topicAnswered = {};
        if (topicMode === 'mistakes') buildTopicQueue();
      }
      renderTopicQuestion();
    });

    // Signs blitz quiz & search
    $('signs-toggle-quiz-btn').addEventListener('click', toggleSignQuiz);
    $('sign-quiz-next-btn').addEventListener('click', nextSignQuizQuestion);
    const signSearchEl = $('sign-search-input');
    if (signSearchEl) {
      signSearchEl.addEventListener('input', (e) => {
        signSearchQuery = String(e.target.value || '').trim();
        renderSignsGrid();
      });
    }

    // Controller nav
    $('ctrl-prev-btn').addEventListener('click', () => {
      if (ctrlIdx > 0) {
        ctrlIdx -= 1;
        renderControllerScenario();
      }
    });
    $('ctrl-next-btn').addEventListener('click', () => {
      if (ctrlIdx < CTRL_SCENARIOS.length - 1) {
        ctrlIdx += 1;
      } else {
        ctrlIdx = 0;
        ctrlAnswered = {};
      }
      renderControllerScenario();
    });

    // SRS flashcards
    $('srs-flip-card').addEventListener('click', flipSrsCard);
    $('srs-flip-card').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flipSrsCard();
      }
    });
    $('srs-practice-all-btn').addEventListener('click', () => {
      srsPracticeAll = true;
      renderSrsCard();
    });

    // Theme & Backup
    $('theme-toggle-btn').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
    $('mobile-theme-btn').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
    $('export-btn').addEventListener('click', exportProgress);
    $('import-input').addEventListener('change', (e) => {
      importProgress(e.target.files && e.target.files[0]);
      e.target.value = '';
    });
    $('reset-btn').addEventListener('click', resetAllProgress);

    // Pomodoro controls + smart 30s idle auto-pause & activity auto-resume (only after user starts Focus!)
    $('pomo-toggle-btn').addEventListener('click', togglePomo);
    $('pomo-tab-focus').addEventListener('click', () => switchPomoMode('focus'));
    $('pomo-tab-break').addEventListener('click', () => switchPomoMode('break'));
    $('pomo-reset-btn').addEventListener('click', resetPomo);
    const mobFocusBtn = $('mobile-focus-btn');
    const mobFocusClose = $('mobile-focus-close');
    const mobFocusSheet = $('mobile-focus-sheet');
    if (mobFocusBtn) mobFocusBtn.addEventListener('click', openMobileFocusSheet);
    if (mobFocusClose) mobFocusClose.addEventListener('click', closeMobileFocusSheet);
    if (mobFocusSheet) {
      mobFocusSheet.addEventListener('click', (e) => {
        if (e.target === mobFocusSheet) closeMobileFocusSheet();
      });
    }
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) closeMobileFocusSheet();
    });

    ['mousemove', 'pointerdown', 'mousedown', 'keydown', 'wheel', 'touchstart'].forEach((evt) => {
      window.addEventListener(evt, recordUserActivity, { passive: true });
    });
    window.addEventListener('scroll', recordUserActivity, { passive: true, capture: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && pomoMode === 'focus' && pomoRunning) {
        pausePomoForIdle();
      }
    });
    window.addEventListener('beforeunload', flushFocusSeconds);

    // Global keyboard shortcuts (1-4 answer, Enter/ArrowRight next, Space flip SRS, Esc lightbox)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeMobileFocusSheet();
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (state.activeTab === 'memory' && srsCurrentCard) {
        if (e.code === 'Space') {
          e.preventDefault();
          flipSrsCard();
        } else if (srsFlipped && ['1', '2', '3', '4'].includes(e.key)) {
          e.preventDefault();
          rateSrsCard(Number(e.key));
        }
        return;
      }

      const numIdx = ['1', '2', '3', '4', '5'].indexOf(e.key);
      if (numIdx !== -1) {
        if (state.activeTab === 'exam' && examSession && !examSession.finished) {
          handleExamAnswer(numIdx);
        } else if (state.activeTab === 'topics') {
          handleTopicAnswer(numIdx);
        } else if (state.activeTab === 'controller') {
          if (numIdx < 4) handleControllerAnswer(numIdx);
        } else if (state.activeTab === 'signs' && signQuizOpen) {
          if (numIdx < 4) handleSignQuizAnswer(numIdx);
        }
        return;
      }

      if (e.key === 'Enter' || e.key === 'ArrowRight') {
        if (state.activeTab === 'exam' && examSession && examSession.answers[examSession.idx] !== null) {
          advanceExam();
        } else if (state.activeTab === 'topics' && topicList.length && topicAnswered[topicList[topicIdx].id] !== undefined) {
          $('tq-next-btn').click();
        } else if (state.activeTab === 'controller' && CTRL_SCENARIOS[ctrlIdx] && ctrlAnswered[CTRL_SCENARIOS[ctrlIdx].id] !== undefined) {
          $('ctrl-next-btn').click();
        } else if (state.activeTab === 'signs' && signQuizOpen && signQuizLocked) {
          nextSignQuizQuestion();
        }
      }
    });
  }

  /* ==================== INIT ==================== */

  function init() {
    applyTheme(state.theme);
    renderPomo();
    renderExamHistory();
    renderTopicsStudio();
    renderSignFilters();
    renderSignsGrid();
    renderControllerScenario();
    renderCheatsheets();
    renderSrsCard();
    renderPlanWeeks();
    syncGlobalChrome();
    bindEvents();
    switchTab(state.activeTab || 'exam');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
