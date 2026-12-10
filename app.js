const RULES = {
  madd: {
    name: "Мадд (Удлинение)",
    color: "#dc2626",
    darkColor: "#f87171",
    desc: "Красным цветом выделены буквы мадда (ا و ي), которые тянутся на 2, 4 или 6 огласовок."
  },
    madd_lazim: {
    name: "Мадд Лязим (Обязательный — 6 огласовок)",
    color: "#881337",
    darkColor: "#fb7185",
    desc: "Бордовым цветом выделено обязательное удлинение строго на 6 огласовок (когда после буквы мадда стоит сукун или ташдид)."
  },
  ghunnah: {
    name: "Гунна / Идгам с гунной",
    color: "#16a34a",
    darkColor: "#4ade80",
    desc: "Зелёным цветом выделены назализация (نّ / مّ) и слияние с носовым звуком длительностью в 2 огласовки."
  },
  ikhfa: {
    name: "Ихфа / Икляб (Сокрытие)",
    color: "#059669",
    darkColor: "#34d399",
    desc: "Изумрудно-зелёным выделено скрытое произношение Нун сакина или танвина с гунной."
  },
  qalqalah: {
    name: "Калькаля (Эхо)",
    color: "#2563eb",
    darkColor: "#60a5fa",
    desc: "Синим цветом выделены буквы (ق ط ب ج د) с сукуном, которые читаются с лёгким отзвуком."
  },
  tafkhim: {
    name: "Тафхим (Твёрдое чтение)",
    color: "#1e3a8a",
    darkColor: "#93c5fd",
    desc: "Тёмно-синим выделены твёрдые буквы (خ ص ض غ ط ق ظ), твёрдая буква Ра и слово «Аллах» после фатхи/даммы."
  },
  silent: {
    name: "Идгам без гунны / Нечитаемая буква",
    color: "#9ca3af",
    darkColor: "#64748b",
    desc: "Серым цветом выделены буквы, которые не произносятся (хамзатуль-васль, лям шамсия или полное слияние без назализации)."
  },
  izhar: {
    name: "Изхар (Ясное чтение)",
    color: "#7c3aed",
    darkColor: "#c084fc",
    desc: "Чёткое и раздельное произношение Нун сакина или танвина без гунны перед горловыми буквами (ء ه ع ح غ خ)."
  },
  waqf_ok: {
    name: "Вакф (Разрешённая / Желательная пауза)",
    color: "#d97706",
    darkColor: "#fbbf24",
    desc: "Знаки остановки: «قلى» (аль-вакфу авля — лучше остановиться), «ج» (джаиз — можно остановиться), «صلى» (аль-васлю авля — лучше продолжить)."
  },
  waqf_la: {
    name: "Вакф «لا» (ля такыф — запрет остановки)",
    color: "#b91c1c",
    darkColor: "#fca5a5",
    desc: "Знак «لا» (ля такыф — не останавливайся): остановка здесь исказит смысл аята, нужно читать слитно дальше."
  }
};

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
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль (не читается при слитном чтении)." },
          { t: "للَّهِ " },
          { t: "ٱل", r: "silent", note: "Хамзатуль-васль и Лям шамсия (не произносятся)." },
          { t: "رَّ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "حْمَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (тянем 2 огласовки)." },
          { t: "نِ " },
          { t: "ٱل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "رَّ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "حِ" },
          { t: "ي", r: "madd", note: "Мадд арид лиссукун при остановке (тянем 2, 4 или 6 огласовок)." },
          { t: "مِ ﴿١﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): желательная остановка, огласовка заменяется на сукун." }
        ]
      },
      {
        num: "002",
        parts: [
          { t: "ٱ", r: "silent", note: "В начале чтения читается как «А»." },
          { t: "لْحَمْدُ لِلَّهِ " },
          { t: "رَ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "بِّ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не произносится." },
          { t: "لْعَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "لَمِ" },
          { t: "ي", r: "madd", note: "Мадд арид лиссукун при остановке." },
          { t: "نَ ﴿٢﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка с сукуном на букве Нун." }
        ]
      },
      {
        num: "003",
        parts: [
          { t: "ٱل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "رَّ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "حْمَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "نِ " },
          { t: "ٱل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "رَّ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "حِ" },
          { t: "ي", r: "madd", note: "Мадд арид лиссукун при остановке." },
          { t: "مِ ﴿٣﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка." }
        ]
      },
      {
        num: "004",
        parts: [
          { t: "مَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "لِكِ يَوْمِ " },
          { t: "ٱل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "دِّ" },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "نِ ﴿٤﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка." }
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
          { t: "نُ ﴿٥﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка." }
        ]
      },
      {
        num: "006",
        parts: [
          { t: "ٱ", r: "silent", note: "В начале аята читается с кясрой «И»." },
          { t: "هْدِنَ" },
          { t: "ا", r: "madd", note: "При слитном чтении Алиф выпадает перед следующей хамзой." },
          { t: " ٱل", r: "silent", note: "Хамзатуль-васль и Лям шамсия не читаются." },
          { t: "صِّ", r: "tafkhim", note: "Твёрдая буква Сад (ص)." },
          { t: "رَ", r: "tafkhim", note: "Твёрдая буква Ра с фатхой." },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "طَ", r: "tafkhim", note: "Твёрдая буква Та (ط)." },
          { t: " ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْمُسْتَ" },
          { t: "قِ", r: "tafkhim", note: "Твёрдая буква Каф (ق)." },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "مَ ﴿٦﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка." }
        ]
      },
      {
        num: "007",
        parts: [
          { t: "صِ", r: "tafkhim", note: "Твёрдая буква Сад." },
          { t: "رَ", r: "tafkhim", note: "Твёрдая буква Ра с фатхой." },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "طَ", r: "tafkhim", note: "Твёрдая буква Та." },
          { t: " ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لَّذِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "نَ أَ" },
          { t: "نْ", r: "izhar", note: "Изхар: Нун с сукуном перед горловой буквой Айн (ع) читается чётко без гунны." },
          { t: "عَمْتَ عَلَيْهِمْ " },
          { t: "غَ", r: "tafkhim", note: "Твёрдая буква Гайн (غ)." },
          { t: "يْرِ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْمَ" },
          { t: "غْ", r: "tafkhim", note: "Твёрдая буква Гайн." },
          { t: "ضُ", r: "tafkhim", note: "Твёрдая буква Дад (ض)." },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "بِ عَلَيْهِمْ وَلَ" },
          { t: "ا", r: "madd", note: "Алиф не тянется при слиянии со следующей буквой." },
          { t: " ٱل", r: "silent", note: "Лям шамсия не произносится." },
          { t: "ضَّ", r: "tafkhim", note: "Твёрдая буква Дад." },
          { t: "آ", r: "madd_lazim", note: "Мадд лязим кильми мусаккаль: обязательное удлинение строго на 6 огласовок перед удвоенной Лям (لِّ)." },
          { t: "لِّ" },
          { t: "ي", r: "madd", note: "Мадд арид при остановке." },
          { t: "نَ ﴿٧﴾", r: "waqf_ok", note: "Конец суры Аль-Фатиха." }
        ]
      }
    ]
  },
    {
    title: "108. Аль-Каусар (Обилие)",
    surahNum: "108",
    ayahs: [
      {
        num: "001",
        parts: [
          { t: "إِ" },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ) — тянем носовой звук 2 огласовки." },
          { t: "آ", r: "madd", note: "Мадд мунфасиль (раздельное удлинение на 4–5 огласовок перед хамзой в следующем слове)." },
          { t: " أَعْ" },
          { t: "طَ", r: "tafkhim", note: "Твёрдая буква Та (ط)." },
          { t: "يْنَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "كَ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается при слитном чтении." },
          { t: "لْكَوْثَ" },
          { t: "رَ ﴿١﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка с сукуном на букве Ра (из-за фатхи перед ней Ра читается твёрдо)." }
        ]
      },
      {
        num: "002",
        parts: [
          { t: "فَ" },
          { t: "صَ", r: "tafkhim", note: "Твёрдая буква Сад (ص)." },
          { t: "لِّ لِ" },
          { t: "رَ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "بِّكَ وَ" },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "نْحَ" },
          { t: "رْ ﴿٢﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка. Буква Нун с сукуном перед горловой буквой Ха (ح) читается ясно (Изхар), а Ра после фатхи звучит твёрдо." }
        ]
      },
      {
        num: "003",
        parts: [
          { t: "إِ" },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ) — тянем 2 огласовки." },
          { t: " شَانِئَكَ هُوَ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْأَ" },
          { t: "بْ", r: "qalqalah", note: "Малая калькаля: буква Ба (ب) с сукуном в середине слова звучит с лёгким отзвуком." },
          { t: "تَ" },
          { t: "رُ ﴿٣﴾", r: "waqf_ok", note: "Конец суры Аль-Каусар: остановка с сукуном, буква Ра после фатхи читается твёрдо." }
        ]
      }
    ]
  },
  {
    title: "111. Аль-Масад (Пальмовые волокна)",
    surahNum: "111",
    ayahs: [
      {
        num: "001",
        parts: [
          { t: "تَبَّتْ يَدَ" },
          { t: "آ", r: "madd", note: "Мадд мунфасиль (4–5 огласовок)." },
          { t: " أَبِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " لَهَ" },
          { t: "بٍ", r: "ghunnah", note: "Идгам с гунной: танвин переходит в букву Вау (و) с назализацией в 2 огласовки." },
          { t: " وَتَ" },
          { t: "بَّ ﴿١﴾", r: "qalqalah", note: "Большая калькаля на удвоенной букве Ба (بّ) при остановке в конце аята." }
        ]
      },
      {
        num: "002",
        parts: [
          { t: "مَ" },
          { t: "آ", r: "madd", note: "Мадд мунфасиль (4–5 огласовок)." },
          { t: " أَ" },
          { t: "غْ", r: "tafkhim", note: "Твёрдая буква Гайн (غ)." },
          { t: "نَ" },
          { t: "ىٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " عَنْهُ مَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "لُهُۥ وَمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " كَسَ" },
          { t: "بَ ﴿٢﴾", r: "qalqalah", note: "Большая калькаля на букве Ба (ب) при остановке в конце аята." }
        ]
      },
      {
        num: "003",
        parts: [
          { t: "سَيَ" },
          { t: "صْ", r: "tafkhim", note: "Твёрдая буква Сад (ص)." },
          { t: "لَ" },
          { t: "ىٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " نَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "رًا", r: "ikhfa", note: "Ихфа: танвин скрывается перед буквой Заль (ذ) с гунной в 2 огласовки." },
          { t: " ذَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "تَ لَهَ" },
          { t: "بٍ ﴿٣﴾", r: "qalqalah", note: "Большая калькаля на букве Ба (ب) при остановке в конце аята." }
        ]
      },
      {
        num: "004",
        parts: [
          { t: "وَ" },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "مْرَأَتُهُۥ حَ" },
          { t: "مَّ", r: "ghunnah", note: "Гунна на удвоенной букве Мим (مّ) — тянем носовой звук 2 огласовки." },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "لَةَ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْحَ" },
          { t: "طَ", r: "tafkhim", note: "Твёрдая буква Та (ط)." },
          { t: "بِ ﴿٤﴾", r: "qalqalah", note: "Большая калькаля на букве Ба (ب) при остановке." }
        ]
      },
      {
        num: "005",
        parts: [
          { t: "فِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " جِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "دِهَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " حَ" },
          { t: "بْ", r: "qalqalah", note: "Малая калькаля: буква Ба (ب) с сукуном в середине слова звучит с лёгким отзвуком." },
          { t: "لٌ", r: "ghunnah", note: "Идгам с гунной: танвин полностью сливается с удвоенной Мим (مِّن) с назализацией." },
          { t: " مِّ" },
          { t: "ن", r: "ghunnah", note: "Идгам с гунной: Нун с сукуном сливается со следующей буквой Мим (مَّسَدٍ) с назализацией." },
          { t: " مَّسَ" },
          { t: "دٍۭ ﴿٥﴾", r: "qalqalah", note: "Большая калькаля на букве Даль (د) в конце суры." }
        ]
      }
    ]
  },

  {
    title: "112. Аль-Ихляс (Очищение веры)",
    surahNum: "112",
    ayahs: [
      {
        num: "001",
        parts: [
          { t: "قُ", r: "tafkhim", note: "Твёрдая буква Каф." },
          { t: "لْ هُوَ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "للَّ", r: "tafkhim", note: "Лям в слове «Аллах» после фатхи читается твёрдо." },
          { t: "هُ أَحَ" },
          { t: "دٌ ﴿١﴾", r: "qalqalah", note: "Большая калькаля: при остановке танвин заменяется на сукун, и буква Даль (د) звучит с отзвуком." }
        ]
      },
      {
        num: "002",
        parts: [
          { t: "ٱ", r: "silent", note: "В начале аята читается «А»." },
          { t: "للَّ", r: "tafkhim", note: "Твёрдая Лям в слове «Аллах»." },
          { t: "هُ " },
          { t: "ٱل", r: "silent", note: "Лям шамсия не читается." },
          { t: "صَّ", r: "tafkhim", note: "Твёрдая буква Сад." },
          { t: "مَ" },
          { t: "دُ ﴿٢﴾", r: "qalqalah", note: "Большая калькаля на букве Даль (د) при остановке в конце аята." }
        ]
      },
      {
        num: "003",
        parts: [
          { t: "لَمْ يَلِ" },
          { t: "دْ", r: "qalqalah", note: "Малая калькаля: буква Даль с сукуном в середине аята." },
          { t: " وَلَمْ يُ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "لَ" },
          { t: "دْ ﴿٣﴾", r: "qalqalah", note: "Большая калькаля при остановке в конце аята." }
        ]
      },
      {
        num: "004",
        parts: [
          { t: "وَلَمْ يَكُ" },
          { t: "ن", r: "silent", note: "Идгам без гунны: Нун с сукуном полностью сливается с Лям." },
          { t: " لَّهُۥ كُفُ" },
          { t: "وًا", r: "izhar", note: "Изхар: танвин перед хамзой в следующем слове читается чётко без гунны." },
          { t: " أَحَ" },
          { t: "دٌ ﴿٤﴾", r: "qalqalah", note: "Большая калькаля на букве Даль при остановке." }
        ]
      }
    ]
  },
    {
    title: "113. Аль-Фаляк (Рассвет)",
    surahNum: "113",
    ayahs: [
      {
        num: "001",
        parts: [
          { t: "قُ", r: "tafkhim", note: "Твёрдая буква Каф (ق)." },
          { t: "لْ أَعُ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "ذُ بِ" },
          { t: "رَ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "بِّ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается при слиянии." },
          { t: "لْفَلَ" },
          { t: "قِ ﴿١﴾", r: "qalqalah", note: "Большая калькаля: при остановке в конце аята буква Каф (ق) получает сукун и звучит с отзвуком." }
        ]
      },
            {
        num: "002",
        parts: [
          { t: "مِ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Шин (ش) с гунной в 2 огласовки." },
          { t: " شَرِّ مَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " خَ", r: "tafkhim", note: "Твёрдая буква Ха (خ)." },
          { t: "لَ" },
          { t: "قَ ﴿٢﴾", r: "qalqalah", note: "Большая калькаля на букве Каф (ق) при остановке в конце аята." }
        ]
      },

      {
        num: "003",
        parts: [
          { t: "وَمِ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Шин (ش) с гунной." },
          { t: " شَ" },
          { t: "رِّ غَ", r: "tafkhim", note: "Твёрдая буква Гайн (غ)." },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "سِ" },
          { t: "قٍ", r: "izhar", note: "Изхар: танвин перед хамзой (إِذَا) читается ясно и чётко без гунны." },
          { t: " إِذَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " وَ" },
          { t: "قَ", r: "tafkhim", note: "Твёрдая буква Каф." },
          { t: "بَ ﴿٣﴾", r: "qalqalah", note: "Большая калькаля на букве Ба (ب) при остановке." }
        ]
      },

            {
        num: "004",
        parts: [
          { t: "وَمِ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Шин (ش) с гунной." },
          { t: " شَرِّ " },
          { t: "ٱل", r: "silent", note: "Хамзатуль-васль и Лям шамсия не произносятся." },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ) — тянем носовой звук 2 огласовки." },
          { t: "فَّ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "ثَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "تِ فِ" },
          { t: "ي", r: "silent", note: "Долгота буквы Йа выпадает при слиянии со следующим сукуном (ильтико ус-сакинайн)." },
          { t: " ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْعُ" },
          { t: "قَ", r: "tafkhim", note: "Твёрдая буква Каф." },
          { t: "دِ ﴿٤﴾", r: "qalqalah", note: "Большая калькаля на букве Даль (د) при остановке." }
        ]
      },

            {
        num: "005",
        parts: [
          { t: "وَمِ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Шин (ش) с гунной." },
          { t: " شَرِّ حَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "سِ" },
          { t: "دٍ", r: "izhar", note: "Изхар: танвин перед хамзой (إِذَا) читается ясно и чётко без гунны." },
          { t: " إِذَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " حَسَ" },
          { t: "دَ ﴿٥﴾", r: "qalqalah", note: "Большая калькаля на букве Даль (د) в конце суры." }
        ]
      }

    ]
  },
  {
    title: "114. Ан-Нас (Люди)",
    surahNum: "114",
    ayahs: [
      {
        num: "001",
        parts: [
          { t: "قُ", r: "tafkhim", note: "Твёрдая буква Каф." },
          { t: "لْ أَعُ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "ذُ بِ" },
          { t: "رَ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо." },
          { t: "بِّ " },
          { t: "ٱل", r: "silent", note: "Хамзатуль-васль и Лям шамсия не произносятся." },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ) — тянем 2 огласовки." },
          { t: "ا", r: "madd", note: "Мадд арид лиссукун при остановке (2, 4 или 6 огласовок)." },
          { t: "سِ ﴿١﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка с сукуном на букве Син." }
        ]
      },
      {
        num: "002",
        parts: [
          { t: "مَلِكِ " },
          { t: "ٱل", r: "silent", note: "Лям шамсия не читается." },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ)." },
          { t: "ا", r: "madd", note: "Мадд арид при остановке." },
          { t: "سِ ﴿٢﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка." }
        ]
      },
      {
        num: "003",
        parts: [
          { t: "إِلَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "هِ " },
          { t: "ٱل", r: "silent", note: "Лям шамсия не читается." },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ)." },
          { t: "ا", r: "madd", note: "Мадд арид при остановке." },
          { t: "سِ ﴿٣﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка." }
        ]
      },
      {
        num: "004",
        parts: [
          { t: "مِ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Шин (ش) с гунной." },
          { t: " شَرِّ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْوَسْوَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "سِ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْخَ", r: "tafkhim", note: "Твёрдая буква Ха (خ)." },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ)." },
          { t: "ا", r: "madd", note: "Мадд арид при остановке." },
          { t: "سِ ﴿٤﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка." }
        ]
      },
      {
        num: "005",
        parts: [
          { t: "ٱ", r: "silent", note: "В начале аята читается как «А»." },
          { t: "لَّذِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " يُوَسْوِسُ فِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " صُ", r: "tafkhim", note: "Твёрдая буква Сад (ص)." },
          { t: "دُ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "رِ " },
          { t: "ٱل", r: "silent", note: "Лям шамсия не читается." },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ)." },
          { t: "ا", r: "madd", note: "Мадд арид при остановке." },
          { t: "سِ ﴿٥﴾", r: "waqf_ok", note: "Конец аята (раъсуль-ая): остановка." }
        ]
      },
      {
        num: "006",
        parts: [
          { t: "مِنَ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْجِ" },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ)." },
          { t: "ةِ وَ" },
          { t: "ٱل", r: "silent", note: "Лям шамсия не читается." },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ)." },
          { t: "ا", r: "madd", note: "Мадд арид при остановке." },
          { t: "سِ ﴿٦﴾", r: "waqf_ok", note: "Конец суры Ан-Нас." }
        ]
      }
    ]
  },

  {
    title: "2. Аят аль-Курси (Аль-Бакара, 255 — целиком)",
    surahNum: "002",
    ayahs: [
      {
        num: "255",
        parts: [
          { t: "ٱللَّ", r: "tafkhim", note: "Твёрдая Лям в слове «Аллах» в начале чтения." },
          { t: "هُ لَ" },
          { t: "آ", r: "madd", note: "Мадд мунфасиль (раздельное удлинение на 4–5 огласовок)." },
          { t: " إِلَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (естественное удлинение на 2 огласовки)." },
          { t: "هَ إِلَّ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " هُوَ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается при слитном чтении." },
          { t: "لْحَيُّ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْ" },
          { t: "قَ", r: "tafkhim", note: "Твёрдая буква Каф (ق)." },
          { t: "يُّ" },
          { t: "و", r: "madd", note: "Мадд арид лиссукун при остановке (2, 4 или 6 огласовок)." },
          { t: "مُ " },
          { t: "ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз — разрешённая остановка): можно остановиться или продолжить." },
          { t: " لَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " تَأْخُذُهُۥ سِنَ" },
          { t: "ةٌ", r: "ghunnah", note: "Идгам с гунной: танвин переходит в букву Вау (و) с назализацией." },
          { t: " وَلَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " نَوْمٌ " },
          { t: "ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз — разрешённая остановка)." },
          { t: " لَّهُۥ مَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " فِ" },
          { t: "ي", r: "silent", note: "Долгота буквы Йа выпадает при встрече двух сукунов." },
          { t: " ٱل", r: "silent", note: "Хамзатуль-васль и Лям шамсия не произносятся." },
          { t: "سَّمَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "وَ" },
          { t: "ٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "تِ وَمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " فِ" },
          { t: "ي", r: "silent", note: "Долгота буквы Йа выпадает при слиянии." },
          { t: " ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْأَ" },
          { t: "رْ", r: "tafkhim", note: "Буква Ра с сукуном после фатхи читается твёрдо." },
          { t: "ضِ", r: "tafkhim", note: "Твёрдая буква Дад (ض)." },
          { t: " ۗ", r: "waqf_ok", note: "Знак «قلى» (аль-вакфу авля — остановка предпочтительнее): лучше сделать паузу." },
          { t: " مَ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Заль (ذ) с гунной." },
          { t: " ذَا " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لَّذِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " يَشْفَعُ عِ" },
          { t: "ن", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Даль (د) с гунной." },
          { t: "دَهُۥٓ إِلَّ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " بِإِذْنِهِۦ " },
          { t: "ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз — разрешённая остановка)." },
          { t: " يَعْلَمُ مَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " بَيْنَ أَيْدِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "هِمْ وَمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " خَ", r: "tafkhim", note: "Твёрдая буква Ха (خ)." },
          { t: "لْفَهُمْ " },
          { t: "ۖ", r: "waqf_ok", note: "Знак «صلى» (аль-васлю авля — продолжение предпочтительнее): лучше читать без паузы." },
          { t: " وَلَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " يُحِ" },
          { t: "ي", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "طُ", r: "tafkhim", note: "Твёрдая буква Та (ط)." },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "نَ بِشَيْ" },
          { t: "ءٍ", r: "ghunnah", note: "Идгам с гунной: танвин перед буквой Мим (مِّنْ) сливается с назализацией." },
          { t: " مِّ" },
          { t: "نْ", r: "izhar", note: "Изхар: Нун с сукуном перед горловой буквой Айн (ع) читается ясно без гунны." },
          { t: " عِلْمِهِۦٓ إِلَّ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " بِمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " شَ" },
          { t: "آ", r: "madd", note: "Мадд муттасиль (обязательное удлинение на 4–5 огласовок в одном слове)." },
          { t: "ءَ " },
          { t: "ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз — разрешённая остановка)." },
          { t: " وَسِعَ كُ" },
          { t: "رْ", r: "tafkhim", note: "Буква Ра с сукуном после даммы читается твёрдо." },
          { t: "سِيُّهُ " },
          { t: "ٱل", r: "silent", note: "Хамзатуль-васль и Лям шамсия не произносятся." },
          { t: "سَّمَ" },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "وَ" },
          { t: "ٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "تِ وَ" },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْأَ" },
          { t: "رْ", r: "tafkhim", note: "Буква Ра с сукуном после фатхи читается твёрдо." },
          { t: "ضَ", r: "tafkhim", note: "Твёрдая буква Дад (ض)." },
          { t: " ۖ", r: "waqf_ok", note: "Знак «صلى» (аль-васлю авля — лучше продолжить чтение без остановки)." },
          { t: " وَلَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " يَـُٔ" },
          { t: "و", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "دُهُۥ حِفْ" },
          { t: "ظُ", r: "tafkhim", note: "Твёрдая буква За (ظ)." },
          { t: "هُمَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " ۚ", r: "waqf_ok", note: "Знак «ج» (джаиз — разрешённая остановка)." },
          { t: " وَهُوَ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْعَلِيُّ " },
          { t: "ٱ", r: "silent", note: "Хамзатуль-васль не читается." },
          { t: "لْعَ" },
          { t: "ظِ", r: "tafkhim", note: "Твёрдая буква За (ظ)." },
          { t: "ي", r: "madd", note: "Мадд арид лиссукун при остановке (тянем 2, 4 или 6 огласовок)." },
          { t: "مُ ﴿٢٥٥﴾", r: "waqf_ok", note: "Конец Аята аль-Курси (раъсуль-ая): остановка с сукуном на букве Мим." }
        ]
      }
    ]
  },
  
  {
    title: "Пример знака запрета остановки «لا» (Аль-Маида, 51)",
    surahNum: "005",
    ayahs: [
      {
        num: "051",
        parts: [
          { t: "إِ" },
          { t: "نَّ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ) — тянем 2 огласовки." },
          { t: " ٱ", r: "silent", note: "Хамзатуль-васль." },
          { t: "للَّ", r: "tafkhim", note: "Твёрдая Лям в слове «Аллах»." },
          { t: "هَ لَ" },
          { t: "ا", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: " يَهْدِ" },
          { t: "ي", r: "silent", note: "Долгота буквы Йа выпадает при переходе к следующему слову." },
          { t: " ٱ", r: "silent", note: "Хамзатуль-васль." },
          { t: "لْ" },
          { t: "قَ", r: "tafkhim", note: "Твёрдая буква Каф." },
          { t: "وْمَ " },
          { t: "ٱل", r: "silent", note: "Лям шамсия не читается." },
          { t: "ظَّ", r: "tafkhim", note: "Твёрдая буква За (ظ)." },
          { t: "ـٰ", r: "madd", note: "Мадд табии (2 огласовки)." },
          { t: "لِمِ" },
          { t: "ي", r: "madd", note: "Мадд арид." },
          { t: "نَ " },
          { t: "لا", r: "waqf_la", note: "Знак «لا» (ля такыф — не останавливайся): ОСТАНОВКА ЗАПРЕЩЕНА! Пауза здесь оборвёт предложение и исказит смысл." }
        ]
      }
    ]
  }
];

let currentSurah = 0;
let activeFilter = null;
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

function renderLegend() {
  legend.innerHTML = "";
  Object.entries(RULES).forEach(([key, val]) => {
    const tag = document.createElement("span");
    tag.className = "tag" + (activeFilter === key ? " selected" : "");
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.background = getRuleColor(key);
    tag.appendChild(dot);
    tag.appendChild(document.createTextNode(val.name));
    tag.onclick = () => {
      activeFilter = activeFilter === key ? null : key;
      renderLegend();
      renderSurah();
    };
    legend.appendChild(tag);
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
  playAllBtn.textContent = "▶️ Вся сура";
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

  const url = `${AUDIO_BASE}${surah.surahNum}${ayah.num}.mp3`;
  currentAudio = new Audio(url);

  currentAudio.play().catch(() => {
    stopAudio();
    infoPanel.innerHTML = `<p class="rule-desc">Не удалось загрузить аудио. Проверьте интернет (прослушанные аяты сохраняются для работы офлайн).</p>`;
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
    playAllBtn.textContent = "⏹ Стоп";
    playAllBtn.classList.add("active");
    playAyahByIndex(0);
  }
};

function renderSurah() {
  ayahBox.innerHTML = "";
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

        if (activeFilter && activeFilter !== part.r) {
          span.classList.add("dimmed");
        }

        span.onclick = () => handlePartClick(part);
        row.appendChild(span);
      }
    });

    ayahBox.appendChild(row);
  });
}

function handlePartClick(part) {
  const rule = RULES[part.r];
  const color = getRuleColor(part.r);

  if (mode === "learn") {
    infoPanel.innerHTML = `
      <div class="rule-title" style="color:${color}">${rule.name}</div>
      <p class="rule-desc"><strong>Разбор фрагмента «${part.t.trim()}»:</strong> ${part.note}</p>
      <p class="rule-desc"><strong>Правило мусхафа:</strong> ${rule.desc}</p>
    `;
  } else {
    const keys = Object.keys(RULES).filter(k => k !== part.r);
    const shuffled = keys.sort(() => 0.5 - Math.random()).slice(0, 3);
    const options = [...shuffled, part.r].sort(() => 0.5 - Math.random());

    infoPanel.innerHTML = `
      <div class="quiz-header">
        <div class="rule-title">Какое правило выделено в «${part.t.trim()}»?</div>
        <div class="score">Счёт: ${score} / ${total}</div>
      </div>
      <div class="quiz-options" id="quizOpts"></div>
      <div class="quiz-feedback" id="quizFeedback"></div>
    `;

    const quizOpts = document.getElementById("quizOpts");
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
          document.getElementById("quizFeedback").innerHTML = `<strong>Верно!</strong> ${part.note}`;
        } else {
          b.classList.add("wrong");
          document.getElementById("quizFeedback").innerHTML = `<strong>Ошибка.</strong> Правильный ответ: <b>${rule.name}</b>. ${part.note}`;
        }
        document.querySelector(".score").textContent = `Счёт: ${score} / ${total}`;
      };
      quizOpts.appendChild(b);
    });
  }
}

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️ День" : "🌙 Ночь";
  renderLegend();
  renderSurah();
};

surahSelect.onchange = (e) => {
  stopAudio();
  currentSurah = Number(e.target.value);
  renderSurah();
};

btnLearn.onclick = () => {
  mode = "learn";
  btnLearn.classList.add("active");
  btnQuiz.classList.remove("active");
  infoPanel.innerHTML = `<p class="rule-desc">Режим обучения: нажмите на любую цветную букву или знак остановки.</p>`;
};

btnQuiz.onclick = () => {
  mode = "quiz";
  btnQuiz.classList.add("active");
  btnLearn.classList.remove("active");
  infoPanel.innerHTML = `<p class="rule-desc">Режим проверки: нажмите на цветную букву в тексте, чтобы угадать правило! Счёт: ${score} / ${total}</p>`;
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
const tooltipEl = document.createElement("div");
tooltipEl.className = "tj-tooltip hidden";
document.body.appendChild(tooltipEl);

function showTooltip(e, text, color) {
  if (mode === "quiz") return;
  tooltipEl.textContent = text;
  tooltipEl.style.borderColor = color;
  tooltipEl.classList.remove("hidden");
  moveTooltip(e);
}

function moveTooltip(e) {
  tooltipEl.style.left = e.clientX + "px";
  tooltipEl.style.top = e.clientY + "px";
}

function hideTooltip() {
  tooltipEl.classList.add("hidden");
}
