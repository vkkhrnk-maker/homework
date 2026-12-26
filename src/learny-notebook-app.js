// Рабочая тетрадь Homewords для урока, кабинета и каталога.
// Логику урока не меняет: после каждой отрисовки дорисовывает пометки поверх готовой разметки.
// Ответ вписан от руки в пропуск, ошибка зачеркнута красным карандашом, верное вписано сверху, верное с первого раза отмечено галочкой.
(() => {
  const root = document.documentElement;
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];

  // Один рисунок для финала и отчета. Нижнюю часть Кляксы закрывает край листа.
  const marginBlot = document.createElement("div");
  marginBlot.className = "nb-margin-blot";
  marginBlot.hidden = true;
  marginBlot.setAttribute("aria-hidden", "true");
  marginBlot.innerHTML = `<svg viewBox="0 0 52 31" focusable="false">
    <path transform="translate(52) scale(-1 1)" fill-rule="evenodd" d="
      M4.1 31C.3 25.7 2.3 20.4 7.6 17.6c5-2.6 8.6-.3 13.6-5.8C26.7 5.7 32.6 2.2 38.8 2.2
      c6.8 0 11.7 4.9 11.7 12.4 0 5.4-3.1 10.5-2 15.8l.2.6Z
      M31.8 18.1c-2.1-.9-5 .3-6.7 2.5-2.2 2.9-2.1 6.4.4 7.7 2.6 1.4 6.1 0 7.8-2.9
      .9-1.6 1.2-3.4.8-4.7-.7 1.4-2.4 2.1-3.5 1.1-1.1-1-.5-2.8 1.2-3.7Z
      M44.7 14.8c-2.1-1-5 .1-6.9 2.4-2.4 2.9-2.3 6.4.2 7.8 2.6 1.5 6 .3 8-2.8
      1-1.6 1.3-3.4.9-4.8-.8 1.5-2.4 2-3.5 1.1-1.1-.9-.6-2.7 1.3-3.7Z"/>
  </svg>`;
  one("main.wrap").prepend(marginBlot);

  Object.assign(UI, {
    nbStepOf: { ru: (a, b) => `Шаг ${a} из\u00a0${b}`, en: (a, b) => `Step ${a} of ${b}` },
    // те же слова, что у разделителя «Свой урок» на главной
    nbOwn: { ru: "Свой урок", en: "Your own lesson" },
    nbOwnMeta: { ru: "Из\u00a0чего угодно", en: "From anything" },
    nbOwnSmall: { ru: "Из\u00a0домашки, темы, слов или\u00a0любого текста", en: "From homework, a topic, words or any text" },
    nbOwnGo: { ru: "Начать →", en: "Start →" },
    // раскрытый разделитель на главной: те же слова, что на лендинге
    nbRowGo: { ru: "Открыть урок →", en: "Open the notebook →" },
    // кабинет: разделы вкладками в шапке
    nbTabLessons: { ru: "Уроки", en: "Lessons" },
    nbTabWords: { ru: "Словарь", en: "Vocabulary" },
    nbTabSettings: { ru: "Настройки", en: "Settings" },
    nbSetLang: { ru: "Язык", en: "Language" },
    nbSetTr: { ru: "Перевод сразу", en: "Always show translation" },
    nbSetTrNote: { ru: "Под\u00a0каждой фразой в\u00a0теории, без\u00a0нажатия", en: "Under every phrase in Theory, no tap needed" },
    nbSetAi: { ru: "ИИ для\u00a0своих уроков", en: "AI for your own lessons" },
    nbSetSpace: { ru: "Где хранится кабинет", en: "Where your space is kept" },
    nbSetTitle: { ru: "Настройки", en: "Settings" },
    nbSetSound: { ru: "Звук ответов", en: "Answer sounds" },
    nbSetSoundNote: { ru: "Короткий сигнал: верно или\u00a0ошибка", en: "A short chime for right or wrong" },
    spaceLocal: { ru: "Только в\u00a0этом браузере", en: "In this browser only" },
    spaceLocalSign: { ru: "Только в\u00a0этом браузере", en: "In this browser only" },
    // окно «Свой урок» — тексты пробы A: ничего не повторяет заголовок и соседнюю строку
    calmOwnTitle: { ru: "Урок из\u00a0вашего текста", en: "A lesson from your text" },
    calmOwnLede: { ru: "Вставьте домашку или\u00a0назовите тему", en: "Paste your homework or name a topic" },
    calmOwnNote: {
      ru: () => aiKey() ? "Текст уходит напрямую в\u00a0ИИ по\u00a0вашему ключу" : "Текст уходит на\u00a0сервер Homewords и\u00a0в\u00a0Google Gemini, чтобы собрать урок",
      en: () => aiKey() ? "The text goes straight to the AI under your own key" : "The text goes to the Homewords server and Google Gemini to build the lesson"
    },
    fileHelp: { ru: "Фото или\u00a0PDF, до\u00a010\u00a0МБ", en: "Photo or PDF, up to 10 MB" },
    nbDrop: { ru: "Отпустите здесь", en: "Drop it here" },
    // файл еще не распознан: «Распознать текст» уже написано на кнопке, подсказка говорит только, что будет потом
    fileSelected: { ru: "После этого проверьте текст и\u00a0соберите урок", en: "After that, check the text and build the lesson" },
    // после распознавания файла: что текст уже в поле, и так видно
    fileReview: { ru: "Проверьте текст и\u00a0исправьте неточности. Нечитаемые места отмечены [неразборчиво]", en: "Check the text and fix any mistakes. Unreadable parts are marked [unreadable]" }
  });
  // строки, которые уже стоят на странице, переписываем новыми словами
  for (const key of ["calmOwnTitle", "calmOwnLede", "calmOwnNote", "fileHelp"]) document.querySelectorAll(`[data-ui="${key}"]`).forEach(el => { el.textContent = t(key); });

  // Линии нарисованы от руки: зачеркивание, черта под ответом, галочка, стрелка к пропуску.
  const STRIKE = '<svg class="nb-strike" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 7C20 3 38 9 55 5s33-1 43 1"/></svg>';
  /* Правка по словам, как учитель правит ручкой (29 ноября 2026, Виктория: «надо было не зачеркивать всю фразу,
     а показать сверху, что вставили a»). Сравниваем фразу ученика и верную по словам: совпавшие слова остаются как есть,
     зачеркиваются только лишние или неверные, пропущенное слово вписывается над строкой с галочкой-вставкой.
     Если общих слов нет совсем (фраза переписана целиком), остается прежний вид: зачеркнуто и рядом верный вариант */
  function editMarks(said, better) {
    const a = String(said).trim().split(/\s+/), b = String(better).trim().split(/\s+/);
    const key = w => w.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");
    const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
      L[i][j] = key(a[i]) && key(a[i]) === key(b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    if (!L[0][0]) return "";
    const out = [];
    let i = 0, j = 0, del = [], ins = [], caret = "";
    const flush = () => {
      if (del.length) out.push(`<span class="sp-mark nb-del">${escH(del.join(" "))}${STRIKE}</span>`);
      if (ins.length && del.length) out.push(`<ins class="nb-ins">${escH(ins.join(" "))}</ins>`);
      else if (ins.length) caret = `<span class="nb-caret">${CARET}<ins class="nb-ins nb-above">${escH(ins.join(" "))}</ins></span>`;
      del = []; ins = [];
    };
    // галочка-вставка держится за следующее слово: в конце строки она не отрывается от него на прошлую строку
    const word = w => { out.push(caret ? `<span class="nb-keep">${caret}${escH(w)}</span>` : escH(w)); caret = ""; };
    while (i < n || j < m) {
      if (i < n && j < m && key(a[i]) && key(a[i]) === key(b[j])) { flush(); word(a[i]); i++; j++; }
      else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) ins.push(b[j++]);
      else del.push(a[i++]);
    }
    flush();
    if (caret) out.push(caret);
    return out.join(" ").trim();
  }
  // знак вставки корректора: острый уголок ∧ от строки вверх, к вписанному слову; рисованный, чуть неровный, как ручкой
  const CARET = '<svg class="nb-caret-mark" viewBox="0 0 12 14" aria-hidden="true"><path d="M1.2 13.2 6.1 1.4l4.8 11.6"/></svg>';
  const ULINE = '<svg class="nb-uline" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path d="M1 4C18 2 34 6 52 4s32-2 47 0"/></svg>';
  const TICK = '<svg class="nb-tick" viewBox="0 0 40 30" aria-hidden="true"><path pathLength="1" d="M4 15c4 3 7 7 9 11C18 15 26 7 37 3"/></svg>';
  const ARROW = '<svg class="nb-arrow" viewBox="0 0 26 30" aria-hidden="true"><path pathLength="1" d="M20 27C10 25 5 17 7 5M2 11l5-7 6 6"/></svg>';

  // Тетради готовых уроков: цвет обложки и слово на ней те же, что на лендинге G.
  // На зеленом «Modal verbs» розовая, а «My culture, B1» фиолетовая: фиолетовый на зеленом тускнеет
  const COVERS = {
    modals: { c: "#f2619c", word: "must", tab: { ru: "Модальные глаголы", en: "Modal verbs" } },
    "past-stories": { c: "#25a873", word: "once", tab: { ru: "Прошедшие времена", en: "Past tenses" } },
    future: { c: "#ffc533", word: "will", on: "#1a171c", wc: "#f3a81c", tab: { ru: "Будущее время", en: "Future tenses" } },
    "culture-b1": { c: "#6f45e8", word: "home", tab: { ru: "Моя культура, B1", en: "My culture, B1" } },
    "culture-c1": { c: "#2f6df6", word: "roots", tab: { ru: "Моя культура, C1", en: "My culture, C1" } }
  };
  const OWN_COVER = { c: "#cfab72", on: "#1a171c", wc: "#c29a5c" };
  /* Свой урок — такая же цветная тетрадь, как готовые, со словом на обложке (Виктория, 28 ноября 2026: крафтовая
     обложка без слова выглядела заглушкой). Цвет — из тех же обложек, по номеру урока, поэтому у урока он не меняется.
     Слово дает ИИ при сборке (coverWord); у уроков, собранных раньше, — короткое слово из названия */
  const OWN_PALETTE = [
    { c: "#f2619c" }, { c: "#25a873" }, { c: "#ffc533", on: "#1a171c", wc: "#f3a81c" },
    { c: "#6f45e8" }, { c: "#2f6df6" }, { c: "#f2994a", on: "#1a171c", wc: "#e07f2c" }
  ];
  const COVER_STOP = new Set(["the", "and", "for", "with", "your", "you", "from", "into", "about", "using", "use", "how", "what", "when", "lesson", "part", "unit", "english", "level"]);
  const hashId = id => [...String(id)].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const ownWord = l => l.coverWord || ((stripTags(l.title || "").toLowerCase().match(/[a-z]+/g) || []).filter(w => w.length >= 3 && w.length <= 7 && !COVER_STOP.has(w)).at(-1) || "");
  const cover = id => {
    if (COVERS[id]) return COVERS[id];
    const l = id && LESSONS.find(item => item.id === id);
    return l ? { ...OWN_PALETTE[hashId(id) % OWN_PALETTE.length], word: ownWord(l) } : OWN_COVER;
  };

  /* ---------- шаг урока: вид в атрибуте, цвет обложки и системной строки телефона ---------- */
  function syncView(view = S.view) {
    root.dataset.nbView = view;
    const l = view === "home" ? null : lesson();
    root.style.setProperty("--nb-cover", cover(l?.id).c);
    // системная строка телефона берет цвет стола
    requestAnimationFrame(() => {
      const stage = getComputedStyle(root).getPropertyValue("--nb-stage").trim();
      if (stage) all('meta[name="theme-color"]').forEach(meta => { meta.removeAttribute("media"); meta.content = stage; });
    });
  }
  document.addEventListener("lessonviewchange", ({ detail }) => { syncView(detail); queueMarks(); });

  // процент урока живет в шапке рядом с выходом в кабинет: на столе это одна строка, а не две
  one(".header-actions").prepend(one("#progress-wrap"));

  /* ---------- шапка — та же, что на главной: «Sample lessons», «Your own lesson», язык списком, «My space» парой наклеек.
     Под курсором и в фокусе пункт обводится карандашом от руки; контур строится под размер каждого слова ---------- */
  const actions = one(".header-actions"), oldLang = one("#header-lang");
  const nav = document.createElement("template");
  // ссылки и язык — в плашке-«челке» по центру шапки, как на лендинге G; «Мой кабинет» остается справа
  nav.innerHTML = `<span class="nb-notch"><a class="nb-link nb-catalog" href="#catalog"><span data-ui="cabinetCatalog"></span></a>
    <button type="button" class="nb-link nb-own"><span data-ui="nbOwn"></span></button>
    <div class="nb-lang"><button type="button" class="nb-lang-b" aria-haspopup="true" aria-expanded="false"><span class="nb-lang-code"></span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.5 6 6l4.5-4.5"/></svg></button>
      <div class="nb-lang-m" hidden><button type="button" data-lang="en">English</button><button type="button" data-lang="ru">Русский</button></div></div></span>
    <a class="nb-split" href="#cabinet"><span class="s-ic" aria-hidden="true">→</span><span class="s-tx" data-ui="cabinet"></span></a>`;
  oldLang.before(...nav.content.children);
  actions.querySelectorAll("[data-ui]").forEach(el => { el.textContent = t(el.dataset.ui); });
  actions.querySelector(".nb-own").addEventListener("click", () => one(".desk-create")?.click());
  const langWrap = actions.querySelector(".nb-lang"), langButton = langWrap.querySelector(".nb-lang-b"), langMenu = langWrap.querySelector(".nb-lang-m");
  const toggleLang = open => { langMenu.hidden = !open; langButton.setAttribute("aria-expanded", String(open)); };
  langButton.addEventListener("click", () => toggleLang(langMenu.hidden));
  langMenu.addEventListener("click", event => {
    const choice = event.target.closest("button");
    if (!choice) return;
    toggleLang(false);
    setLanguage(choice.dataset.lang, langButton);
  });
  document.addEventListener("click", event => { if (!event.target.closest?.(".nb-lang")) toggleLang(false); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !langMenu.hidden) { toggleLang(false); langButton.focus(); } });
  const LOOP = "M34 66C28 32 92 9 162 10c70 1 122 20 122 52 0 33-60 50-134 48C80 108 22 94 20 60 19 38 48 22 88 15";
  function addLoop(item) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), path = document.createElementNS(svg.namespaceURI, "path");
    svg.setAttribute("class", "nb-loop");
    svg.setAttribute("aria-hidden", "true");
    path.setAttribute("pathLength", "1");
    svg.append(path);
    item.append(svg);
    return [svg, path];
  }
  const loops = [...actions.querySelectorAll(".nb-link, .nb-lang-b"), one("#menu-btn")].map(addLoop);
  // шаги урока обводятся так же; их разметка перерисовывается при смене урока, поэтому ищем каждый раз
  const stepLoops = () => [...document.querySelectorAll("#tabs .tab > .nb-loop")].map(svg => [svg, svg.firstChild]);
  function drawLoops() {
    [...loops, ...stepLoops()].forEach(([svg, path]) => {
      const { width, height } = svg.getBoundingClientRect();
      if (!width) return;
      svg.setAttribute("viewBox", `0 0 ${width.toFixed(1)} ${height.toFixed(1)}`);
      let n = 0;
      path.setAttribute("d", LOOP.replace(/-?\d+(\.\d+)?/g, v => " " + (v * (n++ % 2 ? height / 120 : width / 300)).toFixed(1)));
    });
    // стрелке «Кабинета» нужна ширина подписи, чтобы перескочить за нее
    const split = actions.querySelector(".nb-split");
    split.style.setProperty("--tw", split.querySelector(".s-tx").offsetWidth + "px");
  }
  function syncNav() {
    langButton.querySelector(".nb-lang-code").textContent = S.lang.toUpperCase();
    langButton.setAttribute("aria-label", S.lang === "ru" ? "Язык" : "Language");
    langMenu.querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === S.lang)));
    const catalog = actions.querySelector(".nb-catalog");
    if (document.body.dataset.calmPage === "catalog") catalog.setAttribute("aria-current", "page"); else catalog.removeAttribute("aria-current");
    requestAnimationFrame(drawLoops);
  }
  new MutationObserver(syncNav).observe(root, { attributes: true, attributeFilter: ["lang"] });
  document.addEventListener("learnylibrarychange", syncNav);
  document.addEventListener("lessonviewchange", syncNav);
  addEventListener("resize", drawLoops);
  document.fonts?.ready.then(drawLoops);
  syncNav();

  /* ---------- шапка урока: название урока, полоса вопросов текущего шага и номер вопроса ----------
     Полосы вопросов всех шагов переезжают в шапку, видна полоса текущего шага (это стили).
     На компьютере шапка — строка с маркой, на телефоне полоса встает второй строкой под шагами. */
  const head = document.createElement("div");
  head.className = "nb-head";
  head.innerHTML = '<span class="nb-head-lesson"></span><span class="nb-head-steps"><span class="nb-head-strip"></span><span class="nb-head-pos"><button type="button" class="nb-head-prev"><svg viewBox="0 0 8 14" aria-hidden="true"><path d="M7 1 1 7l6 6"/></svg></button><span class="nb-head-count" aria-hidden="true"></span></span></span>';
  const headStrip = head.querySelector(".nb-head-strip");
  all(".learny-rail .q-strip").forEach(strip => headStrip.append(strip));
  const phoneHead = matchMedia("(max-width: 800px)"), wideNav = matchMedia("(min-width: 1280px)");
  // название урока копией: полоса вопросов и название стоят в разных местах
  const lessonTitle = document.createElement("span");
  lessonTitle.className = "lb-title";
  const copyTitle = () => { lessonTitle.textContent = head.querySelector(".nb-head-lesson").textContent; };
  new MutationObserver(copyTitle).observe(head.querySelector(".nb-head-lesson"), { childList: true, characterData: true, subtree: true });
  copyTitle();

  /* ---------- где стоит навигация урока ----------
     Место зависит только от ширины окна, а не от того, с какой ширины страница открылась. Раньше строки переставляли
     четыре независимых куска кода, и при загрузке от 1280 полоса вопросов застревала в шапке под плашкой «← Мои уроки»,
     а при сужении шаги вставали в шапку мимо сетки (21 декабря 2026).
     До 800 — шаги и полоса вопросов в шапке, название урока не показываем.
     801–1279 — на листе друг под другом: название, шаги, полоса вопросов.
     От 1280 — название и шаги в сайдбаре слева от текста, на листе остается полоса вопросов. Сайдбар есть на всех шагах,
     чтобы навигация не прыгала при переходе между ними. Разделов теории в нем нет (Виктория, 28 ноября 2026: без подпунктов чище) */
  const steps = one("#tabs"), stepsRow = one("#tabs-row"), sheet = one("main.wrap");
  const side = document.createElement("aside");
  side.className = "nb-side";
  side.innerHTML = '<div class="nb-side-in"></div>';
  function placeNav() {
    root.toggleAttribute("data-nb-side", wideNav.matches);
    if (phoneHead.matches) {
      lessonTitle.remove();
      stepsRow.append(steps);
      stepsRow.after(head);
    } else if (wideNav.matches) {
      sheet.prepend(side, head);
      side.firstElementChild.append(lessonTitle, steps);
    } else sheet.prepend(lessonTitle, steps, head);
    if (!wideNav.matches) side.remove();
    alignSide();
  }
  /* по сетке шапки (29 ноября 2026, Виктория: «сайдбар как-то странно стоит, не по сетке, с лого выровнять»): название урока и плашка
     шага начинаются ровно под логотипом. Раньше плашка выходила влево на свое поле 16 и ломала линию (22 декабря 2026). Ширина — до зазора 48 перед уроком */
  function alignSide() {
    const brand = one(".brand");
    if (!brand || !side.isConnected) return;
    const mainLeft = sheet.getBoundingClientRect().left, x = brand.getBoundingClientRect().left;
    side.style.left = `${Math.round(x - mainLeft)}px`;
    side.style.right = "auto";
    side.style.width = `${Math.round(Math.min(224, mainLeft - 48 - x))}px`;
  }
  phoneHead.addEventListener("change", placeNav);
  wideNav.addEventListener("change", placeNav);
  addEventListener("resize", alignSide);
  // сразу и после отрисовки: в фоновой вкладке кадры не идут
  document.addEventListener("lessonviewchange", () => { alignSide(); requestAnimationFrame(alignSide); });
  placeNav();
  /* «Назад» — листание вопросов, поэтому стоит у номера вопроса, а не под заданием (22 декабря 2026, Виктория: «back явно
     не на месте»). Кнопка нажимает прежнюю «← Назад» шага: та знает, что при повторе ошибок листать надо только по ним.
     Пока идет запись или ученик пишет ответ, той кнопки нет — и стрелка бледная, чтобы не потерять начатое */
  const PREV = { drill: "#prev-btn", match: "#m-prev", speak: "#s-prev" };
  const prevButton = head.querySelector(".nb-head-prev");
  prevButton.addEventListener("click", () => one(PREV[S.view] || "#none")?.click());
  function syncHead() {
    const view = S.view;
    head.querySelector(".nb-head-lesson").textContent = view === "home" ? "" : stripTags(lesson().title);
    const dots = one({ drill: "#drill-dots", match: "#match-dots", speak: "#speak-dots" }[view] || "#none");
    const items = dots ? [...dots.children] : [], current = items.findIndex(dot => dot.classList.contains("current"));
    head.querySelector(".nb-head-count").textContent = items.length && current >= 0 ? `${current + 1} / ${items.length}` : "";
    prevButton.hidden = items.length < 2;
    prevButton.disabled = !one(PREV[view] || "#none");
    prevButton.setAttribute("aria-label", S.lang === "ru" ? "Предыдущий вопрос" : "Previous question");
  }

  // номер клавиши виден на вариантах, только пока урок проходят с клавиатуры; с мышью и пальцем его нет
  document.addEventListener("keydown", event => { if (/^(Tab|Enter|Arrow(Left|Right)|[1-9])$/.test(event.key) && !event.target.closest?.("input, textarea")) root.dataset.nbKeys = ""; }, true);
  document.addEventListener("pointerdown", () => { delete root.dataset.nbKeys; }, true);

  /* ---------- практика: пропуск ---------- */
  /* ---------- низ телефона: «Не знаю» и главная кнопка ----------
     «Не знаю» — по ширине своего текста, главная занимает остальное: у языков и шагов надписи разной длины */
  function dock() {
    const card = one(`#${S.view}-card`), aside = card?.querySelector(":scope > .nav-row > .ghost-btn");
    card?.style.setProperty("--nb-aside", aside ? `${aside.offsetWidth + 8}px` : "0px");
  }
  phoneHead.addEventListener("change", dock);
  document.fonts?.ready.then(dock);
  // русские буквы рукописного шрифта лежат отдельным файлом: без запаса первый вердикт мелькал чужим почерком
  const idle = window.requestIdleCallback || (run => setTimeout(run, 300));
  idle(() => { document.fonts?.load?.("600 28px Caveat", "ЯAz"); if (/drill|match/.test(S.view)) warmSound(); });
  document.addEventListener("lessonviewchange", ({ detail: view }) => { if (/drill|match/.test(view)) idle(warmSound); });
  /* разбор ответа. На телефоне он поднимается снизу листом, и первым в нем стоит вердикт; на компьютере вердикт — напротив «Дальше» */
  const toldOf = card => card?.querySelector(":scope > #drill-feedback > .feedback, :scope > .cz-told, :scope > .match-feedback, :scope > .sp-told");
  function placeTold() {
    const card = one(`#${S.view}-card`), told = toldOf(card), verdict = card?.querySelector(".hand-verdict");
    const home = verdict && (phoneHead.matches && told?.offsetHeight ? told : card.querySelector(":scope > .nav-row"));
    if (home && verdict.parentElement !== home) home.prepend(verdict);
    // лист нужен, когда есть что читать: у «Слов» без объяснения хватает вердикта и ссылки в строку
    document.body.classList.toggle("nb-told", !!told && !told.matches(".match-feedback:not(:has(.why))"));
  }
  phoneHead.addEventListener("change", placeTold);
  // одна кнопка сменяет другую на том же месте: второй удар двойного нажатия засчитал бы «Не знаю» следующему вопросу или пролистнул разбор
  let dockTap = { at: 0, text: "" };
  document.addEventListener("click", event => {
    const button = event.detail && event.target.closest?.("#check-btn, :is(#drill-card, #match-card, #speak-card) > .nav-row > :is(.ghost-btn, .primary-btn), #speak-card > .sp-actions > :is(.ghost-btn, .primary-btn)");
    if (!button) return;
    const text = button.textContent.trim();
    if (event.timeStamp - dockTap.at < 350 && text !== dockTap.text) { event.preventDefault(); event.stopImmediatePropagation(); return; }
    dockTap = { at: event.timeStamp, text };
  }, true);

  let justChecked = false, rowsBefore = null;
  // варианты тренажера проверяются сразу по нажатию, поэтому росчерк и галочка нужны и им, а не только кнопке «Проверить»
  document.addEventListener("click", event => {
    if (event.target.closest?.("#check-btn, #cz-check, #match-card .match-btn, #idk-btn, #drill-card .chip")) { justChecked = true; rowsBefore = drillRows(); }
    else if (event.target.closest?.("#drill-card .nb-foot-proxy")) rowsBefore = drillRows();
  }, true);
  /* После ошибки под предложение вписывается подсказка, и варианты съезжают вниз. Место под нее заранее не держим:
     без ошибки там была бы дыра. Вместо этого варианты, поле и нижняя строка доезжают плавно, пока подсказка пишется */
  const ROWS = [".chips", ".answer-row", ":scope > .nav-row"];
  function drillRows() {
    const card = one("#drill-card");
    return card && !typing && ROWS.map(selector => card.querySelector(selector)?.getBoundingClientRect().top);   // с клавиатурой экран возвращает fitKeys
  }
  const calmMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.2, 0, 0, 1)";
  /* На телефоне кнопка, прибитая к низу экрана, лежит внутри ряда. Пока ряд сдвинут, кнопка встает в него, и «Проверить»
     прыгала в середину экрана. Такой ряд двигаем по частям, без кнопки */
  const pinned = el => getComputedStyle(el).position === "fixed";
  const loose = el => pinned(el) ? [] : [...el.querySelectorAll("button")].some(pinned) ? [...el.children].flatMap(loose) : [el];
  function slideRows(card) {
    const before = rowsBefore;
    rowsBefore = null;
    if (!before || calmMotion.matches || !card.querySelector(".retry-note")) return;
    const now = drillRows();
    ROWS.forEach((selector, n) => {
      const shift = before[n] - now[n];
      if (!shift) return;
      loose(card.querySelector(selector)).forEach(part => part.animate([{ translate: `0 ${shift}px` }, { translate: "0 0" }], { duration: 260, easing: EASE }));
    });
  }
  document.addEventListener("keydown", event => {
    if (event.key === "Enter" && event.target.id === "drill-input") { justChecked = true; rowsBefore = drillRows(); }
  }, true);

  // что сделать — строкой над заданием, на месте «Вопрос N из M»: номер уже стоит в шапке у полосы вопросов
  function kicker(card, text) {
    const first = card.querySelector(".q-counter > span:first-child");
    if (!first || first.classList.contains("nb-kicker") || first.classList.contains("nb-gone")) return;
    if (text) { first.textContent = text; first.classList.add("nb-kicker"); }
    else first.classList.add("nb-gone");
  }

  function markDrill() {
    const card = one("#drill-card");
    if (!card || !lesson()?.drill) return;   // урок без тренажера открыт по ссылке: в карточке еще лежит задание прошлого урока
    // «Спросить» и «Исправить» — в нижнюю строку к «Пропустить»: второстепенное в одном месте, формулировка задания во всю ширину
    const tools = card.querySelector(".q-counter .question-tools"), row = card.querySelector(":scope > .nav-row");
    if (tools && row) row.prepend(tools);
    drillFoot(card, row);
    markDone(card);
    kicker(card, t(card.querySelector(".rv-listen") ? "earAsk" : "drillInstruction"));
    const blank = card.querySelector(".q-sentence .blank");
    if (!blank || blank.dataset.nb) return;
    blank.dataset.nb = "1";
    const l = lesson(), p = prog().drill, i = Math.min(p.i, l.drill.items.length - 1), q = l.drill.items[i], state = p.answered[i];
    card.classList.toggle("nb-anim", justChecked);
    justChecked = false;
    // использованный вариант зачеркнут карандашом
    card.querySelectorAll(".chip").forEach(chip => {
      chip.innerHTML = `<span>${escH(chip.dataset.chip)}${chip.classList.contains("tried") ? STRIKE : ""}</span>`;
    });
    const note = card.querySelector(".retry-note");
    if (note && !note.querySelector(".nb-arrow")) note.insertAdjacentHTML("afterbegin", ARROW);
    if (!state) {
      // ответ появляется в пропуске от руки, пока его выбирают или набирают
      blank.classList.add("nb-gap");
      blank.innerHTML = `<span class="nb-ans"></span>${ULINE}`;
      const answer = blank.firstElementChild, input = card.querySelector("#drill-input");
      const sync = () => {
        const value = input?.value.trim() || "";
        answer.textContent = gapCase(q, value);
        blank.classList.toggle("nb-has", !!value);
        fitWord(blank);
        input?.classList.toggle("nb-chip", !!input.dataset.selectedChip);
      };
      input?.addEventListener("input", sync);
      card.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", sync));
      sync();
      slideRows(card);   // после пропуска: пока он узкий, предложение может занимать на строку меньше
      return;
    }
    const raw = p.lastInput?.[i] || "", first = p.tries?.[i]?.[0] || "", shown = blank.textContent;
    const typo = state === "also" && !(q.also || []).map(norm).includes(norm(raw));
    const wrong = state === "bad" ? raw : first || (typo ? raw : "");
    if (state === "bad" && !raw.trim()) {   // «Не знаю»: ответ вписан карандашом учителя, без галочки — его не угадали
      blank.classList.add("nb-gap");
      blank.innerHTML = `<span class="nb-ans nb-given">${escH(shown)}</span>${ULINE}`;
      fitWord(blank);
      return;
    }
    blank.classList.add("nb-gap", wrong ? "nb-fixed" : "nb-right");
    const own = first && state !== "bad" && !typo;   // со второй попытки верное слово вписал сам ученик: чернила его, а не красный карандаш
    blank.innerHTML = wrong
      ? `<ins class="nb-fixword${own ? " nb-own" : ""}">${escH(shown)}</ins><del class="nb-ans nb-wrong">${escH(wrong)}${STRIKE}</del>${ULINE}`
      : `<span class="nb-ans">${escH(shown)}${TICK}</span>${ULINE}`;
    fitWord(blank);
  }
  // слово от руки шире строки (длинный ответ, узкий телефон) — пишется мельче
  function fitWord(gap) {
    gap.classList.remove("nb-wide");
    const line = gap.closest(".cz-line, .cz-text, .q-sentence");
    if (line) gap.classList.toggle("nb-wide", gap.offsetWidth > line.clientWidth);
  }

  /* Нижняя строка тренажера: слева «Подсказка» и «Правило», справа «Спросить · Исправить · Пропустить» (или «Дальше»).
     Кнопки подсказки и правила живут в боковой колонке и перерисовываются ею, поэтому в строку ставятся их двойники,
     которые нажимают оригинал. Открытая подсказка — пометкой карандашом у предложения, как после ошибки: у подсказки одно место */
  function drillFoot(card, row) {
    const hintText = one("#hint-text");
    if (!row || card.querySelector(".done-card")) return;
    const answered = !!card.querySelector("#drill-feedback .feedback"), retry = card.querySelector(".retry-note:not(.nb-hint-note)");
    // пересборка только при смене состояния: вставка пометки сама вызывает marks(), без проверки это был бы цикл
    const key = [hintText?.innerHTML, !!one("#rule-btn"), answered, !!retry].join("|");
    if (row.dataset.nbFoot === key) return;
    row.dataset.nbFoot = key;
    card.querySelectorAll(".nb-foot-proxy, .nb-hint-note").forEach(el => el.remove());
    const left = document.createElement("span");
    left.className = "nb-foot-proxy";
    for (const original of [one("#hint-btn"), one("#rule-btn")]) {
      if (!original || (answered && original.id === "hint-btn")) continue;
      const proxy = document.createElement("button");
      proxy.type = "button";
      proxy.className = "fix-btn";
      proxy.textContent = original.textContent;
      proxy.addEventListener("click", () => phoneHead.matches && original.id === "rule-btn" ? ruleSheet(prog().drill.i, lesson().drill.items[prog().drill.i]) : original.click());
      left.append(proxy);
    }
    const verdict = row.querySelector(":scope > .hand-verdict");   // вердикт — первым в строке, напротив «Дальше»
    if (verdict) row.prepend(verdict);
    if (left.childElementCount) verdict ? verdict.after(left) : row.prepend(left);
    if (answered || retry || !hintText || hintText.querySelector("#hint-btn") || !hintText.textContent.trim()) return;
    const note = document.createElement("div");
    note.className = "retry-note nb-hint-note";
    note.setAttribute("role", "status");
    note.innerHTML = `${ARROW}<p>${hintText.innerHTML}</p>`;
    note.classList.toggle("nb-in", !!rowsBefore);   // открыли кнопкой — пишется на глазах, вернулись к вопросу — уже стоит
    (card.querySelector(".drill-cue") || card.querySelector(".q-sentence"))?.after(note);
    slideRows(card);
  }

  /* ---------- итог практики: счет словами, правки в том же виде, что и в задании ---------- */
  /* ---------- итог шага и урока: ошибка зачеркнута тем же росчерком, что в задании, «все верно» отмечено галочкой ---------- */
  function markDone(card) {
    const done = card?.querySelector(":scope > .done-card");
    if (!done || done.dataset.nb) return;
    done.dataset.nb = "1";
    if (done.hasAttribute("data-clean")) done.querySelector("h2").insertAdjacentHTML("beforeend", TICK);
    done.querySelectorAll(".rv-fix s").forEach(answer => answer.insertAdjacentHTML("beforeend", STRIKE));
  }

  /* ---------- мини-истории: каждый пропуск заполнен от руки, после проверки правка стоит над ошибкой ---------- */
  // «Спросить» и «Исправить» — в нижнюю строку шага, как в тренажере: второстепенное в одном месте, задание во всю ширину.
  // Если строки нет (идет запись или набор ответа), кнопки остаются над заданием
  function toolsToRow(card) {
    const row = [...card.querySelectorAll(":scope > .nav-row")].pop(), btns = card.querySelectorAll(":scope > .q-counter > .fix-btn");
    if (!row || !btns.length) return;
    const tools = document.createElement("span");
    tools.className = "question-tools";
    tools.append(...btns);
    const verdict = row.querySelector(":scope > .hand-verdict");
    verdict ? verdict.after(tools) : row.prepend(tools);
  }

  let filled = {};   // что уже стояло в пропусках: движется только новое слово
  function markMatch() {
    const card = one("#match-card");
    if (card) { toolsToRow(card); markDone(card); }
    // вердикт от руки в «Словах» появляется с росчерком только сразу после ответа, а не при возврате к вопросу
    if (card && !card.querySelector(".cz-text")) {
      if (!card.querySelector(".hand-verdict")) card.classList.remove("nb-anim");
      else if (justChecked) { card.classList.add("nb-anim"); justChecked = false; goOnItself(card); }
    }
    const ask = card?.querySelector(":scope > .eyebrow");
    if (card && ask && !ask.classList.contains("nb-gone")) { kicker(card, ask.textContent.trim()); ask.classList.add("nb-gone"); }
    const text = card?.querySelector(".cz-text");
    if (!text || text.dataset.nb) return;
    text.dataset.nb = "1";
    card.classList.toggle("nb-anim", justChecked);
    justChecked = false;
    const l = lesson(), q = matchItems(l)?.[prog().match.i];
    const at = `${S.lessonId}|${prog().match.i}`, had = filled.at === at ? filled : null;
    filled = { at, words: [], active: text.querySelector(".gap.active")?.dataset.gap };
    if (had?.active !== undefined && filled.active !== undefined && had.active !== filled.active) {
      text.querySelector(".gap.active").classList.add("nb-next");
      card.querySelector(".cz-opts")?.classList.add("nb-swap");
    }
    text.querySelectorAll(".gap").forEach(gap => {
      const index = +gap.dataset.gap;
      const pick = [...gap.childNodes].filter(node => node.nodeType === 3).map(node => node.textContent).join("").trim();
      const wrong = gap.classList.contains("wrong"), right = gap.classList.contains("right"), given = gap.classList.contains("given");
      const correct = q?.gaps?.[index]?.a || "";
      gap.innerHTML = (wrong && correct ? `<ins class="nb-fixword">${escH(correct)}</ins>` : "")
        + (pick ? `<${wrong ? "del" : "span"} class="nb-ans${wrong ? " nb-wrong" : given ? " nb-given" : ""}">${escH(pick)}${wrong ? STRIKE : right ? TICK : ""}</${wrong ? "del" : "span"}>` : "")
        + ULINE;
      gap.classList.toggle("nb-has", !!pick);
      fitWord(gap);
      filled.words[index] = pick;
      if (had && pick && had.words[index] !== pick && !wrong) gap.querySelector(".nb-ans")?.classList.add("nb-land");
    });
  }

  /* ---------- говорение: ответ записан от руки, ошибки зачеркнуты, верное вписано следом ---------- */
  function quietLink(card, label, html, how) {
    let row = card.querySelector(":scope > .nb-tips");
    if (!row) { row = document.createElement("div"); row.className = "nb-tips"; card.querySelector(":scope > .sp-actions").before(row); }
    const link = document.createElement("button");
    link.type = "button";
    link.className = "link-btn";
    link.textContent = label;
    if (how) link.dataset.how = "";
    link.addEventListener("click", () => openSheet(`<h3>${escH(label)}</h3>${html}`));
    row[how ? "prepend" : "append"](link);
  }
  // низкий экран: «как отвечать» выдавливало бы кнопки под полосу — тогда оно открывается ссылкой рядом со справочником
  function fitSpeak() {
    const card = one("#speak-card"), how = card?.querySelector(":scope > .speak-how");
    if (!how || S.view !== "speak" || typing || !document.body.classList.contains("learny-lesson-mode") || document.body.scrollHeight <= innerHeight + 1) return;
    how.remove();
    card.dataset.howAside = "1";
    markSpeak();
  }
  function markSpeak() {
    // над вопросом — его тема. Как отвечать — под вопросом и только пока в шаге нет ни одного ответа: указание одно на весь шаг,
    // а стояло над каждым вопросом. Письменному заданию оно не нужно: поле уже открыто, под ним счет слов
    const card = one("#speak-card");
    if (card) { toolsToRow(card); markDone(card); }
    const topic = card?.querySelector(".part-badge");
    if (card) kicker(card, topic?.textContent.trim() || "");
    topic?.remove();
    const how = one('#view-speak [data-ui="howToAnswerText"]')?.textContent.trim(), ask = card?.querySelector(":scope > .speak-q");
    if (how && ask && !card.querySelector(".speak-how, .sp-count") && !card.dataset.howAside && !Object.values(prog().speak?.answers || {}).some(Boolean))
      ask.insertAdjacentHTML("afterend", `<p class="speak-how">${escH(how)}</p>`);
    // телефон: справочник («Связки», «Формы будущего») — ссылкой над «Написать ответ» и листом, как «Правило» в тренажере.
    // Слова своего урока остаются на виду под вопросом: их и надо применить в ответе
    const tips = one("#speak-tips"), acts = card?.querySelector(":scope > .sp-actions");
    if (acts && tips && !tips.hidden && !card.querySelector(":scope > :is(.nb-tips, .speak-words)")) {
      const label = tips.querySelector("h4").textContent.trim(), list = one("#speak-tips-list").innerHTML;
      if (tips.classList.contains("tips-words")) (card.querySelector(":scope > .starter") || card.querySelector(":scope > .speak-how") || ask).insertAdjacentHTML("afterend", `<div class="speak-words"><h4>${escH(label)}</h4><ul>${list}</ul></div>`);
      else quietLink(card, label, `<ul class="tips-list">${list}</ul>`);
    }
    if (acts && card.dataset.howAside && how && !card.querySelector("[data-how]")) quietLink(card, t("howToAnswer"), `<p>${escH(how)}</p>`, true);
    const said = one("#speak-card .sp-said");
    if (!said || said.dataset.nb) return;
    said.dataset.nb = "1";
    said.classList.toggle("nb-long", said.textContent.length > 260);
    said.querySelectorAll(".sp-mark").forEach(mark => {
      const better = mark.getAttribute("title") || "";
      mark.querySelector(".sp-n")?.remove();
      const html = better && editMarks(mark.textContent, better);
      if (html) { mark.insertAdjacentHTML("afterend", html); mark.remove(); return; }
      mark.insertAdjacentHTML("beforeend", STRIKE);
      if (better) mark.insertAdjacentHTML("afterend", `<ins class="nb-ins">${escH(better)}</ins>`);
    });
    // правка уже вписана в сам ответ: в списке под ним остается верная форма и почему так
    one("#speak-card .sp-fixes")?.querySelectorAll("li").forEach(item => {
      const fix = item.querySelector(".sp-fix"), better = fix?.querySelector("b");
      if (!fix || !better) return;
      fix.replaceChildren(better, ...fix.querySelectorAll(".sp-sounds, .sp-say"));   // транскрипция и «Послушать» остаются
    });
  }

  /* ---------- отчет учителю: ответ ученика от руки, ошибка зачеркнута, верное вписано карандашом ---------- */
  function markReport() {
    const card = one("#report-card");
    if (!card || card.dataset.nb === card.innerHTML.length + "") return;
    // Отчет по порядку дела: что сделано (урок, всего, по шагам), потом отправка (подпись и кнопки рядом), ниже сами ответы.
    // Шапка отчета перерисовывается вместе с карточкой, поэтому переносится после каждой отрисовки, прежняя заменяется
    const send = one("#view-report .aside");
    if (send) {
      let head = one("#view-report .nb-report-head");
      if (!head) { head = document.createElement("div"); head.className = "nb-report-head"; send.before(head); }
      const title = card.querySelector(":scope > .eyebrow"), name = card.querySelector(":scope > .name-row");
      if (title) head.replaceChildren(...[title, one("#report-progress"), card.querySelector(":scope > .report-summary")].filter(Boolean));
      if (name) { send.querySelector(".name-row")?.remove(); send.querySelector("h4")?.after(name); }
    }
    // мини-диалог: ответы ученика вписаны в сам текст, неверный зачеркнут, верный над строкой не ставим — он идет следом
    card.querySelectorAll(".rep-ans:not([data-nb])").forEach(answer => {
      const wrong = answer.classList.contains("no");
      answer.dataset.nb = "1";
      answer.classList.add("nb-hand");
      answer.classList.toggle("nb-wrong", wrong);
      answer.insertAdjacentHTML("beforeend", wrong ? STRIKE : TICK);
    });
    card.querySelectorAll(".rep-fix").forEach(fix => fix.classList.add("nb-hand", "nb-pen"));
    card.querySelectorAll(".answers-table tbody tr").forEach(row => {
      const given = row.querySelector("td.given"), correct = row.querySelector("td.correct");
      if (!given || !correct || given.dataset.nb) return;
      given.dataset.nb = "1";
      // без ответа верная форма не показывается («—»): на телефоне эту строку прячем
      if (given.classList.contains("skip")) { correct.classList.add("nb-same"); return; }
      const note = given.querySelector(".try-note");
      note?.remove();
      const answer = given.textContent.replace(/^[\s✓✕≈]+/, "").trim();
      if (given.classList.contains("idk")) correct.innerHTML = `<span class="nb-hand nb-pen">${escH(correct.textContent.trim())}</span>`;   // «не знаю» — не ошибка, зачеркивать нечего
      else if (given.classList.contains("no")) {
        given.innerHTML = `<span class="nb-hand nb-wrong">${escH(answer)}${STRIKE}</span>`;
        correct.innerHTML = `<span class="nb-hand nb-pen">${escH(correct.textContent.trim())}</span>`;
      } else {
        // «можно, но точнее — …»: без галочки, и точное слово остается в колонке «Правильно»
        const also = given.classList.contains("alt") && correct.textContent.trim() !== answer;
        given.innerHTML = `<span class="nb-hand">${escH(answer)}</span>${also ? "" : TICK}`;
        correct.classList.toggle("nb-same", !also);
      }
      if (note) given.append(note);
    });
    card.dataset.nb = card.innerHTML.length + "";
  }

  /* ---------- шаги урока: номер, название и обводка каждого шага (где они стоят, решает placeNav) ---------- */
  function markTabs() {
    const tabs = all("#tabs .tab[data-view]").filter(tab => tab.dataset.view !== "home");
    tabs.forEach((tab, index) => {
      tab.style.setProperty("--nb-n", index);
      if (tab.querySelector(".nb-tab-name")) return;
      // название шага отдельным элементом: на телефоне у остальных шагов остается только номер
      const label = [...tab.childNodes].find(node => node.nodeType === 3 && node.textContent.trim());
      if (!label) return;
      const name = document.createElement("span");
      name.className = "nb-tab-name";
      name.textContent = label.textContent.trim();
      label.replaceWith(name);
    });
    tabs.forEach(tab => { if (!tab.querySelector(".nb-loop")) addLoop(tab); });
    requestAnimationFrame(drawLoops);
    root.style.setProperty("--nb-steps", tabs.length);
  }
  new MutationObserver(markTabs).observe(one("#tabs"), { childList: true });

  /* ---------- кабинет и каталог: уроки картотекой, как на лендинге ---------- */
  const list = one("#lesson-list");
  function markLessons() {
    const cards = [...list.children].filter(card => card.dataset.lesson);
    cards.forEach(card => {
      if (card.querySelector(".nb-row-tab")) return;
      const data = LESSONS.find(item => item.id === card.dataset.lesson), look = cover(card.dataset.lesson);
      card.style.setProperty("--c", look.c);
      if (look.on) card.style.setProperty("--on", look.on);
      if (look.wc) card.style.setProperty("--wc", look.wc);
      const tab = document.createElement("span");
      tab.className = "nb-row-tab";
      tab.textContent = data?.series ? t("seriesPos", data.series.n, data.series.total) : look.tab ? L(look.tab) : stripTags(L(data?.theoryTitle) || data?.title || "");
      card.prepend(tab);
      if (look.word) {
        const clip = document.createElement("span");
        clip.className = "nb-row-clip";
        clip.setAttribute("aria-hidden", "true");
        clip.innerHTML = `<span class="nb-row-word">${escH(look.word)}</span>`;
        card.append(clip);
      }
    });
    // у раскрытого разделителя вместо голой стрелки — «Открыть урок →», как на лендинге
    // и стоит сразу под названием, а не у нижнего края, где его теснит ярлычок соседа
    cards.forEach(card => {
      const go = card.querySelector(".learny-row-arrow"), copy = card.querySelector(".learny-lesson-copy");
      if (!go) return;
      go.textContent = t("nbRowGo");
      if (copy && go.parentElement !== copy) copy.append(go);
    });
    // порядок тетрадей как на лендинге: первой и раскрытой стоит розовая «Modal verbs»
    const modals = list.querySelector('[data-lesson="modals"]');
    if (modals && list.firstElementChild !== modals) list.prepend(modals);
    // последний разделитель каталога — «Свой урок», как в картотеке на лендинге: заголовок говорит, из чего урок делается,
    // а не повторяет ярлычок; вместо крупного слова — стрелка. Открывает окно нового урока
    if (!list.querySelector(".nb-own-row")) {
      const own = document.createElement("button");
      own.type = "button";
      own.className = "lesson-card nb-own-row";
      own.style.cssText = `--c:${OWN_COVER.c};--on:${OWN_COVER.on}`;
      own.innerHTML = `<span class="nb-row-tab" data-ui="nbOwn"></span><span class="learny-lesson-copy"><span class="learny-lesson-name" data-ui="nbOwnSmall"></span><span class="learny-row-arrow nb-row-go" aria-hidden="true" data-ui="nbOwnGo"></span></span><span class="learny-lesson-meta" data-ui="nbOwnMeta"></span><span class="nb-row-clip" aria-hidden="true"><span class="nb-row-word nb-own-arrow">→</span></span>`;
      own.querySelectorAll("[data-ui]").forEach(el => { el.textContent = t(el.dataset.ui); });
      own.addEventListener("click", () => one(".desk-create")?.click());
      list.append(own);
    }
    layoutLessons();
  }
  // Раскрыт всегда один разделитель: тот, с которого продолжают, иначе первый; дальше тот, на который навели или перешли с клавиатуры.
  function layoutLessons() {
    const own = list.querySelector(".nb-own-row");
    // у нового посетителя под окном «Свой урок» та же главная с готовыми уроками («welcome»), что и в каталоге;
    // в кабинете «Свой урок» — первая тетрадь сетки, из нее начинают новый
    if (own) own.hidden = !["catalog", "welcome", "cabinet"].includes(document.body.dataset.calmPage);
    const shown = [...list.children].filter(card => card.classList.contains("lesson-card") && !card.hidden && getComputedStyle(card).display !== "none");
    shown.forEach((card, index) => {
      // ярлычки лесенкой из шести ступеней, как на лендинге; седьмой возвращается влево
      card.style.setProperty("--tx", index % 6);
      card.style.setProperty("--tm", index % 2);
    });
    if (shown.some(card => card.classList.contains("nb-open"))) return;
    // раскрытый по умолчанию разделитель стоит открытым сразу, без движения при входе на страницу
    list.classList.add("nb-instant");
    openRow(shown.find(card => card.classList.contains("is-resumed")) || shown[0]);
    requestAnimationFrame(() => requestAnimationFrame(() => list.classList.remove("nb-instant")));
  }
  function openRow(card) {
    [...list.children].forEach(other => other.classList.toggle("nb-open", other === card));
  }
  list.addEventListener("mouseover", event => { const card = event.target.closest?.(".lesson-card"); if (card && matchMedia("(hover: hover)").matches) openRow(card); });
  list.addEventListener("focusin", event => { const card = event.target.closest?.(".lesson-card"); if (card) openRow(card); });
  new MutationObserver(markLessons).observe(list, { childList: true });
  document.addEventListener("learnylibrarychange", () => requestAnimationFrame(layoutLessons));
  one(".learny-filters")?.addEventListener("click", () => requestAnimationFrame(() => { openRow(null); layoutLessons(); }));

  /* ---------- кабинет: разделы вкладками «Уроки · Словарь · Настройки» вместо огромного «Мой кабинет» ----------
     (23 ноября 2026, по идее Виктории). Вкладки стоят в плашке шапки на месте «Готовых уроков» и «Своего урока»: в кабинете
     они повторяли ссылку над сеткой и первую тетрадь. На телефоне вкладки — строкой над разделом. Какой раздел виден,
     решают стили по body[data-cab-tab]; выбранная вкладка помнится до конца сеанса */
  const homeView = one("#view-home"), notch = actions.querySelector(".nb-notch");
  const cabTabs = document.createElement("span");
  cabTabs.className = "nb-cab-tabs";
  cabTabs.setAttribute("role", "tablist");
  cabTabs.innerHTML = [["lessons", "nbTabLessons"], ["words", "nbTabWords"], ["settings", "nbTabSettings"]]
    .map(([name, key]) => `<button type="button" role="tab" class="nb-cab-tab" data-cab="${name}" data-ui="${key}">${escH(t(key))}</button>`).join("");
  /* у вкладок кабинета свой адрес (28 ноября 2026): #cabinet — уроки, #vocabulary — словарь, #settings — настройки.
     Раньше адрес не менялся, и после обновления страницы или «Назад» открывалась не та вкладка */
  const TAB_HASH = { lessons: "cabinet", words: "vocabulary", settings: "settings" };
  const tabFromHash = () => ({ cabinet: "lessons", vocabulary: "words", settings: "settings" })[location.hash.slice(1)];
  function setCabTab(name, focus) {
    document.body.dataset.cabTab = name;
    if (S.view === "home" && tabFromHash() && tabFromHash() !== name) history.pushState(history.state, "", "#" + TAB_HASH[name]);
    try { sessionStorage.setItem("nb-cab-tab", name); } catch {}
    cabTabs.querySelectorAll("[data-cab]").forEach(tab => {
      const on = tab.dataset.cab === name;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    });
    if (name === "settings") syncSettings();
  }
  cabTabs.addEventListener("click", event => {
    const tab = event.target.closest("[data-cab]");
    if (!tab) return;
    setCabTab(tab.dataset.cab);
    scrollTo({ top: 0 });
  });
  cabTabs.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    const tabs = [...cabTabs.querySelectorAll("[data-cab]")], now = tabs.findIndex(tab => tab.getAttribute("aria-selected") === "true");
    const next = tabs[(now + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    event.preventDefault();
    setCabTab(next.dataset.cab, true);
  });
  const placeCabTabs = () => {
    if (phoneHead.matches) { if (cabTabs.parentElement !== homeView) homeView.prepend(cabTabs); }
    else if (cabTabs.parentElement !== notch) notch.prepend(cabTabs);
  };
  phoneHead.addEventListener("change", placeCabTabs);
  placeCabTabs();

  /* Настройки: то, что относится ко всему кабинету и раньше пряталось в «···». Одна карточка со строками (24 декабря 2026, рефы Queue
     «Preferences» и Revolut): слева название и что оно меняет, справа тумблер у того, что включают, и стрелка у того, что открывают.
     Раньше у каждой настройки была своя карточка с переключателем из двух слов, и четыре строки занимали два экрана телефона */
  const settings = document.createElement("section");
  settings.className = "nb-settings";
  const setText = (name, note) => `<span class="nb-set-text"><b data-ui="${name}"></b><small ${note}></small></span>`;
  const setToggle = (key, name, note) => `<button type="button" class="nb-set" role="switch" aria-checked="false" data-set="${key}">${setText(name, `data-ui="${note}"`)}<i class="nb-tog" aria-hidden="true"></i></button>`;
  settings.innerHTML = `
    <h2 class="nb-settings-title" data-ui="nbSetTitle"></h2>
    <div class="nb-set-list">
      ${setToggle("tr", "nbSetTr", "nbSetTrNote")}
      ${setToggle("sound", "nbSetSound", "nbSetSoundNote")}
      <button type="button" class="nb-set nb-set-ai" aria-haspopup="dialog">${setText("nbSetAi", 'class="nb-set-ai-now"')}<i class="nb-set-go" aria-hidden="true">${GO_SVG}</i></button>
      <div class="nb-set nb-set-space"><span class="nb-set-text"><b data-ui="nbSetSpace"></b></span></div>
    </div>`;
  settings.querySelectorAll("[data-ui]").forEach(el => { el.textContent = t(el.dataset.ui); });
  settings.querySelectorAll("[data-ui]").forEach(el => { el.textContent = t(el.dataset.ui); });
  homeView.append(settings);
  const storageLine = one(".desk-storage");
  if (storageLine) settings.querySelector(".nb-set-space .nb-set-text").append(storageLine);
  function syncSettings() {
    settings.querySelector(".nb-settings-title").textContent = t("nbSetTitle");
    const on = { tr: lsGet("et-tr") === "show", sound: lsGet("hw-sound") !== "off" };
    settings.querySelectorAll("[data-set]").forEach(b => b.setAttribute("aria-checked", String(on[b.dataset.set])));
    syncAi();
  }
  // какой ИИ сейчас разбирает уроки — так же, как пишет пункт меню, но с заглавной: здесь это отдельная строка
  async function syncAi() {
    const row = settings.querySelector(".nb-set-ai");
    try {
      const ai = await claudeCap("sample");
      row.hidden = !!ai;
      const now = aiKey() ? AI_NAMES[aiProvider()] : t("aiServer");
      settings.querySelector(".nb-set-ai-now").textContent = now.charAt(0).toUpperCase() + now.slice(1);
    } catch { row.hidden = true; }
  }
  settings.addEventListener("click", event => {
    const row = event.target.closest(".nb-set"), next = row?.getAttribute("aria-checked") !== "true";
    if (row?.dataset.set === "tr") one(`#menu [data-tr-mode="${next ? "show" : "click"}"]`)?.click();
    if (row?.dataset.set === "sound") { lsSet("hw-sound", next ? "on" : "off"); if (next) answerSound(true); }
    if (row?.classList.contains("nb-set-ai")) one("#ai-btn")?.click();
    syncSettings();
    requestAnimationFrame(syncSettings);
  });
  new MutationObserver(syncSettings).observe(root, { attributes: true, attributeFilter: ["lang"] });
  let startTab = "lessons";
  try { startTab = tabFromHash() || (location.hash === "#new-lesson" && !history.state?.composerBase ? "" : sessionStorage.getItem("nb-cab-tab")) || "lessons"; } catch {}
  setCabTab(startTab);

  /* ---------- шапка приложения (24 ноября 2026) ----------
     Виктория: «когда ты в кабинете, шапка должна об этом говорить», «лендинг — это только промо». Раньше шапка менялась
     от страницы к странице: на лендинге одна плашка, в кабинете другая, в уроке плашки не было, «Кабинет» то был, то нет.
     Теперь шапка одна на всех страницах приложения: слева марка, в плашке разделы «Уроки · Словарь» (в уроке и каталоге
     подсвечены «Уроки»), справа аккаунт — кружок с первой буквой имени и имя. Имя то же, что подпись в отчете учителю;
     пока его нет — силуэт и «Мой кабинет». В меню аккаунта: имя, настройки, сохранение кабинета, язык и выход на сайт.
     «···» остается только в уроке, для действий с уроком. Прежние плашка, «Кабинет» и вкладки кабинета скрыты стилями */
  Object.assign(UI, {
    nbAppNav: { ru: "Разделы", en: "Sections" },
    nbAcctAnon: { ru: "Мой кабинет", en: "My space" },
    nbMyLessons: { ru: "Мои уроки", en: "My lessons" },
    nbTrHint: { ru: "Нажмите на\u00a0любую фразу\u00a0— будет перевод", en: "Tap any phrase to see the translation" },
    nbAcctLabel: { ru: "Аккаунт", en: "Account" },
    nbAcctNamePh: { ru: "Как вас зовут?", en: "What's your name?" },
    nbAcctNameNote: { ru: "Имя увидит учитель в\u00a0отчете", en: "Your teacher sees it in reports" },
    nbAcctSettings: { ru: "Настройки", en: "Settings" },
    nbAcctSite: { ru: "Сайт Homewords", en: "Homewords website" },
    nbPlus: { ru: "Урок", en: "Lesson" },
    nbPlusLabel: { ru: "Создать урок", en: "Create a lesson" }
  });
  const PERSON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20c1.3-3.5 4-5.4 7.2-5.4s5.9 1.9 7.2 5.4"/></svg>';
  const appNav = document.createElement("nav");
  appNav.className = "nb-appnav";
  // в уроке плашка «Уроки · Словарь» спорила с шагами и не вела назад: там вместо нее одна ссылка «← Мои уроки» (28 ноября 2026)
  appNav.innerHTML = [["lessons", "nbTabLessons"], ["words", "nbTabWords"]]
    .map(([name, key]) => `<a class="nb-link" href="#cabinet" data-go="${name}" data-ui="${key}"></a>`).join("")
    + `<a class="nb-link nb-appnav-back" href="#cabinet" data-go="lessons"><span aria-hidden="true">←</span> <span data-ui="nbMyLessons"></span></a>`;
  const acct = document.createElement("div");
  acct.className = "nb-acct";
  acct.innerHTML = `<button type="button" class="nb-acct-b" aria-haspopup="true" aria-expanded="false"><span class="nb-ava" aria-hidden="true"></span><span class="nb-acct-name"></span></button>
    <div class="nb-acct-m" hidden>
      <input class="nb-acct-in" type="text" autocomplete="given-name" maxlength="40" spellcheck="false">
      <p class="nb-acct-note" data-ui="nbAcctNameNote"></p>
      <button type="button" class="nb-acct-i" data-act="settings" data-ui="nbAcctSettings"></button>
      <button type="button" class="nb-acct-i nb-acct-sync" data-act="sync"></button>
      <div class="nb-acct-lang" role="group"><button type="button" data-lang="ru">Русский</button><button type="button" data-lang="en">English</button></div>
      <a class="nb-acct-i" href="landing.html" data-ui="nbAcctSite"></a>
    </div>`;
  const acctB = acct.querySelector(".nb-acct-b"), acctM = acct.querySelector(".nb-acct-m"), acctIn = acct.querySelector(".nb-acct-in");
  one("header.top .bar").insertBefore(appNav, actions);
  /* «+ Урок» в шапке (29 ноября 2026, Виктория по референсу платформы: «новый урок — кнопкой плюса в шапке»). Главным остается
     поле в кабинете: оно само объясняет, что вставлять, а голый «+» — нет. Кнопка — короткий путь из урока, словаря и настроек
     в то же окно создания; на вкладке уроков ее нет, там поле на виду. С подписью, а не одной иконкой, чтобы не гадать */
  const plus = document.createElement("button");
  plus.type = "button";
  plus.className = "nb-plus";
  plus.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span data-ui="nbPlus"></span>`;
  // как родные кнопки окна: адрес с отметкой, откуда пришли, — закрытие возвращает на тот же адрес (словарь остается словарем)
  plus.addEventListener("click", () => {
    history.pushState({ composerBase: S.view === "home" ? "cabinet" : "lesson", composerScroll: scrollY }, "", "#new-lesson");
    dispatchEvent(new HashChangeEvent("hashchange"));
  });
  actions.append(plus, acct);
  // на узком экране разделы — строкой-плашкой над страницей кабинета и каталога
  const placeAppNav = () => {
    const wide = matchMedia("(min-width: 1001px)").matches;
    if (wide && appNav.parentElement !== one("header.top .bar")) one("header.top .bar").insertBefore(appNav, actions);
    if (!wide && appNav.parentElement !== homeView) homeView.prepend(appNav);
  };
  matchMedia("(min-width: 1001px)").addEventListener("change", placeAppNav);
  placeAppNav();
  function syncAcct() {
    const name = (S.studentName || "").trim(), ava = acct.querySelector(".nb-ava");
    ava.innerHTML = name ? escH(name.charAt(0).toUpperCase()) : PERSON;
    ava.classList.toggle("is-anon", !name);
    acct.querySelector(".nb-acct-name").textContent = name || t("nbAcctAnon");
    acctB.setAttribute("aria-label", `${t("nbAcctLabel")}: ${name || t("nbAcctAnon")}`);
    acctIn.placeholder = t("nbAcctNamePh");
    acctIn.setAttribute("aria-label", t("nbAcctNamePh"));
    if (document.activeElement !== acctIn) acctIn.value = name;
    acct.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === S.lang)));
    // вход по почте: до входа — «Войти · уроки на всех устройствах», после — «Кабинет» и почта
    const signedEmail = syncCfg().code ? lsGet("hw-account-email") : "";
    acct.querySelector(".nb-acct-sync").innerHTML = signedEmail ? `<span>${t("acctSigned")}<small>${escH(signedEmail)}</small></span><span aria-hidden="true">›</span>`
      : `<span>${t("acctSignIn")}<small>${t("acctSignInNote")}</small></span><span aria-hidden="true">›</span>`;
    [...appNav.querySelectorAll("[data-ui]"), ...acct.querySelectorAll("[data-ui]"), ...plus.querySelectorAll("[data-ui]")].forEach(el => { el.textContent = t(el.dataset.ui); });
    plus.setAttribute("aria-label", t("nbPlusLabel"));
    appNav.setAttribute("aria-label", t("nbAppNav"));
    // где вы: в кабинете — выбранный раздел, в уроке и каталоге — «Уроки»; настройки открываются из аккаунта, в плашке их нет
    const home = document.body.classList.contains("home"), cab = document.body.dataset.cabTab;
    const current = home && document.body.dataset.calmPage === "cabinet" ? (cab === "settings" ? "" : cab) : "lessons";
    appNav.querySelectorAll("[data-go]").forEach(a => a.dataset.go === current ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  }
  const toggleAcct = open => {
    acctM.hidden = !open;
    acctB.setAttribute("aria-expanded", String(open));
    if (open) syncAcct();
  };
  addEventListener("hashchange", () => { const tab = tabFromHash(); if (tab && tab !== document.body.dataset.cabTab) setCabTab(tab); });
  function goCabinet(tab) {
    const hash = "#" + (TAB_HASH[tab] || "cabinet");
    if (location.hash !== hash) location.hash = hash.slice(1);
    else if (S.view !== "home") show("home");
    setCabTab(tab);
    scrollTo({ top: 0 });
    requestAnimationFrame(syncAcct);
  }
  appNav.addEventListener("click", event => {
    const link = event.target.closest("[data-go]");
    if (!link) return;
    event.preventDefault();
    goCabinet(link.dataset.go);
  });
  acctB.addEventListener("click", () => toggleAcct(acctM.hidden));
  // путь, а не closest: при открытии значок человека рисуется заново, нажатый исчезает со страницы, и меню тут же закрывалось
  document.addEventListener("click", event => { if (!event.composedPath().includes(acct)) toggleAcct(false); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !acctM.hidden) { toggleAcct(false); acctB.focus(); } });
  acctIn.addEventListener("input", () => { S.studentName = acctIn.value; save(); syncAcct(); });
  acctIn.addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); toggleAcct(false); acctB.focus(); } });
  acctM.addEventListener("click", event => {
    const lang = event.target.closest("[data-lang]"), act = event.target.closest("[data-act]")?.dataset.act;
    if (lang) { setLanguage(lang.dataset.lang, lang); requestAnimationFrame(syncAcct); }
    if (act === "settings") { toggleAcct(false); goCabinet("settings"); }
    if (act === "sync") { toggleAcct(false); one("#sync-btn")?.click(); }
  });
  new MutationObserver(syncAcct).observe(root, { attributes: true, attributeFilter: ["lang"] });
  new MutationObserver(syncAcct).observe(document.body, { attributes: true, attributeFilter: ["class", "data-calm-page", "data-cab-tab"] });
  document.addEventListener("lessonviewchange", () => requestAnimationFrame(syncAcct));
  document.addEventListener("accountchange", syncAcct);
  syncAcct();

  /* ---------- кабинет: новый урок — поле ввода, а не тетрадь (24 ноября 2026) ----------
     Виктория: «для загрузки нового надо какой-то отдельный визуал, поле ввода может». Тетрадь «Свой урок» в сетке
     притворялась одним из уроков, хотя это действие. Теперь вверху «Уроков» поле: вставил домашку — «Создать урок».
     Логика та же, что у лендинга: текст уходит черновиком в окно «Свой урок», окно открывается и сразу собирает урок
     (с вопросом об уровне и сообщениями об ошибках); файлы уходят в то же окно и распознаются там.
     Перетаскивание — как в окне «Свой урок» и как принято: файл над любым местом кабинета — поле лаймовое, «Отпустите здесь»;
     брошенный или выбранный файл остается в поле карточкой (имя, размер, крестик), можно дописать текст;
     неподходящий — строка карандашом под полем; скриншот из буфера вставляется в поле так же */
  Object.assign(UI, {
    nbNewLabel: { ru: "Новый урок", en: "New lesson" },
    nbNewAttach: { ru: "Фото или\u00a0файл", en: "Photo or file" },
    nbNewGo: { ru: "Создать урок", en: "Create my lesson" },
    nbNewRemove: { ru: "Убрать файл", en: "Remove the file" },
    nbNewBadType: { ru: name => `«${name}» не\u00a0подойдет: нужны фото или\u00a0PDF`, en: name => `"${name}" won't work: photos or PDFs only` },
    nbNewTooBig: { ru: "На\u00a0все файлы вместе до\u00a010\u00a0МБ", en: "Up to 10 MB for all files together" },
    nbNewTooMany: { ru: "Не\u00a0больше 5\u00a0файлов", en: "Up to 5 files" },
    nbNewEmpty: { ru: "Поле пустое: вставьте текст или\u00a0прикрепите фото", en: "The box is empty: paste some text or attach a photo" },
    nbNewHint: { ru: "Например: упражнение из\u00a0учебника, список слов или\u00a0«present perfect»", en: "For example: a textbook exercise, a word list or “present perfect”" },
    nbReady: { ru: "Урок готов", en: "Your lesson is ready" },
    nbReadyOpen: { ru: "Открыть урок", en: "Open the lesson" },
    nbReadyMore: { ru: "Собрать еще один", en: "Make another" },
    nbStop: { ru: "Остановить", en: "Stop" },
    nbReadyLocal: { ru: "Урок сохранен только в\u00a0этом браузере", en: "This lesson is saved in this browser only" },
    nbReadySign: { ru: "Войти, чтобы он\u00a0был на\u00a0всех устройствах", en: "Sign in to have it on all your devices" },
    /* в поле вставлен список слов (19 декабря 2026, Виктория: выражения из сериала): рядом с «Создать урок» — второй выход,
       карточки в словарь без ИИ и ожидания; урок по тем же словам по-прежнему собирается главной кнопкой */
    nbListOffer: { ru: (n, known) => `Похоже на\u00a0список: ${countRu(n, "слово", "слова", "слов")}${known ? `, ${known}\u00a0уже в\u00a0словаре` : ""}`, en: (n, known) => `Looks like a list: ${n} ${n === 1 ? "word" : "words"}${known ? `, ${known} already saved` : ""}` },
    nbListGo: { ru: "В\u00a0словарь карточками", en: "Save as flashcards" },
    nbListTitle: { ru: n => `${countRu(n, "слово добавлено", "слова добавлены", "слов добавлено")} в\u00a0словарь`, en: n => `${n} ${n === 1 ? "word" : "words"} added to your vocabulary` },
    nbListDup: { ru: n => `${n} уже были там`, en: n => `${n} were already there` },
    nbListMissing: { ru: n => `${countRu(n, "строка", "строки", "строк")} без\u00a0перевода, подбираю…`, en: n => `${n} without a translation, translating…` },
    nbListMissingDone: { ru: "Переводы подобраны", en: "Translations added" },
    nbListMissingNoAI: { ru: n => `${countRu(n, "строка", "строки", "строк")} без\u00a0перевода: ИИ сейчас недоступен`, en: n => `${n} without a translation: AI is unavailable right now` },
    nbListOpen: { ru: "Открыть словарь", en: "Open vocabulary" },
    nbListLesson: { ru: "Собрать урок из\u00a0них", en: "Make a lesson from them" },
    nbListUndo: { ru: "Отменить", en: "Undo" },
    nbListAll: { ru: n => `Все ${countRu(n, "слово", "слова", "слов")} уже в\u00a0словаре`, en: n => `All ${n} words are already in your vocabulary` },
    nbSeriesGo: { ru: "Серия уроков по\u00a0темам", en: "A series of lessons by topic" },
    nbSeriesReady: { ru: "Серия готова", en: "Your series is ready" },
    nbSeriesTitle: { ru: n => `${countRu(n, "урок", "урока", "уроков")} по\u00a0темам`, en: n => `${n} lessons by topic` },
    nbSeriesOpen: { ru: "Открыть первый урок", en: "Open the first lesson" },
    nbSeriesCards: { ru: "Слова в\u00a0словарь карточками", en: "Save the words as flashcards" },
    nbSeriesSaved: { ru: "Серия сохранена: каждый урок соберется, когда вы\u00a0его откроете", en: "The series is saved: each lesson builds when you open it" },
    /* урок по главе из читалки: сборка начинается сама, а карточка ждет, если она не удалась, остановлена или страницу перезагрузили */
    nbChapter: { ru: "Урок по\u00a0главе", en: "Lesson on a chapter" },
    nbChapterGo: { ru: "Собрать урок", en: "Build the lesson" },
    nbChapterDrop: { ru: "Не\u00a0нужен", en: "Not needed" },
    nbChapterMeta: { ru: n => n ? `${countRu(n, "ваше слово", "ваших слова", "ваших слов")} и\u00a0предложения из\u00a0книги` : "Слова и\u00a0предложения из\u00a0книги", en: n => n ? `${n} of your words and sentences from the book` : "Words and sentences from the book" },
    nbChapterBad: { ru: "Глава не\u00a0дошла из\u00a0читалки. Вернитесь в\u00a0нее и\u00a0нажмите «Урок по\u00a0главе» еще раз", en: "The chapter did not arrive. Go back to the reader and tap the lesson button again" },
    nbSeriesBuilt: { ru: title => `Урок «${title}» готов`, en: title => `“${title}” is ready` }
  });
  /* состав готового урока одной строкой: шаги по порядку, у заданий — сколько их */
  const lessonSummary = l => stepProgress(l).map(s => s.total ? `${s.label}\u00a0${s.total}` : s.label).join(" · ");
  /* не вошли — под «Урок готов» одна строка: где лежит урок и вход, чтобы он был на всех устройствах */
  const signedIn = () => !!lsGet("hw-account-email") && !!syncCfg().code;
  const readyLocalHTML = () => signedIn() ? "" : `<p class="nb-ready-local">${t("nbReadyLocal")} · <button type="button" class="nb-ready-sign">${t("nbReadySign")}</button></p>`;
  document.addEventListener("click", event => { if (event.target.closest(".nb-ready-sign")) { event.preventDefault(); one("#lesson-composer")?.open && one("#lesson-composer .composer-close")?.click(); one("#sync-btn")?.click(); } });
  const CLIP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21 11-8.5 8.5a6 6 0 0 1-8.5-8.5l9-9a4 4 0 0 1 5.7 5.7l-9 9a2 2 0 0 1-2.8-2.8l8.4-8.4"/></svg>';
  const newBox = document.createElement("form");
  newBox.className = "nb-new";
  newBox.noValidate = true;
  newBox.innerHTML = `<label class="nb-sr" for="nb-new-text" data-ui="nbNewLabel"></label>
    <textarea id="nb-new-text" rows="2" spellcheck="false"></textarea>
    <div class="nb-new-files" hidden></div>
    <div class="nb-new-row">
      <button type="button" class="nb-new-attach" data-aria="nbNewAttach">${CLIP}<span data-ui="nbNewAttach"></span></button>
      <button type="submit" class="nb-new-go"><span data-ui="nbNewGo"></span><span aria-hidden="true">→</span></button>
    </div>
    <p class="nb-new-list" hidden><span class="nb-new-list-text"></span><button type="button" class="nb-new-list-go nb-new-list-cards" data-ui="nbListGo"></button><button type="button" class="nb-new-list-go nb-new-list-series" data-ui="nbSeriesGo" hidden></button></p>
    <p class="nb-new-hint" data-ui="nbNewHint"></p>
    <p class="nb-new-err" role="status" aria-live="polite" hidden></p>
    <input type="file" class="nb-new-file" accept="image/png,image/jpeg,image/webp,application/pdf,.png,.jpg,.jpeg,.webp,.pdf" multiple hidden>`;
  const newText = newBox.querySelector("textarea"), newFile = newBox.querySelector(".nb-new-file"), newChips = newBox.querySelector(".nb-new-files");
  const newErr = newBox.querySelector(".nb-new-err"), newGo = newBox.querySelector(".nb-new-go");
  (one("#learny-library") || homeView.firstElementChild)?.before(newBox);
  if (one("#learny-library .desk-catalog")) newBox.after(one("#learny-library .desk-catalog"));   // второй путь к уроку — сразу под полем
  let newErrKey = "", newErrArg = "";
  const syncNew = () => {
    newBox.querySelectorAll("[data-ui]").forEach(el => { el.textContent = t(el.dataset.ui); });
    newBox.querySelectorAll("[data-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.aria)));
    newText.placeholder = t("calmOwnLede");
    newBox.dataset.drop = t("nbDrop");
    if (newErrKey) newErr.textContent = t(newErrKey, newErrArg);
    renderNewFiles();
  };
  const growNew = () => { newText.style.height = "auto"; newText.style.height = Math.min(newText.scrollHeight, innerHeight * .4) + "px"; };
  const showNewErr = (key, arg = "") => { newErrKey = key; newErrArg = arg; newErr.hidden = !key; newErr.textContent = key ? t(key, arg) : ""; };
  // файлы, которые уйдут в окно «Свой урок»; ограничения те же, что у окна: фото или PDF, до 5 штук и до 10 МБ вместе
  const newFiles = [], NEW_MAX = 5, NEW_LIMIT = 10 * 1024 * 1024;
  const okNewFile = file => /^(image\/(png|jpeg|webp)|application\/pdf)$/.test(file.type) || /\.(png|jpe?g|webp|pdf)$/i.test(file.name);
  const fileSize = bytes => bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} ${S.lang === "ru" ? "КБ" : "KB"}` : `${(bytes / 1024 / 1024).toFixed(1).replace(".", S.lang === "ru" ? "," : ".")} ${S.lang === "ru" ? "МБ" : "MB"}`;
  function renderNewFiles() {
    newChips.hidden = !newFiles.length;
    newChips.innerHTML = newFiles.map((file, i) => `<span class="nb-new-chip">${CLIP}<span class="nb-new-chip-name">${escH(file.name)}</span><small>${fileSize(file.size)}</small><button type="button" data-i="${i}" aria-label="${escH(t("nbNewRemove"))}: ${escH(file.name)}">×</button></span>`).join("");
    syncNewGo();
  }
  function addNewFiles(list) {
    let key = "", arg = "";
    for (const file of list) {
      if (!okNewFile(file)) { key = "nbNewBadType"; arg = file.name; continue; }
      if (newFiles.some(f => f.name === file.name && f.size === file.size)) continue;
      if (newFiles.length >= NEW_MAX) { key = "nbNewTooMany"; break; }
      if (newFiles.reduce((sum, f) => sum + f.size, 0) + file.size > NEW_LIMIT) { key = "nbNewTooBig"; break; }
      newFiles.push(file);
    }
    showNewErr(key, arg);
    renderNewFiles();
  }
  // пустое поле: кнопка светло-серая, но нажимается и подсказывает, что вписать — как в окне «Свой урок»
  const syncNewGo = () => newGo.classList.toggle("is-empty", !newText.value.trim() && !newFiles.length);
  syncNew();
  new MutationObserver(syncNew).observe(root, { attributes: true, attributeFilter: ["lang"] });
  newText.addEventListener("input", () => { growNew(); syncNewGo(); syncListOffer(); if (newErrKey === "nbNewEmpty") { showNewErr(""); newBox.classList.remove("is-empty-err"); } });
  // список слов в поле: строкой под кнопками — сколько распознано и выход в словарь карточками
  const listOffer = newBox.querySelector(".nb-new-list"), listText = listOffer.querySelector(".nb-new-list-text");
  const listCards = listOffer.querySelector(".nb-new-list-cards"), listSeries = listOffer.querySelector(".nb-new-list-series");
  let listFresh = [], listAll = [];
  // длинный список (от 16 слов) предлагается и серией уроков по темам: в один урок ИИ берет 8–12 слов
  function syncListOffer() {
    const text = newText.value;
    listFresh = []; listAll = [];
    if (typeof looksLikeWordList === "function" && looksLikeWordList(text)) {
      listAll = parseWordList(text).items;
      const known = new Set(getVocab().map(v => v.key));
      listFresh = listAll.filter(x => !known.has(wordKey(x.en)));
    }
    const series = typeof startSeries === "function" && listAll.length >= SERIES_MIN;
    listOffer.hidden = !listFresh.length && !series;
    listCards.hidden = !listFresh.length;
    listSeries.hidden = !series;
    if (!listOffer.hidden) listText.textContent = listFresh.length ? t("nbListOffer", listAll.length, listAll.length - listFresh.length) : t("nbListAll", listAll.length);
  }
  new MutationObserver(syncListOffer).observe(root, { attributes: true, attributeFilter: ["lang"] });
  listSeries.addEventListener("click", () => {
    draftText = newText.value;
    showNewErr("");
    plannedMode = "series"; seriesIds = []; seriesFresh = listFresh.slice();
    setBuilding(true);
    startSeries(newText.value.trim());
    if (one("#parse-status").hidden) setBuilding(false);   // сборка не началась (идет другая)
  });
  document.addEventListener("seriesplanned", event => { if (plannedMode === "series") seriesIds = event.detail.ids.slice(); });
  listCards.addEventListener("click", () => {
    const text = newText.value, { added, dup } = importWordList(listFresh);
    if (!added.length) return syncListOffer();
    if (typeof renderVocabBox === "function") renderVocabBox();
    const missing = added.filter(v => !v.translation_ru).map(v => v.id);
    ready.innerHTML = `<p class="nb-new-ready-title">${t("nbListTitle", added.length)}</p>
      <p class="nb-new-ready-meta">${[dup ? t("nbListDup", dup) : "", missing.length ? t("nbListMissing", missing.length) : ""].filter(Boolean).join(" · ")}</p>
      <div class="nb-new-ready-row"><button type="button" class="nb-new-go nb-new-open"><span>${t("nbListOpen")}</span><span aria-hidden="true">→</span></button>
      <button type="button" class="nb-new-more nb-new-lesson">${t("nbListLesson")}</button><button type="button" class="nb-new-more nb-new-undo">${t("nbListUndo")}</button></div>`;
    newBox.classList.add("is-ready");
    ready.hidden = false;
    listOffer.hidden = true;
    const meta = ready.querySelector(".nb-new-ready-meta");
    const restore = () => { resetNew(); newText.value = text; growNew(); syncNewGo(); syncListOffer(); };
    ready.querySelector(".nb-new-open").addEventListener("click", () => { resetNew(); location.hash = "vocabulary"; });
    ready.querySelector(".nb-new-lesson").addEventListener("click", () => { restore(); startNew(); });
    ready.querySelector(".nb-new-undo").addEventListener("click", () => { removeWords(added.map(v => v.id)); if (typeof renderVocabBox === "function") renderVocabBox(); restore(); newText.focus(); });
    ready.querySelector(".nb-new-open").focus({ preventScroll: true });
    if (missing.length) translateMissingWords(missing).then(n => {
      if (typeof renderVocabBox === "function") renderVocabBox();
      if (!ready.contains(meta)) return;
      meta.textContent = [dup ? t("nbListDup", dup) : "", n ? t("nbListMissingDone") : t("nbListMissingNoAI", missing.length)].filter(Boolean).join(" · ");
    });
  });
  /* Текст без файлов собирается прямо в этом поле: окно поверх повторяло бы то же поле (Виктория, 28 ноября 2026).
     Работает та же сборка, что в окне «Свой урок», окно просто не показывается; ход сборки — на месте кнопки,
     «Остановить» под ним. Окно открывается, только если сборке нужен вопрос (уровень) или она не удалась:
     там текст уже лежит, и видно, что делать дальше. Файлы по-прежнему идут через окно — их надо распознать и проверить */
  const status = document.createElement("div");
  status.className = "nb-new-status";
  status.hidden = true;
  status.setAttribute("role", "status");
  status.innerHTML = `<span class="nb-new-spin spinner" aria-hidden="true"></span><span class="nb-new-progress"></span>`;
  const stop = document.createElement("button");
  stop.type = "button";
  stop.className = "nb-new-stop";
  stop.hidden = true;
  const ready = document.createElement("div");
  ready.className = "nb-new-ready";
  ready.hidden = true;
  newBox.querySelector(".nb-new-row").after(status, stop, ready);
  let inline = false, builtId = "", draftText = "";
  // сборка серии из списка или урока серии по карточке: ход показывается тут же, но дальше ведет не окно «Свой урок»
  let plannedMode = "", seriesIds = [], seriesFresh = [];
  const showNewErrText = text => { newErrKey = ""; newErr.hidden = !text; newErr.textContent = text; };
  const setBuilding = on => {
    inline = on;
    newBox.classList.toggle("is-building", on);
    newText.readOnly = on;
    status.hidden = stop.hidden = !on;
    stop.textContent = t("nbStop");
  };
  new MutationObserver(() => { status.querySelector(".nb-new-progress").textContent = one("#parse-progress")?.textContent || ""; })
    .observe(one("#parse-progress"), { childList: true, characterData: true, subtree: true });
  stop.addEventListener("click", () => one("#parse-stop")?.click());
  function showReady(id, series) {
    const l = LESSONS.find(item => item.id === id);
    if (!l) return openLesson(id);
    if (series && l.series) return showSeriesReady(l);
    ready.innerHTML = `<p class="nb-new-ready-label">${t("nbReady")}</p>
      <p class="nb-new-ready-title">${titleLines(escH(l.title))}</p>
      <p class="nb-new-ready-meta">${escH(lessonSummary(l))}</p>
      <div class="nb-new-ready-row"><button type="button" class="nb-new-go nb-new-open"><span>${t("nbReadyOpen")}</span><span aria-hidden="true">→</span></button>
      <button type="button" class="nb-new-more">${t("nbReadyMore")}</button></div>${readyLocalHTML()}`;
    newBox.classList.add("is-ready");
    ready.hidden = false;
    ready.querySelector(".nb-new-open").addEventListener("click", () => { resetNew(); openLesson(id); });
    ready.querySelector(".nb-new-more").addEventListener("click", () => { resetNew(); newText.focus(); });
    ready.querySelector(".nb-new-open").focus({ preventScroll: true });
    if (typeof renderLessonList === "function") renderLessonList();
  }
  /* серия собрана: сколько уроков и какие темы, первый открывается отсюда; слова списка, которых нет в словаре, —
     карточками одним нажатием; «Отменить» убирает всю серию и возвращает текст в поле */
  function showSeriesReady(l) {
    const all = LESSONS.filter(x => x.series?.id === l.series.id).sort((a, b) => a.series.n - b.series.n), fresh = seriesFresh, text = draftText;
    ready.innerHTML = `<p class="nb-new-ready-label">${t("nbSeriesReady")}</p>
      <p class="nb-new-ready-title">${escH(t("nbSeriesTitle", all.length))}</p>
      <p class="nb-new-ready-meta">${all.map(x => escH(stripTags(x.title))).join(" · ")}</p>
      <div class="nb-new-ready-row"><button type="button" class="nb-new-go nb-new-open"><span>${t("nbSeriesOpen")}</span><span aria-hidden="true">→</span></button>
      ${fresh.length ? `<button type="button" class="nb-new-more nb-new-cards">${t("nbSeriesCards")}</button>` : ""}<button type="button" class="nb-new-more nb-new-undo">${t("nbListUndo")}</button></div>${readyLocalHTML()}`;
    newBox.classList.add("is-ready");
    ready.hidden = false;
    ready.querySelector(".nb-new-open").addEventListener("click", () => { resetNew(); openLesson(l.id); });
    ready.querySelector(".nb-new-cards")?.addEventListener("click", event => {
      const { added } = importWordList(fresh);
      if (typeof renderVocabBox === "function") renderVocabBox();
      toast(t("vbAdded", added.length));
      event.currentTarget.remove();
      const missing = added.filter(v => !v.translation_ru).map(v => v.id);
      if (missing.length) translateMissingWords(missing).then(n => { if (typeof renderVocabBox === "function") renderVocabBox(); if (n) toast(t("vbTranslated", n)); });
    });
    ready.querySelector(".nb-new-undo").addEventListener("click", () => {
      const ids = all.map(x => x.id), gone = readJSON(VOCAB_DEL_KEY, {});
      customRaw = customRaw.filter(r => !ids.includes(r.id));
      ids.forEach(id => { gone[id] = Date.now(); delete S.progress[id]; });
      lsSet(VOCAB_DEL_KEY, JSON.stringify(gone));
      cacheCustom(); rebuildLessons(); save();
      if (typeof renderLessonList === "function") renderLessonList();
      resetNew(); newText.value = text; growNew(); syncNewGo(); syncListOffer(); newText.focus();
    });
    ready.querySelector(".nb-new-open").focus({ preventScroll: true });
    if (typeof renderLessonList === "function") renderLessonList();
  }
  function resetNew() {
    newBox.classList.remove("is-ready");
    ready.hidden = true;
    ready.innerHTML = "";
    newText.value = "";
    growNew(); syncNewGo(); syncListOffer();
  }
  document.addEventListener("lessonbuilt", event => {
    if (!inline) return;
    event.preventDefault();
    builtId = event.detail;
  });
  // сборка закончилась (строка хода скрылась): урок готов, остановлена или ей нужно окно
  new MutationObserver(() => {
    if (!inline || !one("#parse-status").hidden) return;
    setBuilding(false);
    const mode = plannedMode;
    plannedMode = "";
    if (builtId) {
      const id = builtId; builtId = ""; newText.value = "";
      // урок серии, открытый по карточке: сразу в урок, если ученик еще в кабинете; иначе — тост
      if (mode === "lesson") {
        resetNew();
        if (S.view === "home") return openLesson(id);
        if (typeof renderLessonList === "function") renderLessonList();
        return toast(t("nbSeriesBuilt", stripTags(LESSONS.find(x => x.id === id)?.title || "")));
      }
      return showReady(id, mode === "series");
    }
    const hint = one("#parse-hint"), stopped = hint?.dataset.message === "parseStopped";
    if (mode === "chapter") return showChapter(chapterDraft(), stopped ? "" : hint?.textContent || t("parseFailed"));
    if (mode) {   // сборка серии или урока серии не удалась: причина строкой под полем, окно «Свой урок» тут ни при чем
      if (mode === "series" && !seriesIds.length) { newText.value = draftText; growNew(); syncNewGo(); syncListOffer(); }
      else { newText.value = ""; growNew(); syncNewGo(); syncListOffer(); if (mode === "series") toast(t("nbSeriesSaved"), 4000); }
      if (!stopped) showNewErrText(hint?.textContent || t("parseFailed"));
      if (typeof renderLessonList === "function") renderLessonList();
      return;
    }
    if (stopped) { newText.value = draftText; growNew(); syncNewGo(); newText.focus(); return; }
    // нужен вопрос об уровне или сборка не удалась: показываем окно, текст в нем уже стоит
    newText.value = ""; growNew(); syncNewGo();
    location.hash = "new-lesson";
  }).observe(one("#parse-status"), { attributes: true, attributeFilter: ["hidden"] });
  function startNew() {
    const text = newText.value.trim(), files = newFiles.splice(0);
    // пустая отправка: поле на миг обводится карандашом, строка говорит, что сделать, а не повторяет подсказку
    if (!text && !files.length) { showNewErr("nbNewEmpty"); newBox.classList.remove("is-empty-err"); void newBox.offsetWidth; newBox.classList.add("is-empty-err"); newText.focus(); return; }
    if (!files.length) {
      const area = one("#paste-area");
      draftText = newText.value;
      showNewErr("");
      area.value = text;
      area.dispatchEvent(new Event("input", { bubbles: true }));
      setBuilding(true);
      one("#parse-btn").click();
      if (one("#parse-status").hidden) setBuilding(false);   // сборка не началась (например, нет ключа): дальше окно
      return;
    }
    try { if (text) sessionStorage.setItem("learny-draft", text); } catch {}
    newText.value = "";
    growNew();
    showNewErr("");
    renderNewFiles();
    location.hash = "new-lesson";   // роутер откроет окно «Свой урок» и вставит черновик
    setTimeout(() => {
      if (files.length) {
        const input = one("#material-input"), box = new DataTransfer();
        files.forEach(file => box.items.add(file));
        input.files = box.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
      // окно получило текст и файлы — дальше то же, что нажать в нем главную кнопку: распознать файлы или собрать урок
      setTimeout(() => one("#parse-btn")?.click(), files.length ? 120 : 0);
    }, 80);
  }
  document.addEventListener("lessonplanned", event => {
    if (!one("#parse-status").hidden) return;   // идет другая сборка: ядро попробует само и скажет, что занято
    event.preventDefault();
    if (S.view !== "home") show("home");
    plannedMode = "lesson";
    showNewErr("");
    setBuilding(true);
    buildPlannedLesson(event.detail);
    if (one("#parse-status").hidden) { setBuilding(false); plannedMode = ""; return; }
    newBox.scrollIntoView({ block: "start", behavior: "smooth" });
  });
  /* глава из читалки: ход сборки на том же месте, где собираются остальные уроки */
  function startChapter(ch) {
    if (!ch) return;
    if (S.view !== "home") show("home");
    if (!one("#parse-status").hidden) return showChapter(ch);   // идет другая сборка: глава подождет
    resetNew();
    showNewErr("");
    plannedMode = "chapter";
    setBuilding(true);
    buildChapterLesson(ch);
    if (one("#parse-status").hidden) { setBuilding(false); plannedMode = ""; return; }
    newBox.scrollIntoView({ block: "center" });
  }
  function showChapter(ch, problem = "") {
    if (!ch) return;
    ready.innerHTML = `<p class="nb-new-ready-label">${t("nbChapter")}</p>
      <p class="nb-new-ready-title">${escH(chapterName(ch))}</p>
      <p class="nb-new-ready-meta" role="status">${escH(problem || t("nbChapterMeta", ch.words.length))}</p>
      <div class="nb-new-ready-row"><button type="button" class="nb-new-go nb-new-open"><span>${t("nbChapterGo")}</span><span aria-hidden="true">→</span></button>
      <button type="button" class="nb-new-more">${t("nbChapterDrop")}</button></div>`;
    newBox.classList.add("is-ready");
    ready.hidden = false;
    ready.querySelector(".nb-new-open").addEventListener("click", () => startChapter(ch));
    ready.querySelector(".nb-new-more").addEventListener("click", () => { chapterDrop(); resetNew(); });
  }
  const takeChapter = () => openChapterLink().then(ch => ch ? startChapter(ch) : showNewErr("nbChapterBad"));
  document.addEventListener("chapterlink", takeChapter);
  if (chapterLink) takeChapter(); else showChapter(chapterDraft());
  setTimeout(openFromReader);   // после всего файла: открытый урок трогает то, что объявлено ниже
  newBox.addEventListener("submit", event => { event.preventDefault(); startNew(); });
  newText.addEventListener("keydown", event => { if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) { event.preventDefault(); startNew(); } });
  newBox.querySelector(".nb-new-attach").addEventListener("click", () => newFile.click());
  newFile.addEventListener("change", () => { addNewFiles(newFile.files); newFile.value = ""; newText.focus(); });
  newChips.addEventListener("click", event => {
    const button = event.target.closest("[data-i]");
    if (!button) return;
    newFiles.splice(+button.dataset.i, 1);
    showNewErr("");
    renderNewFiles();
    newText.focus();
  });
  // скриншот или файл из буфера обмена вставляется в поле так же, как перетащенный
  newText.addEventListener("paste", event => {
    const files = [...(event.clipboardData?.files || [])];
    if (!files.length) return;
    if (!event.clipboardData.getData("text")) event.preventDefault();
    addNewFiles(files);
  });
  // перетаскивание файла над любым местом кабинета: поле становится целью, бросить можно куда угодно на странице
  const onCabinet = () => document.body.classList.contains("home") && document.body.dataset.calmPage === "cabinet" && !one("#lesson-composer")?.open;
  const carriesFiles = event => [...(event.dataTransfer?.types || [])].includes("Files");
  // пока файл над страницей, браузер шлет dragover без остановки; пропали эти сигналы — файл увели за окно или отпустили.
  // Так одинаково в Chrome и Safari: Safari не сообщает, куда ушел курсор, и по dragleave состояние мигало и пропадало
  let dragTimer = 0;
  const endDrag = () => { clearTimeout(dragTimer); newBox.classList.remove("is-dragging"); };
  const holdDrag = () => { newBox.classList.add("is-dragging"); clearTimeout(dragTimer); dragTimer = setTimeout(endDrag, 300); };
  addEventListener("dragenter", event => { if (onCabinet() && carriesFiles(event)) holdDrag(); });
  addEventListener("dragover", event => { if (onCabinet() && carriesFiles(event)) { event.preventDefault(); event.dataTransfer.dropEffect = "copy"; holdDrag(); } });
  addEventListener("drop", event => {
    if (!newBox.classList.contains("is-dragging")) return;
    event.preventDefault();
    endDrag();
    if (event.dataTransfer?.files.length) { addNewFiles(event.dataTransfer.files); newText.focus(); }
  });
  addEventListener("dragend", endDrag);

  /* ---------- окно «Свой урок» — «открытка» из пробы A ----------
     Карточка в лаймовой рамке. Под полем — файл и ограничение одной строкой, ниже кнопка во всю ширину.
     Окно вырастает из кнопки, которая его открыла, и при закрытии уходит обратно в нее. Логику окна не трогаем:
     показ и закрытие идут через те же showModal и close, движение оборачивает их */
  const composer = one("#lesson-composer");
  if (composer) {
    const panel = composer.querySelector(".learny-own"), card = document.createElement("div");
    card.className = "nb-card";
    card.append(...panel.childNodes);
    panel.append(card);
    const scrim = document.createElement("div");
    scrim.className = "nb-scrim";
    scrim.setAttribute("aria-hidden", "true");
    composer.prepend(scrim);
    const frame = card.querySelector(".learny-editor-frame"), field = one("#material-composer"), text = one("#paste-area"), go = one("#parse-btn");
    const row = document.createElement("div");
    row.className = "nb-attach-row";
    row.append(one("#material-input"), one("#material-attach"), one("#material-help"));
    frame.after(row);
    card.querySelector(".drop-actions").prepend(go);
    // пустое поле: кнопка светло-серая, но нажимается и подсказывает, что вписать
    const syncGo = () => go.classList.toggle("nb-empty", !text.value.trim() && !field.querySelector(".material-file"));
    text.addEventListener("input", syncGo);
    // файлы еще не распознаны: строка «файлы уйдут на сервер…» в поле не нужна, это сказано последней строкой окна
    const syncFiles = () => { syncGo(); field.toggleAttribute("data-pending", materialDraft.files.some(f => !f.inserted)); };
    new MutationObserver(syncFiles).observe(one("#material-files"), { childList: true });
    // поле растет по мере набора, но не выше 40% экрана
    const growField = () => { text.style.height = "auto"; text.style.height = Math.min(text.scrollHeight + 3, innerHeight * .4) + "px"; };
    text.addEventListener("input", growField);
    // текст длиннее поля: край, за которым еще есть строки, растворяется, а не режет строку пополам
    const syncFade = () => {
      const rest = text.scrollHeight - text.clientHeight - text.scrollTop;
      text.toggleAttribute("data-fade-top", text.scrollTop > 1);
      text.toggleAttribute("data-fade-bottom", rest > 1);
    };
    text.addEventListener("scroll", syncFade, { passive: true });
    text.addEventListener("input", syncFade);
    new ResizeObserver(syncFade).observe(text);
    // урок собран: окно не закрывается молча, а говорит, что получилось, и открывает урок по кнопке
    const readyBox = document.createElement("div");
    readyBox.className = "nb-ready";
    readyBox.hidden = true;
    card.append(readyBox);
    document.addEventListener("lessonbuilt", event => {
      if (!composer.open || event.defaultPrevented) return;
      event.preventDefault();
      const id = event.detail, l = LESSONS.find(item => item.id === id);
      if (!l) return openLesson(id);
      readyBox.innerHTML = `<p class="nb-ready-label">${t("nbReady")}</p><h2 class="nb-ready-title">${titleLines(escH(l.title))}</h2>
        <p class="nb-ready-meta">${escH(lessonSummary(l))}</p>
        <button type="button" class="primary-btn nb-ready-open">${t("nbReadyOpen")} <span aria-hidden="true">→</span></button>${readyLocalHTML()}`;
      card.classList.add("is-ready");
      readyBox.hidden = false;
      readyBox.querySelector(".nb-ready-open").addEventListener("click", () => openLesson(id));
      readyBox.querySelector(".nb-ready-open").focus({ preventScroll: true });
    });
    composer.addEventListener("close", () => { card.classList.remove("is-ready"); readyBox.hidden = true; readyBox.innerHTML = ""; });
    const syncDrop = () => { field.dataset.drop = t("nbDrop"); };
    new MutationObserver(syncDrop).observe(root, { attributes: true, attributeFilter: ["lang"] });
    syncDrop();

    // кто открыл окно: ссылка «Свой урок» в шапке, «Новый урок» в кабинете, разделитель «Свой урок» на главной
    let launcher = null, closing = null;
    document.addEventListener("click", event => {
      const button = event.target.closest?.(".nb-own, .desk-create, .nb-own-row, .nb-new");
      // ссылка в шапке и разделитель нажимают спрятанную «Новый урок» скриптом: окно растет из того, что видно
      if (button && button.getClientRects().length) launcher = button;
    }, true);
    const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visible = el => el && el.isConnected && document.body.classList.contains("home") && el.getClientRects().length && el.getBoundingClientRect().width > 0;
    function fly(reverse) {
      if (still()) return Promise.resolve();
      const from = visible(launcher) ? launcher.getBoundingClientRect() : null, w = panel.getBoundingClientRect();
      let frames;
      if (from) {
        const dx = from.left + from.width / 2 - (w.left + w.width / 2), dy = from.top + from.height / 2 - (w.top + w.height / 2);
        frames = [
          { transform: `translate(${dx}px, ${dy}px) scale(${from.width / w.width}, ${from.height / w.height})`, borderRadius: "40px" },
          { transform: "translate(0, 0) scale(1, 1)", borderRadius: "24px" }
        ];
      } else {
        // открыли не кнопкой (ссылка с лендинга, «назад» в истории): окно просто проявляется
        frames = [{ transform: "scale(.94)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }];
      }
      const motion = panel.animate(reverse ? frames.reverse() : frames, {
        duration: reverse ? (from ? 320 : 200) : (from ? 560 : 300),
        easing: reverse ? "cubic-bezier(.4,0,.6,1)" : "cubic-bezier(.2,1.15,.35,1)", fill: "both"
      });
      return motion.finished.then(() => motion.cancel(), () => {});
    }
    const show = composer.showModal.bind(composer), shut = composer.close.bind(composer);
    composer.showModal = () => {
      if (closing) { closing = null; panel.getAnimations().forEach(a => a.cancel()); }
      if (!composer.open) show();
      syncGo();
      growField();
      composer.getBoundingClientRect();
      const grow = fly(false);
      requestAnimationFrame(() => composer.classList.add("nb-on"));
      grow.then(() => { if (composer.open && !closing) text.focus({ preventScroll: true }); });
    };
    composer.close = () => {
      if (!composer.open || closing) return;
      composer.classList.remove("nb-on");
      const back = launcher;
      const done = closing = fly(true).then(() => {
        if (closing !== done) return;
        closing = null;
        shut();
        if (visible(back)) back.focus({ preventScroll: true });
      });
    };
    // ссылка с лендинга (#new-lesson) открывает окно еще до этого скрипта: проявляем его здесь
    if (composer.open) composer.showModal();
  }

  /* ---------- очередь: пометки ставятся после отрисовки шага ---------- */
  let queued = 0;
  function marks(records) {
    queued = 0;
    const onResults = S.view === "report" || (S.view === "speak" && one("#speak-card .done-card"));
    marginBlot.hidden = !(onResults && lessonCompletion(stepProgress(lesson())).complete);
    if (typing) keyboard();   // ответили с клавиатуры: поле ушло вместе с вопросом, экран снова полный
    markTabs();
    markDrill();
    markMatch();
    markSpeak();
    markReport();
    syncHead();
    dock();
    fitSpeak();
    placeTold();
    turnQuestion(Array.isArray(records) ? records : []);
    watchTold(one(`#${S.view}-card`));
  }
  // Safari показывает нажатие кнопок, только если страница слушает касания
  document.addEventListener("touchstart", () => {}, { passive: true });
  /* Клавиатура телефона (22 декабря 2026, замерено в Safari на iPhone). Поле стоит внизу, и Safari, показывая его, прокручивал
     страницу на высоту клавиатуры: предложение уходило за верхний край, ответ писали вслепую. Пока пишут, экран ужимается до
     видимой части: сверху прогресс и предложение, над клавишами одна строка — поле и галочка «Проверить» внутри него, как в
     мессенджере. Варианты, подсказка и «Не знаю» спрятаны: человек уже решил написать сам. Закрыл клавиатуру — все вернулось */
  const seen = window.visualViewport;
  // whole — экран без клавиатуры: при открытой Safari отдает в innerHeight только видимую часть; waiting — нажали, клавиатура поднимается
  let typing = false, waiting = 0, whole = innerHeight;
  const WRITE = "#drill-card .answer-row input:not(:disabled), #speak-card .sp-text:not([readonly])";
  const typingField = () => phoneHead.matches && document.activeElement?.closest?.(WRITE);
  // едут строка прогресса, задание и само поле; строку поля в тренажере целиком не двигаем: в ней лежит кнопка, прибитая к низу экрана
  const RIDE = { drill: [".nb-head-steps", "#drill-card > .q-sentence", "#drill-input"], speak: [".nb-head-steps", "#speak-card > .speak-q", "#speak-card > .sp-field"] };
  const spot = (el, add = 0) => { const box = el?.getBoundingClientRect(); return box && { top: box.top + add, height: box.height }; };
  function fitKeys(on, tall = seen.height, tapped = false, was = null) {
    if (on) root.style.setProperty("--nb-vh", `${Math.round(tall)}px`);
    if (on === typing) return;
    const stay = (RIDE[S.view] || []).map(sel => one(sel)), from = was || stay.map(el => spot(el, tapped ? 0 : scrollY));
    typing = on;
    root.classList.toggle("nb-typing", on);
    if (scrollY) scrollTo(0, 0);
    dispatchEvent(new Event("scroll"));   // линия над нижней полосой пересчитывается по новой раскладке
    if (calmMotion.matches) return;
    const move = { duration: 340, easing: PUSH }, slide = shift => [{ translate: `0 ${shift}px` }, { translate: "0 0" }];
    const moves = stay.map((el, k) => el && from[k] && { el, shift: from[k].top - el.getBoundingClientRect().top, tall: from[k].height }).filter(m => m && (m.shift || m.el.matches(".sp-field")));
    // поле письменного ответа не подменяет «Написать ответ», а раскрывается из него
    const path = ({ el, shift, tall }) => el.matches(".sp-field")
      ? [{ translate: `0 ${shift}px`, clipPath: `inset(0 0 ${el.offsetHeight - tall}px 0 round ${Math.min(28, tall / 2)}px)` }, { translate: "0 0", clipPath: "inset(0 0 0px 0 round 20px)" }] : slide(shift);
    if (on) {
      /* Если раскладку меняет сама клавиатура, Safari показывает ее сразу, а начатое тут же движение — на три кадра позже, и все
         успевало мигнуть на новом месте. Тогда сначала сдвиг стоит в стиле, а движение начинается, когда эта раскладка уже на экране */
      const row = one("#drill-card > .answer-row"), field = moves.find(m => m.el.id === "drill-input");
      const start = () => {
        root.classList.remove("nb-lift");
        for (const { el, shift, tall } of moves) if (el !== field?.el) el.animate(path({ el, shift, tall }), move);
        if (field) row.animate(slide(field.shift), { ...move, pseudoElement: "::before" });
      };
      if (tapped) start();
      else {
        for (const { el, shift } of moves) (el === field?.el ? row : el).style.setProperty("--from", `${shift}px`);
        root.classList.add("nb-lift");
        requestAnimationFrame(() => requestAnimationFrame(start));
      }
      one(S.view === "speak" ? "#s-check" : "#check-btn")?.animate([{ opacity: 0, scale: .6 }, { opacity: 1, scale: 1 }], { duration: 220, delay: 260, easing: POP, fill: "backwards" });
      return;
    }
    for (const m of moves) m.el.animate(path(m), move);
    // остальное проявляется, когда предложение и поле уже прошли мимо
    for (const el of [one("#tabs-row"), ...document.querySelectorAll("#drill-card > :is(.q-counter, .chips), #drill-card .nb-foot-proxy, #idk-btn, #check-btn, #speak-card > :is(.q-counter, .speak-how, .speak-words, .nb-tips), #speak-card > :is(.sp-actions, .nav-row) > :is(.ghost-btn, .primary-btn)")])
      if (el?.offsetWidth) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, delay: el.matches(".chips, .nb-foot-proxy") ? 180 : 80, easing: EASE, fill: "backwards" });
  }
  function keyboard() {
    const covered = Math.round(whole - seen.height * seen.scale), open = covered > 120, field = typingField();
    if (!typing && !open) whole = Math.max(innerHeight, seen.height);
    if (open && field) { clearTimeout(waiting); waiting = 0; lsSet("nb-keys", covered); }
    if (!waiting || !field) fitKeys(!!field && open);
  }
  /* Курсор Safari рисует сам и за движением не успевает. Поэтому, пока клавиатура поднимается, вместо поля едет его точный вид,
     а само поле показывается уже на месте — или с первой буквой */
  function hush(field) {
    const row = field.closest(".answer-row, .sp-field"), show = () => { delete row.dataset.hush; };
    if (field.dataset.start) field.placeholder = field.dataset.start;   // «Начните так» — прямо в поле, с которого и начинают
    row.dataset.hush = field.value || field.placeholder;
    row.classList.toggle("has-text", !!field.value);
    field.addEventListener("input", show, { once: true });
    clearTimeout(hush.wait);
    hush.wait = setTimeout(show, 480);
  }
  if (seen) {
    seen.addEventListener("resize", keyboard);
    /* Safari прокручивает страницу к полю, в которое нажали. Поэтому экран ужимается сразу по касанию, на высоту клавиатуры
       с прошлого раза: к ее появлению поле уже на видном месте, и прокручивать нечего */
    const finger = () => phoneHead.matches && !matchMedia("(hover: hover)").matches;
    const rise = was => {
      clearTimeout(waiting);
      waiting = setTimeout(() => { waiting = 0; keyboard(); }, 900);   // подключена обычная клавиатура: экран возвращается
      fitKeys(true, whole - (+lsGet("nb-keys") || 336), true, was);
    };
    document.addEventListener("mousedown", event => {
      const field = event.target.closest?.(WRITE) || event.target.closest?.("#speak-card > .sp-field")?.querySelector(".sp-text:not([readonly])");
      if (!field || field === document.activeElement || !finger()) return;
      event.preventDefault();
      hush(field);
      rise();
      field.focus({ preventScroll: true });
      field.setSelectionRange(field.value.length, field.value.length);
    });
    // «Написать ответ»: поле раскрывается из самой кнопки и сразу встает над будущей клавиатурой
    let pill = null;
    document.addEventListener("click", event => {
      const button = finger() && event.target.closest?.("#s-type");
      pill = button ? [one(".nb-head-steps"), one("#speak-card > .speak-q"), button].map(el => spot(el)) : null;
    }, true);
    document.addEventListener("click", () => {
      if (pill && typingField()) rise(pill);
      pill = null;
    });
    document.addEventListener("focusin", () => { const field = typingField(); if (field && !typing) hush(field); });
    document.addEventListener("focusout", () => setTimeout(keyboard, 60));
    addEventListener("scroll", () => { if (typing && scrollY && document.body.offsetHeight <= seen.height + 1) scrollTo(0, 0); });
  }
  function queueMarks() { if (!queued) queued = requestAnimationFrame(marks); }

  /* ---------- движение: вопрос, шаг, выбранный пункт ----------
     Переход говорит, куда человек перешел: следующий вопрос входит справа, прошлый слева, новый шаг проявляется на том же листе,
     пилюля выбранного пункта переезжает к новому. Что не поменялось (шапка с крестиком и прогрессом), стоит на месте.
     На телефоне вопрос — страница, как в приложениях iOS (22 декабря 2026, Виктория прислала запись Preply: «чтобы все было
     очень нативно»): новая приезжает справа и закрывает прежнюю, прежняя уходит на треть вслед и темнеет. Кривая листов
     и страниц iOS: половина пути за 80 мс из 500, поэтому переход чувствуется сразу и не дергается в конце */
  const PUSH = "cubic-bezier(.32, .72, 0, 1)", POP = "cubic-bezier(.34, 1.5, .64, 1)", TURN = { duration: 500, easing: PUSH };
  const enter = (parts, from) => parts.forEach(part =>
    part.animate([{ offset: 0, opacity: 0, ...(from && { translate: `${from}px 0` }) }], { duration: 180, easing: EASE }));
  // все, что едет вместе со страницей; прибитые к низу кнопки едут сами, иначе они встали бы в ряд, внутри которого лежат
  const moving = el => pinned(el) ? [el]
    : getComputedStyle(el).display === "contents" || [...el.querySelectorAll("button")].some(pinned) ? [...el.children].flatMap(moving) : [el];
  // каким был экран до нажатия: по этому месту прежний вопрос уезжает
  let before = null;
  function remember() {
    const card = one(`#${S.view}-card`);
    before = card && { typing, at: card.getBoundingClientRect(), body: document.body.className, aside: card.style.getPropertyValue("--nb-aside") };
  }
  for (const type of ["click", "keydown"]) document.addEventListener(type, remember, true);
  /* Прежний вопрос — те самые узлы, которые отрисовка убрала. На время перехода они живут в слое поверх страницы внутри копии
     своей вложенности (стили урока держатся на ней), нажать в слое ничего нельзя */
  function ghost(card, nodes) {
    one(".nb-ghost")?.remove();
    const layer = document.createElement("div"), page = document.createElement("div");
    layer.className = "nb-ghost";
    page.className = "nb-ghost-page";
    layer.inert = true;
    layer.setAttribute("aria-hidden", "true");
    layer.addEventListener("click", event => event.stopImmediatePropagation(), true);
    let inner = card.cloneNode(false);
    inner.classList.remove("nb-anim");
    for (const side of ["left", "top", "width", "height"]) inner.style[side] = `${before.at[side]}px`;
    inner.style.setProperty("--nb-aside", before.aside);
    inner.append(...nodes);
    for (let el = card.parentElement; el && el !== root; el = el.parentElement) {
      const wrap = el.cloneNode(false);
      if (el === document.body) wrap.className = before.body;
      wrap.hidden = el.tagName === "SECTION";   // общий скрипт ищет прибитые кнопки в видимом шаге: копия ему видимой не кажется
      wrap.append(inner);
      inner = wrap;
    }
    const bar = one("body > .learny-actionbar").cloneNode(false);
    inner.append(bar);
    page.append(inner);
    layer.append(page);
    document.body.append(layer);
    return { layer, page };
  }
  const drop = (layer, motion) => motion.finished.then(() => layer.remove(), () => layer.remove());
  function turnPage(card, nodes, forward) {
    const wide = innerWidth, top = Math.max(0, one("header.top").getBoundingClientRect().bottom), { layer, page } = ghost(card, nodes);
    const parts = [...card.children].flatMap(moving);
    if (forward) {
      parts.forEach(part => part.animate([{ translate: `${wide}px 0` }, { translate: "0 0" }], TURN));
      page.animate([{ translate: "0 0" }, { translate: `${-wide * .3}px 0` }], TURN);
      drop(layer, layer.animate([{ clipPath: `inset(${top}px 0 0 0)`, backgroundColor: "rgba(26,23,28,0)" }, { clipPath: `inset(${top}px ${wide}px 0 0)`, backgroundColor: "rgba(26,23,28,.06)" }], { ...TURN, fill: "forwards" }));
    } else {
      layer.classList.add("nb-over");
      layer.style.clipPath = `inset(${top}px 0 0 0)`;
      parts.forEach(part => part.animate([{ translate: `${-wide * .3}px 0` }, { translate: "0 0" }], TURN));
      drop(layer, page.animate([{ translate: "0 0" }, { translate: `${wide}px 0` }], { ...TURN, fill: "forwards" }));
    }
  }
  /* ответ проверен: варианты гаснут, снизу поднимается лист с разбором вместе с полосой под кнопкой */
  function riseTold(card, nodes) {
    const told = toldOf(card), bar = one("body > .learny-actionbar");
    if (nodes) { const { layer } = ghost(card, nodes); layer.classList.add("nb-under"); drop(layer, layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: EASE, fill: "forwards" })); }
    if (!document.body.classList.contains("nb-told")) return;
    // длинный диалог на низком экране: вердикт оставался под кнопкой — страница поднимается ровно настолько, чтобы он был виден
    const shown = bar.getBoundingClientRect().top - told.getBoundingClientRect().top, need = 88 - shown;
    if (need > 0) scrollTo({ top: scrollY + need, behavior: "smooth" });
    const far = innerHeight - told.getBoundingClientRect().top, move = { duration: 440, easing: PUSH };
    if (far <= 0) return;   // разбор начинается ниже экрана
    told.animate([{ translate: `0 ${far}px` }, { translate: "0 0" }], move);
    bar.animate([{ translate: "0 100%" }, { translate: "0 0" }], move);
  }
  // «Сказать еще раз»: прошлый разбор уходит вниз, под ним уже стоит вопрос
  function sinkTold(card, nodes) {
    const { layer, page } = ghost(card, nodes);
    layer.classList.add("nb-sink");
    drop(layer, page.animate([{ translate: "0 0" }, { translate: `0 ${innerHeight}px` }], { duration: 440, easing: PUSH, fill: "forwards" }));
  }
  /* ИИ дописал объяснение: лист дорастает вверх, а не перескакивает */
  let toldAt = null;
  const toldGrow = new ResizeObserver(([{ target }]) => {
    const top = target.offsetTop, was = toldAt;
    toldAt = top;
    if (was !== null && was > top && !calmMotion.matches) target.animate([{ translate: `0 ${was - top}px` }, { translate: "0 0" }], { duration: 320, easing: PUSH });
  });
  function watchTold(card) {
    const told = phoneHead.matches && document.body.classList.contains("nb-told") ? toldOf(card) : null;
    if (watchTold.on === told) return;
    toldGrow.disconnect();
    toldAt = null;
    if (watchTold.on = told) toldGrow.observe(told);
  }
  /* итог собирается по очереди: заголовок, счет, разбор, последней — кнопка. Нажатие показывает все сразу */
  function stageDone(card) {
    const done = card.querySelector(":scope > .done-card");
    if (!done || calmMotion.matches) return;
    let at = 120;
    const parts = [...done.children].flatMap(part => part.matches(".report-summary, .done-actions") ? [...part.children] : [part]);
    for (const part of [...parts.filter(p => !p.closest(".done-actions")), ...parts.filter(p => p.closest(".done-actions"))]) {
      part.animate([{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }], { duration: 420, delay: at, easing: PUSH, fill: "backwards" });
      const value = part.querySelector?.(":scope > .value"), n = +value?.textContent;
      if (n > 1) countUp(value, n, at);
      at += part.closest(".review-list, .done-actions") ? 60 : 140;
    }
  }
  function countUp(el, n, delay) {
    const start = performance.now() + delay, time = 640;
    el.textContent = 0;
    const step = now => {
      const k = Math.min(1, Math.max(0, (now - start) / time));
      el.textContent = done || !el.isConnected ? n : Math.round(n * (1 - (1 - k) ** 3));
      if (k < 1 && !done && el.isConnected) requestAnimationFrame(step);
    };
    let done = false;
    document.addEventListener("pointerdown", () => { done = true; }, { capture: true, once: true });
    requestAnimationFrame(step);
  }
  document.addEventListener("pointerdown", () => one(".learny-stage:not([hidden]) .done-card")?.getAnimations({ subtree: true }).forEach(a => { try { a.finish(); } catch {} }), true);
  let turned = null, shownView = S.view;
  function turnQuestion(records) {
    const card = one(`#${S.view}-card`), p = prog()?.[S.view], was = turned;
    // в «Говорении» ответ есть и во время второй попытки: разбор на экране только в покое
    const done = !!p && (S.view === "speak" ? speakUI.mode === "idle" && !!p.answers?.[p.i] : p.i in (p.answered || {}));
    turned = card && p ? { at: `${S.lessonId}|${S.view}`, i: p.i, done } : null;
    if (!was || was.at !== turned?.at) return;
    // отрисовка заменяет карточку целиком: убранное и есть прежний вопрос
    const nodes = records.find(r => r.target === card && [...r.removedNodes].some(n => n.matches?.(".q-counter, .done-card")))?.removedNodes;
    const moved = was.i !== turned.i, phone = phoneHead.matches && document.body.classList.contains("learny-lesson-mode");
    // к новому вопросу — с его начала, а не с того места, где дочитали прошлый разбор
    if (moved && card.getBoundingClientRect().top < one("header.top").getBoundingClientRect().bottom && scrollY) scrollTo({ top: 0, behavior: "instant" });
    if (calmMotion.matches) return;
    if (moved) stageDone(card);
    if (moved && phone && nodes && before && !before.typing) turnPage(card, nodes, turned.i > was.i);
    else if (moved) enter([...card.children].filter(part => !part.matches(".q-counter, .nav-row, .nb-gone")).flatMap(loose), turned.i > was.i ? 16 : -16);
    else if (phone && !was.done && turned.done && before) riseTold(card, before.typing ? null : nodes);   // при наборе вариантов на экране не было
    else if (phone && was.done && !turned.done && before && nodes) sinkTold(card, nodes);
  }
  /* «Слова»: верно, и читать нечего — следующее слово приезжает само, как в Preply. «Дальше» заполняется, пока идет время, и нажимается
     раньше. Коснулся экрана или нажал клавишу — остаемся: человек что-то рассматривает. Ошибка всегда ждет */
  let going = 0;
  function goOnItself(card) {
    stay();
    const next = card.querySelector("#m-next");
    if (!next || calmMotion.matches || !card.querySelector(".hand-verdict.good") || card.querySelector(".match-feedback .why")) return;
    next.classList.add("nb-going");
    going = setTimeout(() => {
      if (!next.isConnected || !next.classList.contains("nb-going")) return;
      dockTap = { at: performance.now(), text: next.textContent.trim() };   // палец мог уже идти к «Дальше», а под ним теперь «Не знаю»
      next.click();
    }, 1400);
  }
  function stay() { clearTimeout(going); one(".nb-going")?.classList.remove("nb-going"); }
  for (const type of ["pointerdown", "keydown", "wheel"]) document.addEventListener(type, event => { if (going && !event.target.closest?.(".nb-going")) stay(); }, { capture: true, passive: true });
  document.addEventListener("lessonviewchange", ({ detail: view }) => {
    const same = view === shownView;
    shownView = view;
    if (!same && !calmMotion.matches) enter(loose(one(`#view-${view}`)));
  });
  // вкладки кабинета и каталог: под плашкой разделов меняется страница, сама плашка стоит
  new MutationObserver(records => {
    if (S.view !== "home" || calmMotion.matches) return;
    if (records.some(r => r.oldValue && r.oldValue !== document.body.getAttribute(r.attributeName))) enter([...homeView.children].filter(part => part !== appNav && part.offsetWidth));
  }).observe(document.body, { attributes: true, attributeFilter: ["data-cab-tab", "data-calm-page"], attributeOldValue: true });
  const PICKED = ':is([aria-selected="true"], [aria-current="page"], [aria-pressed="true"])';
  new MutationObserver(records => {
    if (calmMotion.matches) return;
    // одним разом меняются и скрытые копии вкладок, поэтому берем пару «было — стало» в каждой видимой плашке
    for (const { target: on, attributeName, oldValue } of records) {
      if (!on.offsetWidth || !on.matches(PICKED) || oldValue === on.getAttribute(attributeName)) continue;
      const off = records.find(r => r.target.parentElement === on.parentElement && /^(true|page)$/.test(r.oldValue) && !r.target.matches(PICKED))?.target;
      if (!off?.offsetWidth || getComputedStyle(on, "::before").position !== "absolute") continue;
      const a = off.getBoundingClientRect(), b = on.getBoundingClientRect();
      const box = (el, r) => ({ width: `${r.width}px`, height: `${r.height}px`, backgroundColor: getComputedStyle(el).getPropertyValue("--pill").trim() });
      on.animate([{ ...box(off, a), translate: `${a.left - b.left}px ${a.top - b.top}px` }, { ...box(on, b), translate: "0 0" }], { duration: 240, easing: EASE, pseudoElement: "::before" });
    }
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["aria-selected", "aria-current", "aria-pressed"], attributeOldValue: true });
  for (const id of ["#drill-card", "#match-card", "#speak-card", "#report-card"]) new MutationObserver(marks).observe(one(id), { childList: true });
  // подсказка и правило открываются без перерисовки карточки: нижняя строка и пометка у предложения пересобираются по их изменению
  for (const id of ["#hint-text", "#rule-box"]) new MutationObserver(queueMarks).observe(one(id), { childList: true });

  /* перевод по нажатию не обнаруживался (на телефоне нет наведения): над теорией пометка карандашом, пока ученик
     ни разу не открыл перевод; после первого — больше не появляется (28 ноября 2026) */
  const TR_SEEN = "hw-tr-seen";
  const trNote = document.createElement("p");
  trNote.className = "nb-tr-hint";
  const placeTrNote = () => {
    const body = one("#theory-body");
    if (!body) return;
    if (lsGet(TR_SEEN) || S.view !== "theory" || !body.querySelector(".tr")) { trNote.remove(); return; }
    trNote.textContent = t("nbTrHint");
    if (body.previousElementSibling !== trNote) body.before(trNote);
  };
  // пометка гаснет, а ее место остается до смены экрана: уйди она сразу вместе с местом, лист подпрыгнул бы на строку
  // и нажатая фраза ушла бы из-под пальца (21 декабря 2026)
  document.addEventListener("click", event => {
    if (!event.target.closest?.(".tr") || lsGet(TR_SEEN)) return;
    lsSet(TR_SEEN, "1");
    trNote.classList.add("nb-out");
  });
  document.addEventListener("lessonviewchange", () => { placeTrNote(); requestAnimationFrame(placeTrNote); });
  placeTrNote();
  new MutationObserver(placeTrNote).observe(root, { attributes: true, attributeFilter: ["lang"] });
  // теория длинная, а оглавления в сайдбаре нет: у шага «Теория» тонкая полоса — сколько уже прочитано
  const readTheory = () => {
    if (S.view !== "theory") return;
    const body = one("#theory-body"), tab = one('#tabs .tab[data-view="theory"]');
    if (!body || !tab) return;
    // от начала страницы: пока теорию не листали, линии нет, полная — когда низ теории дошел до низа окна
    const end = body.getBoundingClientRect().bottom + scrollY - innerHeight;
    tab.style.setProperty("--read", Math.max(0, Math.min(1, scrollY / Math.max(1, end))).toFixed(3));
  };
  addEventListener("scroll", readTheory, { passive: true });
  document.addEventListener("lessonviewchange", () => { readTheory(); requestAnimationFrame(readTheory); });
  // телефон: строка шагов прокручивается, текущий шаг — в середину строки
  const centerStep = () => { const tab = one('#tabs .tab[aria-selected="true"]'), row = one("#tabs"); if (tab && row && row.scrollWidth > row.clientWidth) row.scrollLeft = tab.offsetLeft - row.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2; };
  document.addEventListener("lessonviewchange", () => requestAnimationFrame(centerStep));
  syncView();
  markLessons();
  marks();
  // урок открыт по ссылке или обновлен: событие смены шага к этому моменту уже прошло, и текущий шаг оставался за краем строки
  centerStep();
  document.fonts?.ready.then(centerStep);
  // в заданиях крупного шрифта нет, и на итоге шага заголовок сначала рисовался запасным, а потом перескакивал: грузим заранее
  for (const name of ["Bricolage Grotesque", "TikTok Sans"]) document.fonts?.load(`800 semi-condensed 60px "${name}"`, "Итог Aa1");
})();

