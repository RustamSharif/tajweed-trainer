const RULES = {
  madd: {
    cat: "base",
    name: "Мадд (Удлинение 2–5)",
    color: "#dc2626",
    darkColor: "#f87171",
    desc: "Буквы мадда (ا و ي), которые тянутся на 2 огласовки (Табии) или на 4–5 огласовок перед хамзой (Муттасиль / Мунфасиль)."
  },
  madd_lazim: {
    cat: "base",
    name: "Мадд Лязим (6 огласовок)",
    color: "#881337",
    darkColor: "#fb7185",
    desc: "Обязательное удлинение строго на 6 огласовок, когда после буквы мадда стоит сукун или ташдид."
  },
  madd_lin: {
    cat: "wasl_waqf",
    name: "Мадд Лин (Мягкое удлинение)",
    color: "#e11d48",
    darkColor: "#fda4af",
    desc: "Буквы «Вау» (وْ) или «Йа» (يْ) с сукуном после фатхи при остановке на слове (например, قُرَيْشٍ , الصَّيْفِ , خَوْفٍ). Тянется мягко на 2, 4 или 6 огласовок."
  },
  ghunnah: {
    cat: "base",
    name: "Гунна / Идгам с гунной",
    color: "#16a34a",
    darkColor: "#4ade80",
    desc: "Назализация (نّ / مّ) и слияние с носовым звуком длительностью в 2 огласовки."
  },
  ikhfa: {
    cat: "base",
    name: "Ихфа / Икляб (Сокрытие)",
    color: "#059669",
    darkColor: "#34d399",
    desc: "Скрытое произношение Нун сакина или танвина с гунной в 2 огласовки."
  },
  izhar: {
    cat: "base",
    name: "Изхар (Ясное чтение)",
    color: "#7c3aed",
    darkColor: "#c084fc",
    desc: "Чёткое и раздельное произношение Нун сакина или танвина без гунны перед горловыми буквами (ء ه ع ح غ خ)."
  },
  qalqalah: {
    cat: "base",
    name: "Калькаля (Эхо)",
    color: "#2563eb",
    darkColor: "#60a5fa",
    desc: "Буквы (ق ط ب ج د) с сукуном, которые читаются с лёгким отзвуком."
  },
  tafkhim: {
    cat: "base",
    name: "Тафхим (Твёрдые буквы)",
    color: "#1e3a8a",
    darkColor: "#93c5fd",
    desc: "Твёрдые буквы (خ ص ض غ ط ق ظ) и твёрдая Лям в слове «Аллах» после фатхи или даммы."
  },
  ra_rule: {
    cat: "ra_marks",
    name: "Буква «Ра» (Твёрдая / Мягкая)",
    color: "#0284c7",
    darkColor: "#38bdf8",
    desc: "Твёрдо (Тафхим): с фатхой, даммой или сукуном после них. Мягко (Таркик): с кясрой или сукуном после кясры."
  },
  wasl: {
    cat: "wasl_waqf",
    name: "Хамзатуль-Васль (ٱ)",
    color: "#ea580c",
    darkColor: "#fb923c",
    desc: "Соединительная хамза (ٱ): при слитном чтении опускается. В начале чтения: с «Лям» (الـ) читается как «А»; без «Лям» в глаголах зависит от 3-й буквы («У» при дамме, «И» при фатхе/кясре)."
  },
  tanwin_wasl: {
    cat: "wasl_waqf",
    name: "Танвин перед «Васль»",
    color: "#9333ea",
    darkColor: "#d8b4fe",
    desc: "При встрече танвина и хамзатуль-васль (два сукуна подряд) к скрытому «Н» танвина добавляется соединительная кясра «И» (например: ахадун-иллах)."
  },
  tanwin_waqf: {
    cat: "wasl_waqf",
    name: "Танвин при остановке (Вакф)",
    color: "#0d9488",
    darkColor: "#5eead4",
    desc: "При остановке: танвин фатха (ـًا) переходит в долгий звук «А» на 2 огласовки (Мадд Ивад), кроме та-марбуты (ة → «х»). Танвины дамма (ـٌ) и кясра (ـٍ) отбрасываются (читается сукун)."
  },
  small_marks: {
    cat: "ra_marks",
    name: "Малые буквы и точки мусхафа",
    color: "#c026d3",
    darkColor: "#f0abfc",
    desc: "Малые алиф (ٰ), уау (ۥ), йя (ۦ) тянутся на 2 огласовки; малые нун (نۨ) и син (سۜ) указывают на точное чтение; чёрные точки/ромбы означают Ималя, Тасхиль, Ишмам или остановку Муанака (ۛ ۛ)."
  },
  silent: {
    cat: "base",
    name: "Идгам без гунны / Нечитаемая",
    color: "#9ca3af",
    darkColor: "#64748b",
    desc: "Буквы, которые не произносятся (лям шамсия, нечитаемый алиф после вау, полное слияние без гунны)."
  },
  waqf_lazim: {
    cat: "wasl_waqf",
    name: "Вакф «مـ» (Обязательная пауза)",
    color: "#991b1b",
    darkColor: "#fca5a5",
    desc: "Маленький Мим с хвостиком (مـ — Вакф Лязим): обязательная остановка! Без паузы смысл аята исказится или станет противоположным."
  },
  waqf_ok: {
    cat: "wasl_waqf",
    name: "Вакф (Разрешённая пауза)",
    color: "#d97706",
    darkColor: "#fbbf24",
    desc: "Знаки остановки: «قلى» (лучше остановиться), «ج» (можно остановиться), «صلى» (лучше продолжить) и конец аята."
  },
  waqf_la: {
    cat: "wasl_waqf",
    name: "Вакф «ۙ / لا» (Запрет паузы)",
    color: "#b91c1c",
    darkColor: "#fca5a5",
    desc: "Знак «ۙ» (ля такыф): остановка запрещена, так как она оборвёт смысл фразы."
  }
};

