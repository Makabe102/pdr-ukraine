/**
 * ПДР України 2026 — Векторна графіка ДСТУ 4100:2021:
 * 1) 45 офіційних дорожніх знаків України (усі 7 груп)
 * 2) Схеми дорожніх ситуацій для тестів (перехрестя, коло, трамвай, розмітка, залізниця, медицина)
 * 3) Інтерактивний SVG-генератор поз Регулювальника (ПДР п. 8.8)
 */
(function () {
  /* ==================== SVG SHAPE HELPERS (ДСТУ 4100:2021) ==================== */

  function tri(inner) {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img">
      <path d="M50 7 L95 88 Q97 92 92 92 L8 92 Q3 92 5 88 Z" fill="#ffffff" stroke="#0f172a" stroke-opacity="0.18" stroke-width="1.5"/>
      <path d="M50 11 L91 86 Q93 89 89 89 L11 89 Q7 89 9 86 Z" fill="#ffffff" stroke="#dc2626" stroke-width="8" stroke-linejoin="round"/>
      ${inner}
    </svg>`;
  }

  function forbid(inner, bg = '#ffffff') {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img">
      <circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#0f172a" stroke-opacity="0.18" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="41" fill="${bg}" stroke="#dc2626" stroke-width="9"/>
      ${inner}
    </svg>`;
  }

  function mand(inner) {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img">
      <circle cx="50" cy="50" r="46" fill="#1d4ed8" stroke="#0f172a" stroke-opacity="0.16" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="42" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.6"/>
      ${inner}
    </svg>`;
  }

  function infoBox(inner, fill = '#1d4ed8') {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect x="4" y="4" width="92" height="92" rx="12" fill="${fill}" stroke="#0f172a" stroke-opacity="0.18" stroke-width="1.5"/>
      <rect x="8.5" y="8.5" width="83" height="83" rx="8.5" fill="${fill}" stroke="#ffffff" stroke-width="2.4"/>
      ${inner}
    </svg>`;
  }

  function serviceBox(inner) {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect x="10" y="6" width="80" height="88" rx="9" fill="#1d4ed8"/>
      <rect x="20" y="16" width="60" height="54" rx="5" fill="#ffffff"/>
      ${inner}
    </svg>`;
  }

  function plateBox(inner) {
    return `<svg viewBox="0 0 120 74" xmlns="http://www.w3.org/2000/svg" role="img">
      <rect x="4" y="4" width="112" height="66" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
      ${inner}
    </svg>`;
  }

  /* ==================== 45 OFFICIAL UKRAINIAN ROAD SIGNS ==================== */

  window.PDR_SIGN_GROUPS = [
    { id: 'all', label: 'Усі 45 знаків' },
    { id: '1', label: '1 · Попереджувальні' },
    { id: '2', label: '2 · Пріоритету' },
    { id: '3', label: '3 · Заборонні' },
    { id: '4', label: '4 · Наказові' },
    { id: '5', label: '5 · Інформаційно-вказівні' },
    { id: '6', label: '6 · Сервісу' },
    { id: '7', label: '7 · Таблички' }
  ];

  window.PDR_SIGNS = [
    // ГРУПА 1: ПОПЕРЕДЖУВАЛЬНІ (8)
    {
      code: '1.1',
      group: '1',
      name: 'Небезпечний поворот праворуч',
      rule: 'Попереджає про заокруглення дороги радіусом <500 м поза містом або з обмеженою оглядовістю. Встановлюється за 50–100 м у місті та за 150–300 м поза містом.',
      trap: 'Пастка МВС: поза містом стоїть за 150–300 м (а не за 50 м!).',
      svg: tri('<path d="M38 78 V52 Q38 40 50 40 H62" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><path d="M56 31 L70 40 L56 49 Z" fill="#0f172a"/>')
    },
    {
      code: '1.11',
      group: '1',
      name: 'Пагорб (Нерівна дорога / лежачий поліцейський)',
      rule: 'Попереджає про штучну нерівність («лежачий поліцейський») або бугор на проїзній частині. Потрібно завчасно знизити швидкість.',
      trap: 'Не плутати з 1.10 (нерівна дорога — два горбки) та 1.12 (вибоїна — яма).',
      svg: tri('<path d="M22 76 H34 Q50 52 66 76 H78" fill="#0f172a"/>')
    },
    {
      code: '1.21',
      group: '1',
      name: 'Перехрещення рівнозначних доріг',
      rule: 'Попереджає про наближення до нерегульованого перехрестя рівнозначних доріг, де діє правило «перешкоди праворуч».',
      trap: 'На такому перехресті трамвай завжди має перевагу незалежно від напрямку!',
      svg: tri('<path d="M35 45 L65 75 M65 45 L35 75" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>')
    },
    {
      code: '1.22',
      group: '1',
      name: 'Перехрещення з другорядною дорогою',
      rule: 'Ви їдете ГОЛОВНОЮ дорогою, яка перетинається з другорядною. Поза населеним пунктом встановлюється за 150–300 м.',
      trap: 'Це попереджувальний знак (трикутник), але він підтверджує ваш пріоритет на найближчому перехресті.',
      svg: tri('<path d="M50 34 V80" stroke="#0f172a" stroke-width="9" stroke-linecap="round"/><path d="M32 58 H68" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>')
    },
    {
      code: '1.28',
      group: '1',
      name: 'Залізничний переїзд без шлагбаума',
      rule: 'Попереджає про наближення до залізничного переїзду, не обладнаного шлагбаумом. Поза містом дублюється!',
      trap: 'Зображено паровоз (без шлагбаума), тоді як парканчик — це 1.27 (зі шлагбаумом).',
      svg: tri('<circle cx="38" cy="40" r="4" fill="#475569"/><circle cx="46" cy="36" r="3" fill="#475569"/><path d="M32 54 H52 V45 H66 V72 H30 V59 L25 65 V54 Z" fill="#0f172a"/><rect x="35" y="44" width="6" height="10" fill="#0f172a"/><rect x="55" y="48" width="8" height="8" rx="1" fill="#ffffff"/><circle cx="37" cy="75" r="4.5" fill="#0f172a"/><circle cx="49" cy="75" r="4.5" fill="#0f172a"/><circle cx="61" cy="75" r="4.5" fill="#0f172a"/>')
    },
    {
      code: '1.32',
      group: '1',
      name: 'Пішохідний перехід (попереджувальний)',
      rule: 'Попереджає про наближення до нерегульованого пішохідного переходу (50–100 м у місті, 150–300 м поза містом).',
      trap: 'Сам перехід позначає синій квадрат 5.38.1, а трикутник 1.32 лише ПОПЕРЕДЖАЄ заздалегідь!',
      svg: tri('<circle cx="51" cy="41" r="5" fill="#0f172a"/><path d="M50 47 L46 61 L38 75 M46 61 L58 75 M43 52 L59 56" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/><path d="M26 80 H38 M44 80 H56 M62 80 H74" stroke="#0f172a" stroke-width="3.5"/>')
    },
    {
      code: '1.33',
      group: '1',
      name: 'Діти',
      rule: 'Ділянка дороги, де можлива поява дітей (школа, дитсадок, табір). Обов’язково повторюється!',
      trap: 'У населеному пункті знак 1.33 завжди ДУБЛЮЄТЬСЯ (другий стоїть за 50 м).',
      svg: tri('<circle cx="42" cy="45" r="4.5" fill="#0f172a"/><path d="M42 50 V66 L35 78 M42 66 L48 78 M35 56 L49 54" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="50" r="4" fill="#0f172a"/><path d="M60 55 V68 L54 78 M60 68 L66 78 M54 60 L66 58" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>')
    },
    {
      code: '1.39',
      group: '1',
      name: 'Аварійно небезпечна ділянка (Інша небезпека)',
      rule: 'Позначає місце концентрації ДТП або небезпеку, для якої немає окремого знака. Часто доповнюється табличками.',
      trap: 'Уважно знижуйте швидкість — позаду цього знака можуть бути приховані виїзди чи різка зміна покриття.',
      svg: tri('<rect x="46" y="34" width="8" height="29" rx="4" fill="#0f172a"/><circle cx="50" cy="74" r="5" fill="#0f172a"/>')
    },

    // ГРУПА 2: ПРІОРИТЕТУ (6)
    {
      code: '2.1',
      group: '2',
      name: 'Дати дорогу',
      rule: 'Водій повинен дати дорогу ТЗ, що наближаються по дорозі, яка перетинається, або по головній дорозі (з табличкою 7.8).',
      trap: 'Обов’язково зупинятися перед 2.1 НЕ потрібно, якщо ви нікому не створюєте перешкод!',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M10 14 L90 14 L50 88 Z" fill="#ffffff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/></svg>`
    },
    {
      code: '2.2',
      group: '2',
      name: 'Проїзд без зупинки заборонено (STOP)',
      rule: 'Забороняється проїзд без ПОВНОЇ зупинки перед розміткою «Стоп-лінія», а за її відсутності — перед краєм перехрещуваної проїзної частини.',
      trap: 'Єдиний восьмикутний знак — щоб його впізнавали навіть зі звороту чи під снігом! Зупинка обов’язкова навіть на порожній дорозі.',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="30,8 70,8 92,30 92,70 70,92 30,92 8,70 8,30" fill="#dc2626" stroke="#ffffff" stroke-width="4"/><text x="50" y="59" text-anchor="middle" fill="#ffffff" font-family="Rubik, sans-serif" font-weight="800" font-size="25">STOP</text></svg>`
    },
    {
      code: '2.3',
      group: '2',
      name: 'Головна дорога',
      rule: 'Надає право першочергового проїзду нерегульованих перехресть. Діє до знака 2.4 «Кінець головної дороги».',
      trap: 'Якщо на перехресті працює світлофор або регулювальник — знак 2.3 НЕ діє!',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,6 94,50 50,94 6,50" fill="#ffffff" stroke="#0f172a" stroke-width="4"/><polygon points="50,20 80,50 50,80 20,50" fill="#facc15" stroke="#0f172a" stroke-width="2"/></svg>`
    },
    {
      code: '2.4',
      group: '2',
      name: 'Кінець головної дороги',
      rule: 'Скасовує право першочергового проїзду нерегульованих перехресть.',
      trap: 'Після 2.4 шукайте інші знаки пріоритету або готуйтесь до перехрестя рівнозначних доріг.',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,6 94,50 50,94 6,50" fill="#ffffff" stroke="#0f172a" stroke-width="4"/><polygon points="50,20 80,50 50,80 20,50" fill="#facc15"/><path d="M26 74 L74 26 M20 68 L68 20 M32 80 L80 32" stroke="#0f172a" stroke-width="4"/></svg>`
    },
    {
      code: '2.5',
      group: '2',
      name: 'Перевага зустрічного руху',
      rule: 'Забороняється в’їзд на вузьку ділянку дороги, якщо це може утруднити зустрічний рух. Водій має дати дорогу зустрічним.',
      trap: 'Запам’ятай: ЧЕРВОНА стрілка вгору (твій напрямок у круглому знаку) = ТИ поступаєшся!',
      svg: forbid('<path d="M36 28 V64" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/><path d="M25 56 L36 74 L47 56 Z" fill="#0f172a"/><path d="M64 72 V36" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/><path d="M53 44 L64 26 L75 44 Z" fill="#dc2626"/>')
    },
    {
      code: '2.6',
      group: '2',
      name: 'Перевага перед зустрічним рухом',
      rule: 'Вузька ділянка дороги, під час руху якою ви маєте перевагу перед зустрічними транспортними засобами.',
      trap: 'Синій квадрат і БІЛА товста стрілка вперед = перевага У ВАС!',
      svg: infoBox('<path d="M36 28 V66" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/><path d="M27 58 L36 73 L45 58 Z" fill="#dc2626"/><path d="M64 72 V34" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/><path d="M53 42 L64 25 L75 42 Z" fill="#ffffff"/>')
    },

    // ГРУПА 3: ЗАБОРОННІ (9)
    {
      code: '3.1',
      group: '3',
      name: 'Рух заборонено',
      rule: 'Забороняє рух усіх ТЗ. НЕ поширюється на маршрутні ТЗ, водіїв із інвалідністю та авто громадян, які живуть або працюють у цій зоні.',
      trap: 'Головна відмінність від 3.21 («Цеглина»): під 3.1 жителі й працівники зони можуть заїхати!',
      svg: forbid('')
    },
    {
      code: '3.21',
      group: '3',
      name: 'В’їзд заборонено («Цеглина»)',
      rule: 'Забороняє в’їзд усіх ТЗ з цього напрямку (зустрічна одностороння, смуга МТС). Не діє лише на маршрутні ТЗ, що рухаються за встановленим маршрутом.',
      trap: 'На відміну від 3.1, мешканці чи люди з інвалідністю НЕ мають права заїжджати під «цеглину»!',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="44" fill="#dc2626"/><rect x="18" y="41" width="64" height="18" rx="3" fill="#ffffff"/></svg>`
    },
    {
      code: '3.23',
      group: '3',
      name: 'Поворот ліворуч заборонено',
      rule: 'Забороняє ТІЛЬКИ поворот ліворуч на найближчому перехрещенні проїзних частин.',
      trap: 'Улюблена пастка МВС: знак 3.23 НЕ забороняє РОЗВОРОТ!',
      svg: forbid('<path d="M58 74 V46 H34" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 36 L25 46 L40 56 Z" fill="#0f172a"/><line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="8"/>')
    },
    {
      code: '3.24',
      group: '3',
      name: 'Розворот заборонено',
      rule: 'Забороняє ТІЛЬКИ розворот.',
      trap: 'Навпаки від 3.23: знак 3.24 НЕ забороняє поворот ЛІВОРУЧ!',
      svg: forbid('<path d="M62 74 V42 A14 14 0 0 0 34 42 V58" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/><path d="M25 53 L34 68 L43 53 Z" fill="#0f172a"/><line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="8"/>')
    },
    {
      code: '3.25',
      group: '3',
      name: 'Обгін заборонено',
      rule: 'Забороняє обгін усіх ТЗ, КРІМ поодиноких, що рухаються зі швидкістю менше 30 км/год! Діє до найближчого перехрестя або знака 3.26/3.42.',
      trap: 'Поодинокий трактор чи мопед, що їде <30 км/год, обігнати під 3.25 ДОЗВОЛЕНО!',
      svg: forbid('<path d="M20 56 V48 L24 39 H40 L44 48 V56 H41 V62 H36 V56 H28 V62 H23 V56 Z" fill="#dc2626"/><rect x="25" y="42" width="14" height="6" rx="1" fill="#ffffff"/><path d="M56 56 V48 L60 39 H76 L80 48 V56 H77 V62 H72 V56 H64 V62 H59 V56 Z" fill="#0f172a"/><rect x="61" y="42" width="14" height="6" rx="1" fill="#ffffff"/>')
    },
    {
      code: '3.29',
      group: '3',
      name: 'Обмеження максимальної швидкості (50)',
      rule: 'Забороняє рух зі швидкістю, більшою ніж зазначена на знаку. Діє до найближчого перехрестя, кінця населеного пункту або знака 3.30/3.42.',
      trap: 'Виїзд із двору чи АЗС НЕ є перехрестям і НЕ скасовує дію знака 3.29!',
      svg: forbid('<text x="50" y="61" text-anchor="middle" fill="#0f172a" font-family="Rubik, sans-serif" font-weight="800" font-size="34">50</text>')
    },
    {
      code: '3.34',
      group: '3',
      name: 'Зупинку заборонено',
      rule: 'Забороняє і зупинку, і стоянку на тому боці дороги, де встановлено знак (до найближчого перехрестя). Не діє лише на таксі під час посадки/висадки або маршрутні ТЗ на зупинках.',
      trap: 'Хрестик (X) = заборонено ВСЕ (і зупинку, і стоянку)!',
      svg: forbid('<line x1="21" y1="21" x2="79" y2="79" stroke="#dc2626" stroke-width="9"/><line x1="79" y1="21" x2="21" y2="79" stroke="#dc2626" stroke-width="9"/>', '#1d4ed8')
    },
    {
      code: '3.35',
      group: '3',
      name: 'Стоянку заборонено',
      rule: 'Забороняє стоянку (>5 хв), але ДОЗВОЛЯЄ зупинку (до 5 хв або для посадки/висадки пасажирів). Не поширюється на таксі з увімкненим таксометром і водіїв з інвалідністю.',
      trap: 'Одна риска (/) = стоянка заборонена, але висадити пасажира МОЖНА!',
      svg: forbid('<line x1="21" y1="21" x2="79" y2="79" stroke="#dc2626" stroke-width="9"/>', '#1d4ed8')
    },
    {
      code: '3.42',
      group: '3',
      name: 'Кінець усіх заборон і обмежень',
      rule: 'Одночасно скасовує дію знаків обмеження швидкості, обгону, зупинки/стоянки та звукового сигналу.',
      trap: 'Знак 3.42 скасовує лише локальні обмеження, але НЕ скасовує базові ліміти ПДР (50/90)!',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="43" fill="#ffffff" stroke="#0f172a" stroke-width="4"/><path d="M24 76 L76 24 M19 69 L69 19 M31 81 L81 31" stroke="#0f172a" stroke-width="5"/></svg>`
    },

    // ГРУПА 4: НАКАЗОВІ (6)
    {
      code: '4.1',
      group: '4',
      name: 'Рух прямо',
      rule: 'Дозволяє рух лише прямо. Якщо стоїть перед перехрестям — діє лише на перше перехрещення. Якщо НА ПОЧАТКУ ділянки дороги (за перехрестям) — діє до наступного перехрестя, але ДОЗВОЛЯЄ поворот праворуч у двори!',
      trap: 'ТОП-пастка МВС: встановлений за перехрестям 4.1 НЕ забороняє поворот праворуч у двір!',
      svg: mand('<path d="M50 76 V30" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/><path d="M36 39 L50 20 L64 39 Z" fill="#ffffff"/>')
    },
    {
      code: '4.2',
      group: '4',
      name: 'Рух праворуч',
      rule: 'Дозволяє рух лише праворуч на найближчому перехрещенні проїзних частин. Не поширюється на маршрутні ТЗ.',
      trap: 'Діє тільки на найближче перехрещення, перед яким встановлений.',
      svg: mand('<path d="M36 74 V46 H66" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 34 L79 46 L60 58 Z" fill="#ffffff"/>')
    },
    {
      code: '4.4',
      group: '4',
      name: 'Рух прямо або праворуч',
      rule: 'Дозволяє рух лише прямо або праворуч (ліворуч і розворот заборонені).',
      trap: 'Синій круг наказує ТІЛЬКИ те, що намальовано білими стрілками.',
      svg: mand('<path d="M40 76 V30 M40 52 H66" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/><path d="M30 36 L40 20 L50 36 Z" fill="#ffffff"/><path d="M62 42 L78 52 L62 62 Z" fill="#ffffff"/>')
    },
    {
      code: '4.7',
      group: '4',
      name: 'Об’їзд перешкоди з правого боку',
      rule: 'Об’їзд острівця безпеки або перешкоди дозволяється ЛИШЕ з правого боку.',
      trap: 'Не плутати зі знаком 4.2 (поворот праворуч): стрілка 4.7 нахилена вниз під 45°.',
      svg: mand('<path d="M30 30 L68 68" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/><path d="M53 72 L74 74 L72 53 Z" fill="#ffffff"/>')
    },
    {
      code: '4.10',
      group: '4',
      name: 'Круговий рух',
      rule: 'Вимагає об’їзду клумби/острівця проти годинникової стрілки. В Україні за законом ПЕРЕВАГУ мають ТЗ, які ВЖЕ рухаються по колу!',
      trap: 'Заїжджати на коло можна з будь-якої смуги, але поступаючись тим, хто вже на колі.',
      svg: mand('<path d="M40 27 A24 24 0 0 1 73 42" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/><path d="M42 19 L29 29 L45 34 Z" fill="#ffffff"/><path d="M72 60 A24 24 0 0 1 39 72" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/><path d="M79 58 L71 44 L63 59 Z" fill="#ffffff"/><path d="M28 56 A24 24 0 0 1 33 34" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round"/><path d="M24 63 L41 72 L36 55 Z" fill="#ffffff"/>')
    },
    {
      code: '4.14',
      group: '4',
      name: 'Доріжка для велосипедистів',
      rule: 'Рух дозволено лише на велосипедах. Іншим ТЗ (авто, мопедам) рух і зупинка на ній заборонені.',
      trap: 'Пішоходи можуть іти велодоріжкою лише за відсутності тротуару чи пішохідної доріжки.',
      svg: mand('<circle cx="34" cy="62" r="11" fill="none" stroke="#ffffff" stroke-width="4.5"/><circle cx="66" cy="62" r="11" fill="none" stroke="#ffffff" stroke-width="4.5"/><path d="M34 62 L46 42 H60 L66 62 M46 42 L54 62 H34" fill="none" stroke="#ffffff" stroke-width="4"/>')
    },

    // ГРУПА 5: ІНФОРМАЦІЙНО-ВКАЗІВНІ (9)
    {
      code: '5.1',
      group: '5',
      name: 'Автомагістраль (до 130 км/год)',
      rule: 'Початок дороги зі спеціальним режимом (зелений фон): макс. швидкість для легкових — 130 км/год; заборонено задній хід, розворот, навчальну їзду, рух ТЗ <40 км/год та зупинку поза спецмайданчиками.',
      trap: 'Зелений фон = Автомагістраль (130 км/год). Синій 5.3 = Дорога для авто (110 км/год).',
      svg: infoBox('<path d="M22 82 L38 22 H46 L42 82 Z M78 82 L62 22 H54 L58 82 Z" fill="#ffffff"/><rect x="16" y="42" width="68" height="9" fill="#ffffff"/>', '#059669')
    },
    {
      code: '5.3',
      group: '5',
      name: 'Дорога для автомобілів (до 110 км/год)',
      rule: 'Дорога лише для авто, автобусів і мотоциклів. За наявності розділювальної смуги макс. швидкість — 110 км/год.',
      trap: 'Діють майже ті самі заборони, що й на автомагістралі (задній хід, навчальна їзда, <40 км/год).',
      svg: infoBox('<rect x="26" y="46" width="48" height="22" rx="6" fill="#ffffff"/><path d="M33 46 L40 32 H60 L67 46 Z" fill="#ffffff"/><circle cx="37" cy="69" r="6" fill="#1d4ed8"/><circle cx="63" cy="69" r="6" fill="#1d4ed8"/>')
    },
    {
      code: '5.5',
      group: '5',
      name: 'Дорога з одностороннім рухом',
      rule: 'По всій ширині дороги рух здійснюється в одному напрямку. Дозволяється зупинка і стоянка як з правого, так і з лівого боку (у місті)!',
      trap: 'Задній хід на односторонній дорозі НЕ заборонений (якщо це безпечно і не на перехресті/переході), а розворот — заборонений!',
      svg: infoBox('<path d="M50 78 V32" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/><path d="M33 40 L50 18 L67 40 Z" fill="#ffffff"/>')
    },
    {
      code: '5.16',
      group: '5',
      name: 'Напрямки руху по смугах',
      rule: 'Показує кількість смуг на перехресті і дозволені напрямки руху по кожній із них.',
      trap: 'Знак, що дозволяє поворот ЛІВОРУЧ із крайньої лівої смуги, автоматично дозволяє і РОЗВОРОТ із цієї смуги!',
      svg: infoBox('<path d="M28 78 V34 M50 78 V34 M72 78 V46 H81" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/><path d="M22 38 L28 24 L34 38 Z M44 38 L50 24 L56 38 Z" fill="#ffffff"/><path d="M28 48 H19" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/><path d="M22 42 L12 48 L22 54 Z M78 40 L88 46 L78 52 Z" fill="#ffffff"/>')
    },
    {
      code: '5.31',
      group: '5',
      name: 'Житлова зона (5.34 за ДСТУ 4100:2021 · до 20 км/год)',
      rule: 'Максимальна швидкість 20 км/год! Пішоходи мають перевагу по всій ширині дороги. Заборонено транзитний рух, навчальну їзду та стоянку з працюючим двигуном.',
      trap: 'При виїзді з житлової зони водій ЗАВЖДИ поступається дорогу всім учасникам руху.',
      svg: infoBox('<path d="M22 44 L36 30 L50 44 V70 H22 Z" fill="#ffffff"/><circle cx="67" cy="40" r="6" fill="#ffffff"/><path d="M67 48 V66 L60 76 M67 66 L74 76" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>')
    },
    {
      code: '5.38.1',
      group: '5',
      name: 'Пішохідний перехід',
      rule: 'Позначає безпосереднє місце переходу проїзної частини пішоходами. Зупинка ближче 10 м з обох боків заборонена!',
      trap: 'Не плутати з попереджувальним трикутником 1.32!',
      svg: infoBox('<polygon points="50,18 82,78 18,78" fill="#ffffff"/><circle cx="51" cy="41" r="4.5" fill="#0f172a"/><path d="M50 47 L46 60 L39 72 M46 60 L57 72" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>')
    },
    {
      code: '5.42.1',
      group: '5',
      name: 'Місце для стоянки (Паркування)',
      rule: 'Позначає спеціально відведені майданчики та місця для стоянки ТЗ. Спосіб постановки авто уточнюється табличками 7.6.1–7.6.5.',
      trap: 'Якщо під знаком P є табличка зі способом заїзду на тротуар — вона стосується лише легкових авто й мотоциклів!',
      svg: infoBox('<text x="50" y="70" text-anchor="middle" fill="#ffffff" font-family="Rubik, sans-serif" font-weight="800" font-size="58">P</text>')
    },
    {
      code: '5.45',
      group: '5',
      name: 'Початок населеного пункту (5.49 за ДСТУ 2021 · БІЛИЙ = 50 км/год)',
      rule: 'Вводить дію вимог ПДР для населеного пункту: максимальна швидкість знижується до 50 км/год, дозволена стоянка зліва на двосмугових дорогах тощо.',
      trap: 'БІЛИЙ фон = 50 км/год! СИНІЙ фон (5.47) = траса, 90 км/год!',
      svg: `<svg viewBox="0 0 120 74" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="112" height="58" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="4"/><text x="60" y="45" text-anchor="middle" fill="#0f172a" font-family="Rubik, sans-serif" font-weight="800" font-size="22">КИЇВ</text></svg>`
    },
    {
      code: '5.47',
      group: '5',
      name: 'Початок населеного пункту (5.51 за ДСТУ 2021 · СИНІЙ = 90 км/год)',
      rule: 'Інформує про назву населеного пункту, але на ЦІЙ дорозі вимоги для населених пунктів (ліміт 50 км/год) НЕ діють — можна їхати до 90 км/год!',
      trap: 'Одна з найчастіших питань-пасток в іспиті МВС!',
      svg: `<svg viewBox="0 0 120 74" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="112" height="58" rx="8" fill="#1d4ed8" stroke="#ffffff" stroke-width="3"/><text x="60" y="45" text-anchor="middle" fill="#ffffff" font-family="Rubik, sans-serif" font-weight="800" font-size="20">ЛЬВІВ</text></svg>`
    },

    // ГРУПА 6: СЕРВІСУ (3)
    {
      code: '6.1',
      group: '6',
      name: 'Пункт першої медичної допомоги',
      rule: 'Інформує про розташування медичного пункту (червоний хрест на білому фоні в синій рамці).',
      trap: 'Не плутати з 6.2 «Лікарня» (там зображено ліжко + хрест).',
      svg: serviceBox('<rect x="44" y="25" width="12" height="36" fill="#dc2626"/><rect x="32" y="37" width="36" height="12" fill="#dc2626"/>')
    },
    {
      code: '6.7.1',
      group: '6',
      name: 'Автозаправна станція (АЗС)',
      rule: 'Інформує про наближення до автозаправної станції.',
      trap: 'Синій знак — традиційне паливо, зелений/комбінований — електрозарядка або газ.',
      svg: serviceBox('<rect x="33" y="26" width="24" height="36" rx="3" fill="#0f172a"/><rect x="37" y="30" width="16" height="12" fill="#ffffff"/><path d="M57 36 H65 V56 Q65 62 60 62" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>')
    },
    {
      code: '6.15',
      group: '6',
      name: 'Місце відпочинку',
      rule: 'Позначає облаштований майданчик для відпочинку водіїв (єдине місце на автомагістралі, де дозволена тривала стоянка!).',
      trap: 'На автомагістралі зупинка дозволена ТІЛЬКИ під знаками 5.42.1 (P) або 6.15.',
      svg: serviceBox('<path d="M36 62 V42 M26 44 L36 26 L46 44 Z M54 62 V48 H70 V62 M50 48 H74" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>')
    },

    // ГРУПА 7: ТАБЛИЧКИ (4)
    {
      code: '7.1.1',
      group: '7',
      name: 'Відстань до об’єкта (300 м)',
      rule: 'Вказує відстань від знака до початку небезпечної ділянки або місця введення обмеження (без стрілок!).',
      trap: 'Без стрілок = ЧЕРЕЗ 300 м почнеться дія. Зі стрілками ↑ 100 м ↑ (7.2.1) = ПРОТЯЖНІСТЬ зони дії!',
      svg: plateBox('<text x="60" y="46" text-anchor="middle" fill="#0f172a" font-family="Rubik, sans-serif" font-weight="800" font-size="26">300 м</text>')
    },
    {
      code: '7.2.1',
      group: '7',
      name: 'Зона дії (100 м)',
      rule: 'Вказує протяжність небезпечної ділянки або зону дії заборонних знаків (наприклад, «Зупинку заборонено» протягом 100 м).',
      trap: 'Стрілки з обох боків означають ДОВЖИНУ ділянки, а не відстань до неї!',
      svg: plateBox('<path d="M18 56 V18 M12 26 L18 16 L24 26 M102 56 V18 M96 26 L102 16 L108 26" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/><text x="60" y="45" text-anchor="middle" fill="#0f172a" font-family="Rubik, sans-serif" font-weight="800" font-size="22">100 м</text>')
    },
    {
      code: '7.5.1',
      group: '7',
      name: 'Вид ТЗ: Вантажні автомобілі (>3,5 т)',
      rule: 'Поширює дію знака ТІЛЬКИ на вантажні авто з дозволеною максимальною масою понад 3,5 т! На легкові (категорія B) такий знак НЕ діє.',
      trap: 'Класична пастка іспиту: якщо під 3.29 (50) висить табличка з вантажівкою 7.5.1 — на легковому авто обмеження НЕ діє!',
      svg: plateBox('<rect x="20" y="22" width="54" height="28" rx="3" fill="#0f172a"/><path d="M74 30 H92 L98 40 V50 H74 Z" fill="#0f172a"/><circle cx="34" cy="54" r="7" fill="#0f172a"/><circle cx="84" cy="54" r="7" fill="#0f172a"/>')
    },
    {
      code: '7.8',
      group: '7',
      name: 'Напрямок головної дороги',
      rule: 'Показує напрямок головної дороги (товста лінія) на перехресті. ТЗ на головній роз’їжджаються між собою за правилом перешкоди праворуч!',
      trap: 'Якщо головна дорога повертає ліворуч — ви теж маєте вмикати покажчик лівого повороту!',
      svg: plateBox('<path d="M60 62 V38 H26" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="square"/><path d="M60 12 V38 H94" fill="none" stroke="#0f172a" stroke-width="4"/>')
    }
  ];

  /* ==================== CUSTOM TRAFFIC SITUATION SVG SCENES FOR QUESTIONS ==================== */

  window.PDR_SCENES = {
    'scene-sign-n': `<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="150" rx="14" fill="#eef2f7"/>
      <path d="M160 22 L212 118 H108 Z" fill="#ffffff" stroke="#dc2626" stroke-width="8" stroke-linejoin="round"/>
      <text x="160" y="102" text-anchor="middle" fill="#0f172a" font-family="Rubik, sans-serif" font-weight="800" font-size="46">Н</text>
      <text x="160" y="140" text-anchor="middle" fill="#475569" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="600">Оновлений розпізнавальний знак ПДР України</text>
    </svg>`,

    'scene-roundabout': `<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="190" rx="14" fill="#e2e8f0"/>
      <rect x="0" y="72" width="340" height="46" fill="#475569"/>
      <rect x="147" y="0" width="46" height="190" fill="#475569"/>
      <circle cx="170" cy="95" r="56" fill="#475569"/>
      <circle cx="170" cy="95" r="28" fill="#10b981" stroke="#ffffff" stroke-width="3"/>
      <circle cx="170" cy="95" r="14" fill="#1d4ed8"/>
      <text x="170" y="100" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">4.10</text>
      <!-- Car A on circle -->
      <rect x="122" y="78" width="22" height="14" rx="4" fill="#f59e0b" transform="rotate(-65 133 85)"/>
      <text x="115" y="70" fill="#0f172a" font-size="12" font-weight="800">А (на колі)</text>
      <!-- Car B entering from bottom -->
      <rect x="174" y="148" width="16" height="26" rx="4" fill="#ef4444"/>
      <text x="200" y="166" fill="#0f172a" font-size="12" font-weight="800">Б (в’їжджає)</text>
      <path d="M182 146 V132" stroke="#ffffff" stroke-width="2.5"/>
    </svg>`,

    'scene-equal-cross': `<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="190" rx="14" fill="#e2e8f0"/>
      <rect x="0" y="68" width="340" height="54" fill="#475569"/>
      <rect x="143" y="0" width="54" height="190" fill="#475569"/>
      <line x1="0" y1="95" x2="140" y2="95" stroke="#fff" stroke-dasharray="8 6" stroke-width="2"/>
      <line x1="200" y1="95" x2="340" y2="95" stroke="#fff" stroke-dasharray="8 6" stroke-width="2"/>
      <line x1="170" y1="0" x2="170" y2="66" stroke="#fff" stroke-dasharray="8 6" stroke-width="2"/>
      <line x1="170" y1="124" x2="170" y2="190" stroke="#fff" stroke-dasharray="8 6" stroke-width="2"/>
      <!-- Blue car from bottom -->
      <rect x="174" y="138" width="18" height="32" rx="4" fill="#3b82f6"/>
      <text x="200" y="160" fill="#0f172a" font-size="12" font-weight="800">Синій (ВИ)</text>
      <!-- Yellow car from right -->
      <rect x="226" y="72" width="32" height="18" rx="4" fill="#facc15" stroke="#0f172a"/>
      <text x="226" y="62" fill="#0f172a" font-size="12" font-weight="800">Жовтий →</text>
      <text x="14" y="24" fill="#0f172a" font-size="11" font-weight="700">Рівнозначне перехрестя (без знаків)</text>
    </svg>`,

    'scene-tram-equal': `<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="190" rx="14" fill="#e2e8f0"/>
      <rect x="0" y="68" width="340" height="54" fill="#475569"/>
      <rect x="143" y="0" width="54" height="190" fill="#475569"/>
      <line x1="0" y1="90" x2="340" y2="90" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="0" y1="100" x2="340" y2="100" stroke="#cbd5e1" stroke-width="2"/>
      <!-- Tram from left -->
      <rect x="52" y="83" width="54" height="24" rx="5" fill="#dc2626"/>
      <text x="79" y="99" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">ТРАМВАЙ</text>
      <!-- Car from bottom -->
      <rect x="174" y="138" width="18" height="32" rx="4" fill="#3b82f6"/>
      <text x="200" y="160" fill="#0f172a" font-size="12" font-weight="800">Авто (справа)</text>
      <text x="14" y="24" fill="#0f172a" font-size="11" font-weight="700">Рівнозначне перехрестя з трамваєм</text>
    </svg>`,

    'scene-main-turn': `<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="190" rx="14" fill="#e2e8f0"/>
      <rect x="0" y="68" width="340" height="54" fill="#475569"/>
      <rect x="143" y="0" width="54" height="190" fill="#475569"/>
      <!-- Sign 2.3 + 7.8 bottom right -->
      <rect x="210" y="128" width="44" height="44" rx="6" fill="#fff" stroke="#0f172a" stroke-width="2"/>
      <path d="M232 164 V150 H216" fill="none" stroke="#0f172a" stroke-width="6"/>
      <path d="M232 134 V150 H248" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
      <!-- Car A bottom -->
      <rect x="174" y="136" width="18" height="30" rx="4" fill="#3b82f6"/>
      <text x="115" y="160" fill="#0f172a" font-size="12" font-weight="800">А (головна)</text>
      <!-- Car B left (also on main!) -->
      <rect x="78" y="99" width="30" height="18" rx="4" fill="#10b981"/>
      <text x="22" y="140" fill="#0f172a" font-size="12" font-weight="800">Б (головна)</text>
      <text x="12" y="22" fill="#0f172a" font-size="11" font-weight="700">Головна дорога повертає ліворуч (7.8)</text>
    </svg>`,

    'scene-marking-1-11': `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="150" rx="14" fill="#475569"/>
      <line x1="20" y1="71" x2="320" y2="71" stroke="#ffffff" stroke-width="5"/>
      <line x1="20" y1="81" x2="320" y2="81" stroke="#ffffff" stroke-width="5" stroke-dasharray="16 12"/>
      <!-- Car A from bottom (dashed side) -->
      <rect x="130" y="102" width="42" height="22" rx="5" fill="#10b981"/>
      <path d="M152 100 Q170 76 196 52" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="5 3"/>
      <text x="48" y="118" fill="#ffffff" font-size="12" font-weight="700">Авто А (переривчаста)</text>
      <text x="48" y="34" fill="#ffffff" font-size="12" font-weight="700">Розмітка 1.11 (суцільна зверху + переривчаста знизу)</text>
    </svg>`,

    'scene-parking-cross': `<svg viewBox="0 0 340 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="160" rx="14" fill="#e2e8f0"/>
      <rect x="0" y="54" width="340" height="58" fill="#475569"/>
      <!-- Zebra -->
      <g fill="#ffffff">
        <rect x="130" y="60" width="26" height="7"/><rect x="130" y="72" width="26" height="7"/>
        <rect x="130" y="84" width="26" height="7"/><rect x="130" y="96" width="26" height="7"/>
      </g>
      <rect x="172" y="84" width="34" height="18" rx="4" fill="#ef4444"/>
      <path d="M158 124 H172" stroke="#dc2626" stroke-width="3"/>
      <text x="170" y="142" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="800">5 м від переходу — чи дозволено?</text>
    </svg>`,

    'scene-railway': `<svg viewBox="0 0 340 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="160" rx="14" fill="#e2e8f0"/>
      <rect x="0" y="56" width="340" height="50" fill="#475569"/>
      <!-- Tracks -->
      <line x1="185" y1="0" x2="185" y2="160" stroke="#1e293b" stroke-width="5"/>
      <line x1="215" y1="0" x2="215" y2="160" stroke="#1e293b" stroke-width="5"/>
      <line x1="176" y1="20" x2="224" y2="20" stroke="#64748b" stroke-width="4"/>
      <line x1="176" y1="44" x2="224" y2="44" stroke="#64748b" stroke-width="4"/>
      <line x1="176" y1="120" x2="224" y2="120" stroke="#64748b" stroke-width="4"/>
      <line x1="176" y1="144" x2="224" y2="144" stroke="#64748b" stroke-width="4"/>
      <!-- Red barrier & signal -->
      <rect x="150" y="54" width="8" height="54" fill="#dc2626"/>
      <circle cx="144" cy="36" r="9" fill="#dc2626"/>
      <rect x="74" y="80" width="44" height="20" rx="5" fill="#3b82f6"/>
      <text x="16" y="24" fill="#0f172a" font-size="12" font-weight="700">Залізничний переїзд (Розділ 20 ПДР)</text>
    </svg>`,

    'scene-green-arrow': `<svg viewBox="0 0 320 155" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="155" rx="14" fill="#e2e8f0"/>
      <rect x="115" y="16" width="52" height="122" rx="10" fill="#1e293b"/>
      <circle cx="141" cy="42" r="14" fill="#ef4444"/>
      <circle cx="141" cy="77" r="14" fill="#475569"/>
      <circle cx="141" cy="112" r="14" fill="#475569"/>
      <!-- White plate with green right arrow -->
      <rect x="172" y="26" width="38" height="32" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <path d="M180 42 H198 M193 36 L202 42 L193 48" fill="none" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
      <text x="220" y="47" fill="#0f172a" font-size="11" font-weight="700">Табличка зі</text>
      <text x="220" y="62" fill="#0f172a" font-size="11" font-weight="700">стрілкою праворуч</text>
    </svg>`
  };

  /* ==================== INTERACTIVE TRAFFIC CONTROLLER (РЕГУЛЮВАЛЬНИК) SVG ==================== */

  window.renderControllerSvg = function renderControllerSvg(pose, viewSide, vehicleType) {
    // pose: 'up' | 'sides' | 'forward'
    // viewSide: 'front' (груди) | 'back' (спина) | 'left' (лівий бік) | 'right' (правий бік)
    const sideLabels = {
      front: 'Регулювальник повернутий до вас ГРУДЬМИ',
      back: 'Регулювальник повернутий до вас СПИНОЮ',
      left: 'Регулювальник повернутий до вас ЛІВИМ БОКОМ',
      right: 'Регулювальник повернутий до вас ПРАВИМ БОКОМ'
    };

    const poseLabels = {
      up: 'Рука піднята вгору',
      sides: 'Руки в сторони / опущені',
      forward: 'Права рука витягнута вперед'
    };

    // Draw top-down / iconic policeman view clearly oriented relative to the driver at bottom!
    let armSvg = '';
    let chestMark = '';
    if (viewSide === 'front') {
      chestMark = '<circle cx="140" cy="82" r="3" fill="#fde047"/><circle cx="140" cy="94" r="3" fill="#fde047"/><text x="140" y="122" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">ГРУДИ</text>';
    } else if (viewSide === 'back') {
      chestMark = '<text x="140" y="96" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">СПИНА</text>';
    } else if (viewSide === 'left') {
      chestMark = '<text x="140" y="96" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">ЛІВИЙ БІК</text>';
    } else {
      chestMark = '<text x="140" y="96" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">ПРАВИЙ БІК</text>';
    }

    if (pose === 'up') {
      armSvg = `
        <line x1="164" y1="78" x2="178" y2="34" stroke="#1e3a8a" stroke-width="11" stroke-linecap="round"/>
        <line x1="178" y1="34" x2="184" y2="12" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
        <line x1="178" y1="34" x2="184" y2="12" stroke="#ffffff" stroke-width="6" stroke-dasharray="5 5"/>
        <line x1="116" y1="78" x2="108" y2="112" stroke="#1e3a8a" stroke-width="10" stroke-linecap="round"/>
      `;
    } else if (pose === 'sides') {
      if (viewSide === 'front' || viewSide === 'back') {
        armSvg = `
          <line x1="116" y1="80" x2="66" y2="80" stroke="#1e3a8a" stroke-width="10" stroke-linecap="round"/>
          <line x1="164" y1="80" x2="214" y2="80" stroke="#1e3a8a" stroke-width="10" stroke-linecap="round"/>
          <line x1="214" y1="80" x2="238" y2="80" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
          <line x1="214" y1="80" x2="238" y2="80" stroke="#ffffff" stroke-width="6" stroke-dasharray="5 5"/>
        `;
      } else {
        armSvg = `
          <line x1="140" y1="80" x2="140" y2="128" stroke="#1e3a8a" stroke-width="10" stroke-linecap="round"/>
          <line x1="140" y1="128" x2="140" y2="146" stroke="#0f172a" stroke-width="6" stroke-dasharray="5 5"/>
        `;
      }
    } else if (pose === 'forward') {
      if (viewSide === 'front') {
        // Baton pointing straight AT the driver (downwards!)
        armSvg = `
          <line x1="118" y1="82" x2="118" y2="124" stroke="#1e3a8a" stroke-width="11" stroke-linecap="round"/>
          <line x1="118" y1="124" x2="118" y2="152" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
          <line x1="118" y1="124" x2="118" y2="152" stroke="#ffffff" stroke-width="7" stroke-dasharray="5 5"/>
          <text x="158" y="146" fill="#dc2626" font-size="11" font-weight="800">← Жезл на ВАС!</text>
        `;
      } else if (viewSide === 'left') {
        // Policeman's LEFT side faces driver -> policeman faces WEST (left) -> extended right arm points LEFT ("Палка вліво — їдь як королева!")
        armSvg = `
          <line x1="122" y1="82" x2="66" y2="82" stroke="#1e3a8a" stroke-width="11" stroke-linecap="round"/>
          <line x1="66" y1="82" x2="36" y2="82" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
          <line x1="66" y1="82" x2="36" y2="82" stroke="#ffffff" stroke-width="7" stroke-dasharray="5 5"/>
          <text x="78" y="68" text-anchor="middle" fill="#059669" font-size="11" font-weight="800">← Жезл ліворуч</text>
        `;
      } else if (viewSide === 'right') {
        // Policeman's RIGHT side faces driver -> policeman faces EAST (right) -> extended right arm points RIGHT = barrier ("Шлагбаум — СТОП!")
        armSvg = `
          <line x1="158" y1="82" x2="210" y2="82" stroke="#1e3a8a" stroke-width="11" stroke-linecap="round"/>
          <line x1="210" y1="82" x2="244" y2="82" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
          <line x1="210" y1="82" x2="244" y2="82" stroke="#ffffff" stroke-width="7" stroke-dasharray="5 5"/>
          <text x="202" y="68" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="800">Шлагбаум →</text>
        `;
      } else {
        // Back faces viewer
        armSvg = `
          <line x1="160" y1="82" x2="178" y2="62" stroke="#1e3a8a" stroke-width="10" stroke-linecap="round"/>
          <text x="140" y="142" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="800">Спина = СТОП!</text>
        `;
      }
    }

    const vehicleIcon = vehicleType === 'tram'
      ? `<rect x="114" y="176" width="52" height="24" rx="5" fill="#dc2626"/><text x="140" y="192" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">ТРАМВАЙ</text>`
      : `<rect x="122" y="174" width="36" height="26" rx="6" fill="#1d4ed8"/><text x="140" y="191" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">АВТО</text>`;

    return `<svg viewBox="0 0 280 214" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${sideLabels[viewSide]} — ${poseLabels[pose]}">
      <rect width="280" height="214" rx="14" fill="#f1f5f9"/>
      <!-- Intersection crossroad lines -->
      <rect x="0" y="54" width="280" height="68" fill="#cbd5e1" opacity="0.45"/>
      <rect x="104" y="0" width="72" height="214" fill="#cbd5e1" opacity="0.45"/>
      <!-- Policeman torso & cap -->
      ${armSvg}
      <rect x="114" y="68" width="52" height="44" rx="12" fill="#1e3a8a"/>
      <rect x="114" y="76" width="52" height="7" fill="#a3e635"/>
      <circle cx="140" cy="48" r="16" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>
      <rect x="124" y="32" width="32" height="9" rx="3" fill="#0f172a"/>
      ${chestMark}
      <!-- Driver's vehicle approaching from bottom -->
      ${vehicleIcon}
    </svg>`;
  };

  // Прив’язуємо офіційні завантажені векторні знаки ДСТУ 4100:2021 (assets/signs/*.svg)
  window.PDR_SIGNS.forEach((s) => {
    const safeAlt = String(s.name || s.code).replace(/"/g, '&quot;');
    s.imgSrc = `assets/signs/${s.code}.svg`;
    s.imgHtml = `<img src="${s.imgSrc}" alt="Знак ${s.code} — ${safeAlt}" class="real-sign-img" loading="lazy" />`;
  });

  window.getPdrVisualSvg = function getPdrVisualSvg(visualId) {
    if (!visualId) return '';
    if (visualId.startsWith('sign:')) {
      const code = visualId.slice(5);
      const found = window.PDR_SIGNS.find((s) => s.code === code);
      return found ? (found.imgHtml || found.svg) : '';
    }
    if (visualId.startsWith('ctrl:')) {
      const [, pose, side, veh] = visualId.split(':');
      return window.renderControllerSvg(pose, side, veh || 'car');
    }
    return window.PDR_SCENES[visualId] || '';
  };
})();