const CATEGORIES = [
  { id: "base", label: "Базовый таджвид" },
  { id: "wasl_waqf", label: "Васль, Вакф и Лин" },
  { id: "ra_marks", label: "Буква «Ра» и знаки" },
  { id: "all", label: "Все правила" }
];

const AUDIO_DOMAIN = "https://everyayah.com";
const AUDIO_BASE = AUDIO_DOMAIN + "/data/Husary_128kbps/";

const SURAHS = [
  {
    title: "1. Аль-Фатиха (Открывающая)",
    surahNum: "001",
    ayahs: [
      {
        num: "001",
        parts: [
          { t: "بِسْمِ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям» в слове Аллах: при слитном чтении опускается." },
          { t: "للَّهِ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с артиклем «Лям»: в середине фразы опускается." },
          { t: "ل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "رَّ", r: "ra_rule", note: "Буква Ра с фатхой читается твёрдо (Тафхим)." },
          { t: "حْمَ" },
          { t: "ـٰ", r: "small_marks", note: "Малый алиф (Сугра): тянется на 2 огласовки." },
          { t: "نِ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при связном чтении." },
          { t: "ل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "رَّ", r: "ra_rule", note: "Буква Ра с фатхой читается твёрдо (Тафхим)." },
          { t: "حِ" },
          { t: "ي", r: "madd", note: "Мадд арид лиссукун при остановке (2, 4 или 6 огласовок)." },
          { t: "مِ ﴿١﴾", r: "waqf_ok", note: "Конец аята: остановка с сукуном." }
        ]
      },
      {
        num: "002",
        parts: [
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: в начале аята читается с фатхой «А» (Аль-хамду)." },
          { t: "لْحَمْدُ لِلَّهِ " },
          { t: "رَ", r: "ra_rule", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "بِّ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при связном чтении." },
          { t: "لْعَ" },
          { t: "ـٰ", r: "small_marks", note: "Малый алиф: тянется на 2 огласовки." },
          { t: "لَمِ" },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "نَ ﴿٢﴾", r: "waqf_ok", note: "Конец аята: остановка." }
        ]
      },
      {
        num: "003",
        parts: [
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: в начале аята читается как «А»." },
          { t: "ل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "رَّ", r: "ra_rule", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "حْمَ" },
          { t: "ـٰ", r: "small_marks", note: "Малый алиф: тянется на 2 огласовки." },
          { t: "نِ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при связном чтении." },
          { t: "ل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "رَّ", r: "ra_rule", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "حِ" },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "مِ ﴿٣﴾", r: "waqf_ok", note: "Конец аята: остановка." }
        ]
      },
      {
        num: "004",
        parts: [
          { t: "مَ" },
          { t: "ـٰ", r: "small_marks", note: "Малый алиф: тянется на 2 огласовки." },
          { t: "لِكِ يَوْمِ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при связном чтении." },
          { t: "ل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "دِّ" },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "نِ ﴿٤﴾", r: "waqf_ok", note: "Конец аята: остановка." }
        ]
      },
      {
        num: "005",
        parts: [
          { t: "إِيَّ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "كَ نَعْبُدُ وَإِيَّ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "كَ نَسْتَعِ" },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "نُ ﴿٥﴾", r: "waqf_ok", note: "Конец аята: остановка." }
        ]
      },
      {
        num: "006",
        parts: [
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль БЕЗ «Лям» (ٱهْدِنَا): 3-я буква глагола (دِ) с кясрой, поэтому в начале аята читается как «И» (Ихдина)." },
          { t: "هْدِنَ" },
          { t: "ا", r: "silent", note: "При слитном чтении Алиф выпадает перед следующим сукуном." },
          { t: " ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "ل", r: "silent", note: "Лям шамсия не читается." },
          { t: "صِّ", r: "tafkhim", note: "Твёрдая буква Сад (ص)." },
          { t: "رَ", r: "ra_rule", note: "Твёрдая буква Ра с фатхой." },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "طَ", r: "tafkhim", note: "Твёрдая буква Та (ط)." },
          { t: " ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لْمُسْتَ" },
          { t: "قِ", r: "tafkhim", note: "Твёрдая буква Каф (ق)." },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "مَ ﴿٦﴾", r: "waqf_ok", note: "Конец аята: остановка." }
        ]
      },
      {
        num: "007",
        parts: [
          { t: "صِ", r: "tafkhim", note: "Твёрдая буква Сад." },
          { t: "رَ", r: "ra_rule", note: "Твёрдая буква Ра с фатхой." },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "طَ", r: "tafkhim", note: "Твёрдая буква Та (ط)." },
          { t: " ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لَّذِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "نَ أَ" },
          { t: "نْ", r: "izhar", note: "Изхар: Нун с сукуном перед горловой Айн читается чётко." },
          { t: "عَمْتَ عَلَيْهِمْ " },
          { t: "غَ", r: "tafkhim", note: "Твёрдая буква Гайн (غ)." },
          { t: "يْ" },
          { t: "رِ", r: "ra_rule", note: "Буква Ра с кясрой читается мягко (Таркик)." },
          { t: " ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لْمَ" },
          { t: "غْ", r: "tafkhim", note: "Твёрдая буква Гайн." },
          { t: "ضُ", r: "tafkhim", note: "Твёрдая буква Дад (ض)." },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "بِ عَلَيْهِمْ وَلَ" },
          { t: "ا", r: "silent", note: "Алиф не тянется при слиянии со следующим сукуном." },
          { t: " ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "ل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "ضَّ", r: "tafkhim", note: "Твёрдая буква Дад." },
          { t: "آ", r: "madd_lazim", note: "Мадд лязим: обязательное удлинение на 6 огласовок перед удвоенной Лям." },
          { t: "لِّ" },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "نَ ﴿٧﴾", r: "waqf_ok", note: "Конец суры Аль-Фатиха." }
        ]
      }
    ]
  },
  {
    title: "2. Аят аль-Курси (Все основные правила)",
    surahNum: "002",
    ayahs: [
      {
        num: "255",
        parts: [
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: в начале чтения произносится с фатхой «А»." },
          { t: "للَّ", r: "tafkhim", note: "Твёрдая Лям в слове «Аллах»." },
          { t: "هُ لَ" },
          { t: "آ", r: "madd", note: "Мадд мунфасиль (4–5 огласовок)." },
          { t: " إِلَ" },
          { t: "ـٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "هَ إِلَّ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " هُوَ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при связном чтении." },
          { t: "لْحَيُّ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при связном чтении." },
          { t: "لْ" },
          { t: "قَ", r: "tafkhim", note: "Твёрдая буква Каф (ق)." },
          { t: "يُّ" },
          { t: "و", r: "madd", note: "Мадд арид при остановке." },
          { t: "مُ " },
          { t: "ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз): разрешённая остановка." },
          { t: " لَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " تَأْخُذُهُ" },
          { t: "ۥ", r: "small_marks", note: "Малый уау (Мадд сыля сугра): тянется на 2 огласовки." },
          { t: " سِنَ" },
          { t: "ةٌ", r: "ghunnah", note: "Идгам с гунной (танвин перед Вау). При остановке та-марбута читается как «х» с сукуном (синах)." },
          { t: " وَلَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " نَ" },
          { t: "وْ", r: "madd_lin", note: "Мадд Лин: буква Вау с сукуном после фатхи (نَوْ). При остановке на знаке «ج» тянется мягко на 2, 4 или 6 огласовок (ва ля науум)." },
          { t: "مٌ " },
          { t: "ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз): разрешённая остановка." },
          { t: " لَّهُ" },
          { t: "ۥ", r: "small_marks", note: "Малый уау (2 огласовки)." },
          { t: " مَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " فِ" },
          { t: "ي", r: "silent", note: "Долгота буквы Йа выпадает при встрече двух сукунов." },
          { t: " ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "ل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "سَّمَ" },
          { t: "ـٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "وَ" },
          { t: "ٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "تِ وَمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " فِ" },
          { t: "ي", r: "silent", note: "Долгота буквы Йа выпадает при слиянии." },
          { t: " ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لْأَ" },
          { t: "رْ", r: "ra_rule", note: "Буква Ра с сукуном после фатхи читается твёрдо." },
          { t: "ضِ", r: "tafkhim", note: "Твёрдая буква Дад (ض)." },
          { t: " ۗ", r: "waqf_ok", note: "Знак «قلى»: остановка предпочтительнее." },
          { t: " مَ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед Заль (ذ)." },
          { t: " ذَا " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لَّذِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " يَشْفَعُ عِ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед Даль (د)." },
          { t: "دَهُ" },
          { t: "ۥٓ", r: "small_marks", note: "Малый уау с волной (Мадд сыля кубра): тянется на 4–5 огласовок." },
          { t: " إِلَّ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " بِإِذْنِهِ" },
          { t: "ۦ", r: "small_marks", note: "Малая буква Йа (Йа сугра): тянется на 2 огласовки." },
          { t: " ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз): разрешённая остановка." },
          { t: " يَعْلَمُ مَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " بَيْنَ أَيْدِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "هِمْ وَمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " خَ", r: "tafkhim", note: "Твёрдая буква Ха (خ)." },
          { t: "لْفَهُمْ " },
          { t: "ۖ", r: "waqf_ok", note: "Знак «صلى»: продолжение предпочтительнее." },
          { t: " وَلَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " يُحِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "طُ", r: "tafkhim", note: "Твёрдая буква Та (ط)." },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "نَ بِشَيْ" },
          { t: "ءٍ", r: "ghunnah", note: "Идгам с гунной: танвин перед Мим сливается с назализацией." },
          { t: " مِّ" },
          { t: "نْ", r: "izhar", note: "Изхар: Нун с сукуном перед горловой Айн читается ясно." },
          { t: " عِلْمِهِ" },
          { t: "ۦٓ", r: "small_marks", note: "Малая буква Йа с волной (Мадд сыля кубра): тянется на 4–5 огласовок." },
          { t: " إِلَّ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " بِمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " شَ" },
          { t: "آ", r: "madd", note: "Мадд муттасиль (4–5 огласовок)." },
          { t: "ءَ " },
          { t: "ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз): разрешённая остановка." },
          { t: " وَسِعَ كُ" },
          { t: "رْ", r: "ra_rule", note: "Буква Ра с сукуном после даммы читается твёрдо." },
          { t: "سِيُّهُ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "ل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "سَّمَ" },
          { t: "ـٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "وَ" },
          { t: "ٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "تِ وَ" },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لْأَ" },
          { t: "رْ", r: "ra_rule", note: "Буква Ра с сукуном после фатхи читается твёрдо." },
          { t: "ضَ", r: "tafkhim", note: "Твёрдая буква Дад (ض)." },
          { t: " ۖ", r: "waqf_ok", note: "Знак «صلى»: лучше продолжить чтение." },
          { t: " وَلَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " يَـُٔ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "دُهُ" },
          { t: "ۥ", r: "small_marks", note: "Малый уау (2 огласовки)." },
          { t: " حِفْ" },
          { t: "ظُ", r: "tafkhim", note: "Твёрдая буква За (ظ)." },
          { t: "هُمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз): разрешённая остановка." },
          { t: " وَهُوَ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لْعَلِيُّ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لْعَ" },
          { t: "ظِ", r: "tafkhim", note: "Твёрдая буква За (ظ)." },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "مُ ﴿٢٥٥﴾", r: "waqf_ok", note: "Конец Аята аль-Курси: остановка с сукуном на букве Мим." }
        ]
      }
    ]
  },
  {
    title: "3. Особые правила (Кахф 77, Ан'ам 36, Худ 41, Бакара 2, Нахль 32)",
    surahNum: "018",
    ayahs: [
      {
        num: "077",
        parts: [
          { t: "فَ" },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль опускается после союза «Фа» (фанталяка)." },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед твёрдой Та (ط)." },
          { t: "طَ", r: "tafkhim", note: "Твёрдая буква Та (ط)." },
          { t: "لَ" },
          { t: "قَ", r: "tafkhim", note: "Твёрдая буква Каф (ق)." },
          { t: "ا حَتَّ" },
          { t: "ىٰٓ", r: "madd", note: "Мадд мунфасиль (4–5 огласовок)." },
          { t: " إِذَ" },
          { t: "آ", r: "madd", note: "Мадд мунфасиль (4–5 огласовок)." },
          { t: " أَتَيَ" },
          { t: "آ", r: "madd", note: "Мадд мунфасиль (4–5 огласовок)." },
          { t: " أَهْلَ " },
          { t: "قَ", r: "tafkhim", note: "Твёрдая буква Каф." },
          { t: "رْ", r: "ra_rule", note: "Буква Ра с сукуном после фатхи читается твёрдо." },
          { t: "يَ" },
          { t: "ةٍ ", r: "tanwin_wasl", note: "ТАНВИН ДО «ВАСЛЬ» (قَرْيَةٍ ٱسْتَطْعَمَآ): здесь встречаются два сукуна — скрытый «Н» танвина и сукун буквы Син после Хамзатуль-васль. Чтобы соединить слова, к танвину добавляется кясра «И»: читаем «Карьятин-истат'амаа»!" },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль БЕЗ «Лям»: при слитном чтении опускается, а танвин перед ней получает кясру «И»." },
          { t: "سْتَ" },
          { t: "طْ", r: "qalqalah", note: "Малая калькаля на букве Та (ط) с сукуном." },
          { t: "عَمَ" },
          { t: "آ", r: "madd", note: "Мадд мунфасиль (4–5 огласовок)." },
          { t: " أَهْلَهَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " فَأَبَوْ" },
          { t: "ا۟", r: "silent", note: "Нечитаемый Алиф." },
          { t: " أَ" },
          { t: "ن", r: "ghunnah", note: "Идгам с гунной: Нун с сукуном сливается с буквой Йа (يُضَيِّفُوهُمَا)." },
          { t: " يُ" },
          { t: "ضَ", r: "tafkhim", note: "Твёрдая буква Дад (ض)." },
          { t: "يِّفُ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "هُمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " فَوَجَدَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " فِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "هَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " جِدَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "رًا", r: "ghunnah", note: "Идгам с гунной: танвин фатха сливается с буквой Йа (يُرِيدُ)." },
          { t: " يُ" },
          { t: "رِ", r: "ra_rule", note: "Буква Ра с кясрой читается мягко (Таркик)." },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "دُ أَ" },
          { t: "ن", r: "ghunnah", note: "Идгам с гунной: Нун с сукуном сливается с буквой Йа." },
          { t: " يَ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед твёрдой Каф (ق)." },
          { t: "قَ", r: "tafkhim", note: "Твёрдая буква Каф." },
          { t: "ضَّ", r: "tafkhim", note: "Твёрдая буква Дад." },
          { t: " فَأَ" },
          { t: "قَ", r: "tafkhim", note: "Твёрдая буква Каф." },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "مَهُ" },
          { t: "ۥ ۖ", r: "waqf_ok", note: "Знак «صلى»: продолжение предпочтительнее." },
          { t: " قَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "لَ لَوْ شِئْتَ لَتَّخَذْتَ عَلَيْهِ أَ" },
          { t: "جْ", r: "qalqalah", note: "Малая калькаля на букве Джим (ج) с сукуном." },
          { t: "رًا ﴿٧٧﴾", r: "tanwin_waqf", note: "Танвин фатха при остановке (Мадд аль-Ивад): при остановке в конце аята танвин «ـًا» превращается в долгий звук «А» на 2 огласовки: «Аджраа»!" }
        ]
      },
      {
        num: "036",
        surahNum: "006",
        parts: [
          { t: "إِ" },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной Нун (2 огласовки)." },
          { t: "مَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " يَسْتَجِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "بُ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при связном чтении." },
          { t: "لَّذِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "نَ يَسْمَعُ" },
          { t: "و", r: "madd", note: "Мадд арид лиссукун при обязательной остановке (2, 4 или 6 огласовок)." },
          { t: "نَ " },
          { t: "ۘ", r: "waqf_lazim", note: "МАЛЫЙ МИМ (ۘ — Вакф Лязим): ОБЯЗАТЕЛЬНАЯ ОСТАНОВКА! Если не остановиться после «йасма'ун», получится неверный смысл («слышат и мёртвые»). Останавливаемся с сукуном: «йасма'уун»." },
          { t: " وَ" },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при связном чтении." },
          { t: "لْمَوْتَ" },
          { t: "ىٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: " يَ" },
          { t: "بْ", r: "qalqalah", note: "Малая калькаля на букве Ба (ب) с сукуном." },
          { t: "عَثُهُمُ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "للَّ", r: "tafkhim", note: "Твёрдая Лям в слове «Аллах»." },
          { t: "هُ ثُ" },
          { t: "مَّ", r: "ghunnah", note: "Гунна на удвоенной Мим (2 огласовки)." },
          { t: " إِلَيْهِ يُ" },
          { t: "رْ", r: "ra_rule", note: "Буква Ра с сукуном после даммы читается твёрдо." },
          { t: "جَعُ" },
          { t: "و", r: "madd", note: "Мадд арид при остановке." },
          { t: "نَ ﴿٣٦﴾", r: "waqf_ok", note: "Конец аята (Аль-Ан'ам, 36): остановка с сукуном." }
        ]
      },
      {
        num: "041",
        surahNum: "011",
        parts: [
          { t: "وَقَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "لَ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль БЕЗ «Лям» (ٱرْكَبُوا): 3-я буква (كَ) с фатхой, в начале слова читается с кясрой «И»: «Иркабу»." },
          { t: "رْ", r: "ra_rule", note: "Буква Ра с сукуном после временной кясры (Ир-кабу) читается ТВЁРДО." },
          { t: "كَبُ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "ا۟", r: "silent", note: "Нечитаемый Алиф." },
          { t: " فِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "هَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " بِسْمِ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль опускается при связном чтении." },
          { t: "للَّهِ مَ" },
          { t: "جْ", r: "qalqalah", note: "Малая калькаля на букве Джим (ج) с сукуном." },
          { t: "رٜ", r: "small_marks", note: "ЧЁРНАЯ ТОЧКА / РОМБ ПОД «РА» (Ималя — إِمَالَة): единственное место в Коране (Худ, 11:41), где фатха наклоняется к кясре, а алиф — к йя. Читается как «МаджрЭха» (буква Ра звучит мягко)!" },
          { t: "ىٰ", r: "small_marks", note: "Малый алиф в слове «Маджреха» (тянется 2 огласовки со звуком ималя)." },
          { t: "هَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " وَمُ" },
          { t: "رْ", r: "ra_rule", note: "Буква Ра с сукуном после даммы (مُرْسَىٰهَا) читается ТВЁРДО." },
          { t: "سَ" },
          { t: "ىٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "هَ" },
          { t: "آ", r: "madd", note: "Мадд муттасиль (4–5 огласовок)." },
          { t: " ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз): разрешённая остановка." },
          { t: " إِ" },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной Нун (2 огласовки)." },
          { t: " رَ", r: "ra_rule", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "بِّ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " لَغَفُ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "رٌ", r: "silent", note: "Идгам без гунны: танвин сливается со следующей буквой Ра." },
          { t: " رَّ", r: "ra_rule", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "حِ" },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "مٌ ﴿٤١﴾", r: "tanwin_waqf", note: "Танвин дамма при остановке (Худ, 41): отбрасывается, буква Мим читается с сукуном (Рахим)." }
        ]
      },
      {
        num: "002",
        surahNum: "002",
        parts: [
          { t: "ذَ" },
          { t: "ٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "لِكَ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لْكِتَ" },
          { t: "ـٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "بُ لَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " رَ", r: "ra_rule", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "يْبَ " },
          { t: "ۛ", r: "small_marks", note: "ТРИ ТОЧКИ (Вакф аль-Муанака): парный знак остановки! Можно остановиться ТОЛЬКО на одном из двух знаков с тремя точками. Если остановились здесь («ля райб»), то после «фихи» читайте дальше без паузы." },
          { t: " فِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "هِ " },
          { t: "ۛ", r: "small_marks", note: "ВТОРАЯ ПАРА ТРЁХ ТОЧЕК (Муанака): если не останавливались на первых трёх точках, можно остановиться здесь («ля райба фих»). Останавливаться в обоих местах запрещено!" },
          { t: " هُدً" },
          { t: "ى", r: "silent", note: "Идгам без гунны: танвин сливается со следующей буквой Лям." },
          { t: " لِّلْمُتَّقِ" },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "نَ ﴿٢﴾", r: "waqf_ok", note: "Конец аята (Аль-Бакара, 2): остановка с сукуном на букве Нун." }
        ]
      },
      {
        num: "032",
        surahNum: "016",
        parts: [
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: в начале аята читается с фатхой «А» (Аллязина)." },
          { t: "لَّذِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "نَ تَتَوَفَّ" },
          { t: "ىٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "هُمُ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لْمَلَ" },
          { t: "ـٰٓ", r: "madd", note: "Мадд муттасиль (4–5 огласовок)." },
          { t: "ئِكَةُ طَ", r: "tafkhim", note: "Твёрдая буква Та (ط)." },
          { t: "يِّبِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "نَ " },
          { t: "ۙ", r: "waqf_la", note: "ЗНАК «ۙ» (Ля такыф — ЗАПРЕТ ПАУЗЫ в середине аята, Ан-Нахль 16:32): здесь нельзя останавливаться («...которых ангелы упокаивают благими ۙ говорят: Мир вам!»). Остановка разорвёт предложение — нужно читать слитно: «таййибина йакулюна»." },
          { t: "يَ" },
          { t: "قُ", r: "tafkhim", note: "Твёрдая буква Каф (ق)." },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "لُ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "نَ سَلَ" },
          { t: "ـٰ", r: "small_marks", note: "Малый алиф (2 огласовки)." },
          { t: "مٌ ", r: "izhar", note: "Изхар: танвин дамма перед горловой Айн (عَلَيْكُمُ) читается ясно." },
          { t: "عَلَيْكُمُ " },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль БЕЗ «Лям» (ٱدْخُلُوا۟): в середине фразы опускается («алейкуму-дхулю»)." },
          { t: "دْ", r: "qalqalah", note: "Малая калькаля на букве Даль (د) с сукуном." },
          { t: "خُ", r: "tafkhim", note: "Твёрдая буква Ха (خ)." },
          { t: "لُ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "ا۟ ", r: "silent", note: "Нечитаемый Алиф." },
          { t: "ٱ", r: "wasl", note: "Хамзатуль-васль с «Лям»: опускается при слиянии." },
          { t: "لْجَ" },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной Нун (2 огласовки)." },
          { t: "ةَ بِمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " كُ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Та (ت)." },
          { t: "تُمْ تَعْمَلُ" },
          { t: "و", r: "madd", note: "Мадд арид при остановке." },
          { t: "نَ ﴿٣٢﴾", r: "waqf_ok", note: "Конец аята (Ан-Нахль, 32): остановка с сукуном." }
        ]
      }
    ]
  }
];

let currentSurah = 0;
let activeCategory = "base";
let activeFilter = null;
let filterMatchIndex = 0;
let matchedItems = [];
let mode = "learn";
let score = 0;
let total = 0;
let currentAudio = null;
let playingBtn = null;
let isPlayingAll = false;

const surahSelect = document.getElementById("surahSelect");
const playAllBtn = document.getElementById("playAllBtn");
const legend = document.getElementById("legend");
const ayahBox = document.getElementById("ayahBox");
const infoPanel = document.getElementById("infoPanel");
const btnLearn = document.getElementById("modeLearn");
const btnQuiz = document.getElementById("modeQuiz");
const themeToggle = document.getElementById("themeToggle");

SURAHS.forEach((s, i) => {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = s.title;
  surahSelect.appendChild(opt);
});

function getRuleColor(ruleKey) {
  const isDark = document.body.classList.contains("dark");
  return isDark ? RULES[ruleKey].darkColor : RULES[ruleKey].color;
}

function resetInfoPanelDefault() {
  if (mode === "learn") {
    infoPanel.innerHTML = '<p class="rule-desc">Нажмите на любую цветную букву, огласовку или знак остановки (вакф), чтобы увидеть правило. Нажмите 🔊 рядом с аятом, чтобы послушать Махмуда аль-Хусари.</p>';
  } else {
    infoPanel.innerHTML = '<p class="rule-desc">Режим проверки: нажмите на цветную букву в тексте, чтобы угадать правило! Счёт: ' + score + ' / ' + total + '</p>';
  }
}

function renderLegend() {
  legend.innerHTML = "";

  const catRow = document.createElement("div");
  catRow.style.width = "100%";
  catRow.style.display = "flex";
  catRow.style.flexWrap = "wrap";
  catRow.style.gap = "6px";
  catRow.style.paddingBottom = "8px";
  catRow.style.marginBottom = "4px";
  catRow.style.borderBottom = "1px solid var(--border)";

  CATEGORIES.forEach(c => {
    if (c.id === "all" && window.addRareCatBtn) {
      window.addRareCatBtn(catRow);
    }
    const btn = document.createElement("button");
    btn.textContent = c.label;
    btn.style.padding = "4px 10px";
    if (activeCategory === c.id) {
      btn.classList.add("active");
    }
    btn.onclick = () => {
      activeCategory = c.id;
      activeFilter = null;
      filterMatchIndex = 0;
      renderLegend();
      renderSurah();
      resetInfoPanelDefault();
    };
    catRow.appendChild(btn);
  });

  legend.appendChild(catRow);

  Object.entries(RULES).forEach(([key, val]) => {
    if (activeCategory !== "all" && val.cat !== activeCategory) return;

    const tag = document.createElement("span");
    tag.className = "tag" + (activeFilter === key ? " selected" : "");
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.background = getRuleColor(key);
    tag.appendChild(dot);
    tag.appendChild(document.createTextNode(val.name));
    tag.onclick = () => {
      const turningOff = activeFilter === key;
      activeFilter = turningOff ? null : key;
      filterMatchIndex = 0;
      renderLegend();
      renderSurah();
      if (turningOff) {
        resetInfoPanelDefault();
      } else {
        focusFilteredRule(true);
      }
    };
    legend.appendChild(tag);
  });
}

function closeRulePanelAndScrollTop() {
  activeFilter = null;
  filterMatchIndex = 0;
  document.querySelectorAll(".tj.active-target").forEach(el => el.classList.remove("active-target"));
  renderLegend();
  renderSurah();
  resetInfoPanelDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createCloseBtn() {
  const closeBtn = document.createElement("button");
  closeBtn.className = "rule-close-btn";
  closeBtn.textContent = "✕";
  closeBtn.title = "Закрыть и вернуться к меню";
  closeBtn.onclick = closeRulePanelAndScrollTop;
  return closeBtn;
}

function focusFilteredRule(shouldScroll = true) {
  if (!activeFilter) return;

  if (mode === "quiz") {
    mode = "learn";
    btnLearn.classList.add("active");
    btnQuiz.classList.remove("active");
  }

  document.querySelectorAll(".tj.active-target").forEach(el => el.classList.remove("active-target"));

  const rule = RULES[activeFilter];
  const color = getRuleColor(activeFilter);
  infoPanel.innerHTML = "";

  const headerRow = document.createElement("div");
  headerRow.className = "rule-header-row";

  const topLine = document.createElement("div");
  topLine.className = "rule-top-line";

  const title = document.createElement("div");
  title.className = "rule-title";
  title.style.color = color;
  title.textContent = rule.name;

  topLine.appendChild(title);
  topLine.appendChild(createCloseBtn());
  headerRow.appendChild(topLine);

  if (matchedItems.length > 0) {
    if (filterMatchIndex >= matchedItems.length) filterMatchIndex = 0;
    if (filterMatchIndex < 0) filterMatchIndex = matchedItems.length - 1;

    const currentItem = matchedItems[filterMatchIndex];
    currentItem.span.classList.add("active-target");

    const nav = document.createElement("div");
    nav.className = "rule-nav";

    const prevBtn = document.createElement("button");
    prevBtn.innerHTML = '<svg width="26" height="22" viewBox="0 0 24 20" fill="currentColor"><path d="M10.5 3.2c.6-.6 1.5-.2 1.5.6v3.7h7.5c.8 0 1.5.7 1.5 1.5v2c0 .8-.7 1.5-1.5 1.5H12v3.7c0 .8-.9 1.2-1.5.6l-6.8-6.2c-.4-.4-.4-1 0-1.4l6.8-6.2z"/></svg>';
    prevBtn.title = "Предыдущий пример";
    prevBtn.onclick = () => {
      filterMatchIndex = (filterMatchIndex - 1 + matchedItems.length) % matchedItems.length;
      focusFilteredRule(true);
    };

    const counter = document.createElement("span");
    counter.textContent = (filterMatchIndex + 1) + " из " + matchedItems.length;

    const nextBtn = document.createElement("button");
    nextBtn.innerHTML = '<svg width="26" height="22" viewBox="0 0 24 20" fill="currentColor"><path d="M13.5 3.2c-.6-.6-1.5-.2-1.5.6v3.7H4.5C3.7 7.5 3 8.2 3 9v2c0 .8.7 1.5 1.5 1.5H12v3.7c0 .8.9 1.2 1.5.6l6.8-6.2c.4-.4.4-1 0-1.4l-6.8-6.2z"/></svg>';
    nextBtn.title = "Следующий пример";
    nextBtn.onclick = () => {
      filterMatchIndex = (filterMatchIndex + 1) % matchedItems.length;
      focusFilteredRule(true);
    };

    nav.appendChild(prevBtn);
    nav.appendChild(counter);
    nav.appendChild(nextBtn);
    headerRow.appendChild(nav);

    infoPanel.appendChild(headerRow);

    const p1 = document.createElement("p");
    p1.className = "rule-desc";
    p1.textContent = "Разбор фрагмента «" + currentItem.part.t.trim() + "»: " + currentItem.part.note;

    const p2 = document.createElement("p");
    p2.className = "rule-desc";
    p2.textContent = "Правило мусхафа: " + rule.desc;

    infoPanel.appendChild(p1);
    infoPanel.appendChild(p2);

    if (shouldScroll) {
      scrollTargetWithPanel(currentItem.span);
    }
  } else {
    infoPanel.appendChild(headerRow);

    const pDesc = document.createElement("p");
    pDesc.className = "rule-desc";
    pDesc.textContent = "Правило мусхафа: " + rule.desc;
    infoPanel.appendChild(pDesc);

    const pEmpty = document.createElement("p");
    pEmpty.className = "rule-desc";
    pEmpty.style.color = "var(--muted)";
    pEmpty.textContent = "В текущей суре примеров на это правило нет.";
    infoPanel.appendChild(pEmpty);

    const otherIdx = SURAHS.findIndex((s, i) =>
      i !== currentSurah && s.ayahs.some(a => a.parts.some(p => p.r === activeFilter))
    );

    if (otherIdx !== -1) {
      const jumpBtn = document.createElement("button");
      jumpBtn.className = "jump-surah-btn";
      jumpBtn.textContent = "Показать пример в «" + SURAHS[otherIdx].title + "»";
      jumpBtn.onclick = () => {
        stopAudio();
        currentSurah = otherIdx;
        surahSelect.value = String(otherIdx);
        filterMatchIndex = 0;
        renderSurah();
        focusFilteredRule(true);
      };
      infoPanel.appendChild(jumpBtn);
    }

    if (shouldScroll) {
      infoPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

function scrollTargetWithPanel(targetEl) {
  requestAnimationFrame(() => {
    const panelHeight = infoPanel.offsetHeight || 130;
    const targetRect = targetEl.getBoundingClientRect();
    const desiredTop = panelHeight + 28;
    const targetY = window.scrollY + targetRect.top - desiredTop;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: "smooth"
    });
  });
}

function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (playingBtn) {
    playingBtn.classList.remove("playing");
    playingBtn = null;
  }
  document.querySelectorAll(".ayah-row").forEach(r => r.classList.remove("active-ayah"));
  isPlayingAll = false;
  playAllBtn.textContent = "▶️";
  playAllBtn.classList.remove("active");
}

function playAyahByIndex(index) {
  const surah = SURAHS[currentSurah];
  if (index >= surah.ayahs.length) {
    stopAudio();
    return;
  }

  const rows = document.querySelectorAll(".ayah-row");
  rows.forEach(r => r.classList.remove("active-ayah"));
  if (playingBtn) playingBtn.classList.remove("playing");

  const currentRow = rows[index];
  const btn = currentRow.querySelector(".play-btn");
  const ayah = surah.ayahs[index];

  currentRow.classList.add("active-ayah");
  currentRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
  btn.classList.add("playing");
  playingBtn = btn;

  const sNum = ayah.surahNum || surah.surahNum;
  const url = AUDIO_BASE + sNum + ayah.num + ".mp3";

  currentAudio = new Audio(url);

  currentAudio.play().catch(() => {
    stopAudio();
    infoPanel.innerHTML = '<p class="rule-desc">Не удалось загрузить аудио. Проверьте интернет (прослушанные аяты сохраняются для работы офлайн).</p>';
  });

  currentAudio.onended = () => {
    if (isPlayingAll) {
      playAyahByIndex(index + 1);
    } else {
      stopAudio();
    }
  };
}

playAllBtn.onclick = () => {
  if (isPlayingAll) {
    stopAudio();
  } else {
    stopAudio();
    isPlayingAll = true;
    playAllBtn.textContent = "⏹";
    playAllBtn.classList.add("active");
    playAyahByIndex(0);
  }
};

function renderSurah() {
  ayahBox.innerHTML = "";
  matchedItems = [];
  const surah = SURAHS[currentSurah];

  surah.ayahs.forEach((ayah, idx) => {
    const row = document.createElement("div");
    row.className = "ayah-row";

    const playBtn = document.createElement("button");
    playBtn.className = "play-btn";
    playBtn.textContent = "🔊";
    playBtn.title = "Слушать аят (Махмуд Халиль аль-Хусари)";
    playBtn.onclick = () => {
      const wasSame = playingBtn === playBtn && !isPlayingAll;
      stopAudio();
      if (!wasSame) {
        playAyahByIndex(idx);
      }
    };
    row.appendChild(playBtn);

    ayah.parts.forEach((part) => {
      if (!part.r) {
        row.appendChild(document.createTextNode(part.t));
      } else {
        const span = document.createElement("span");
        span.textContent = part.t;
        span.className = "tj" + (part.r.startsWith("waqf") ? " waqf-mark" : "");
        span.style.color = getRuleColor(part.r);
        span.onmouseenter = (e) => showTooltip(e, RULES[part.r].name, getRuleColor(part.r));
        span.onmousemove = (e) => moveTooltip(e);
        span.onmouseleave = () => hideTooltip();

        if (activeFilter) {
          if (activeFilter === part.r) {
            span.classList.add("highlighted");
            const matchIdx = matchedItems.length;
            matchedItems.push({ part, span });
            span.dataset.matchIdx = String(matchIdx);
          } else {
            span.classList.add("dimmed");
          }
        }

        span.onclick = (e) => {
          if (activeFilter && activeFilter === part.r && span.dataset.matchIdx !== undefined) {
            filterMatchIndex = Number(span.dataset.matchIdx);
            focusFilteredRule(false);
          } else {
            document.querySelectorAll(".tj.active-target").forEach(el => el.classList.remove("active-target"));
            span.classList.add("active-target");
            handlePartClick(part);
          }
          if (window.matchMedia("(hover: none)").matches) {
            showTooltip(e, RULES[part.r].name, getRuleColor(part.r), true);
          }
        };
        row.appendChild(span);
      }
    });

    ayahBox.appendChild(row);
  });
}

function handlePartClick(part) {
  const rule = RULES[part.r];
  const color = getRuleColor(part.r);
  infoPanel.innerHTML = "";

  if (mode === "learn") {
    const topLine = document.createElement("div");
    topLine.className = "rule-top-line";
    topLine.style.marginBottom = "6px";

    const title = document.createElement("div");
    title.className = "rule-title";
    title.style.color = color;
    title.textContent = rule.name;

    topLine.appendChild(title);
    topLine.appendChild(createCloseBtn());

    const p1 = document.createElement("p");
    p1.className = "rule-desc";
    p1.textContent = "Разбор фрагмента «" + part.t.trim() + "»: " + part.note;

    const p2 = document.createElement("p");
    p2.className = "rule-desc";
    p2.textContent = "Правило мусхафа: " + rule.desc;

    infoPanel.appendChild(topLine);
    infoPanel.appendChild(p1);
    infoPanel.appendChild(p2);
  }
  else {
    const keys = Object.keys(RULES).filter(k => k !== part.r);
    const shuffled = keys.sort(() => 0.5 - Math.random()).slice(0, 3);
    const options = [...shuffled, part.r].sort(() => 0.5 - Math.random());

    const header = document.createElement("div");
    header.className = "quiz-header";

    const qTitle = document.createElement("div");
    qTitle.className = "rule-title";
    qTitle.textContent = "Какое правило выделено в «" + part.t.trim() + "»?";

    const scoreEl = document.createElement("div");
    scoreEl.className = "score";
    scoreEl.textContent = "Счёт: " + score + " / " + total;

    header.appendChild(qTitle);
    header.appendChild(scoreEl);

    const quizOpts = document.createElement("div");
    quizOpts.className = "quiz-options";

    const feedback = document.createElement("div");
    feedback.className = "quiz-feedback";

    let answered = false;

    options.forEach(optKey => {
      const b = document.createElement("button");
      b.className = "quiz-btn";
      b.textContent = RULES[optKey].name;
      b.onclick = () => {
        if (answered) return;
        answered = true;
        total++;
        if (optKey === part.r) {
          score++;
          b.classList.add("correct");
          feedback.textContent = "Верно! " + part.note;
        } else {
          b.classList.add("wrong");
          feedback.textContent = "Ошибка. Правильный ответ: " + rule.name + ". " + part.note;
        }
        scoreEl.textContent = "Счёт: " + score + " / " + total;
      };
      quizOpts.appendChild(b);
    });

    infoPanel.appendChild(header);
    infoPanel.appendChild(quizOpts);
    infoPanel.appendChild(feedback);
  }
}

if (localStorage.getItem("tajweed_theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ День";
}

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("tajweed_theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️ День" : "🌙 Ночь";
  renderLegend();
  renderSurah();
  if (activeFilter) {
    focusFilteredRule(false);
  }
};

surahSelect.onchange = (e) => {
  stopAudio();
  currentSurah = Number(e.target.value);
  filterMatchIndex = 0;
  renderSurah();
  if (activeFilter) {
    focusFilteredRule(true);
  }
};

btnLearn.onclick = () => {
  mode = "learn";
  btnLearn.classList.add("active");
  btnQuiz.classList.remove("active");
  if (activeFilter) {
    focusFilteredRule(false);
  } else {
    resetInfoPanelDefault();
  }
};

btnQuiz.onclick = () => {
  mode = "quiz";
  btnQuiz.classList.add("active");
  btnLearn.classList.remove("active");
  resetInfoPanelDefault();
};

renderLegend();
renderSurah();

const installHelpBtn = document.getElementById("installHelpBtn");
const installModal = document.getElementById("installModal");
const closeModalBtn = document.getElementById("closeModalBtn");

installHelpBtn.onclick = () => {
  installModal.classList.remove("hidden");
};

closeModalBtn.onclick = () => {
  installModal.classList.add("hidden");
};

installModal.onclick = (e) => {
  if (e.target === installModal) {
    installModal.classList.add("hidden");
  }
};

installHelpBtn.onmouseenter = (e) => showTooltip(e, "Установить как приложение", "var(--primary)");
installHelpBtn.onmousemove = (e) => moveTooltip(e);
installHelpBtn.onmouseleave = () => hideTooltip();

const tooltipEl = document.createElement("div");
tooltipEl.className = "tj-tooltip hidden";
document.body.appendChild(tooltipEl);
let tooltipTimer = null;

function showTooltip(e, text, color, autoHide = false) {
  if (mode === "quiz") return;
  clearTimeout(tooltipTimer);
  tooltipEl.textContent = text;
  tooltipEl.style.borderColor = color;
  tooltipEl.classList.remove("hidden");
  moveTooltip(e);

  if (autoHide) {
    tooltipTimer = setTimeout(() => {
      hideTooltip();
    }, 2000);
  }
}

function moveTooltip(e) {
  const rect = tooltipEl.getBoundingClientRect();
  const margin = 12;
  const clientX = e.touches ? e.touches.clientX : e.clientX;
  const clientY = e.touches ? e.touches.clientY : e.clientY;

  let left = clientX - rect.width / 2;
  let top = clientY - rect.height - 14;

  if (left < margin) left = margin;
  if (left + rect.width > window.innerWidth - margin) {
    left = window.innerWidth - rect.width - margin;
  }
  if (top < margin) {
    top = clientY + 20;
  }

  tooltipEl.style.left = left + "px";
  tooltipEl.style.top = top + "px";
}

function hideTooltip() {
  clearTimeout(tooltipTimer);
  tooltipEl.classList.add("hidden");
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
