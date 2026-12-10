const RULES = {
  qalqalah: { name: "Калькаля (Эхо)", color: "#fee2e2", text: "#991b1b", desc: "Вибрация и лёгкий толчок при произнесении букв (ق ط ب ج د) с сукуном. Бывает малая (в середине слова) и большая (при остановке в конце)." },
  ghunnah: { name: "Гунна (Назализация)", color: "#fef3c7", text: "#92400e", desc: "Тянущийся носовой звук длительностью в 2 огласовки на удвоенных буквах Нун (نّ) и Мим (مّ)." },
  idgham: { name: "Идгам (Слияние)", color: "#dcfce7", text: "#166534", desc: "Слияние Нун сакина или танвина со следующей буквой (ي ر م ل و ن). С буквами (ي ن م و) читается с гунной, с (ل ر) — без гунны." },
  ikhfa: { name: "Ихфа (Сокрытие)", color: "#dbeafe", text: "#1e40af", desc: "Неполное, скрытое произношение Нун сакина или танвина с гунной перед 15 буквами (ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك)." },
  izhar: { name: "Изхар (Ясное чтение)", color: "#f3e8ff", text: "#6b21a8", desc: "Чёткое и раздельное чтение Нун сакина или танвина без гунны перед горловыми буквами (ء ه ع ح غ خ)." },
  madd: { name: "Мадд (Удлинение)", color: "#fce7f3", text: "#9d174d", desc: "Тянущийся гласный звук (2, 4 или 6 огласовок) при наличии букв мадда (ا و ي) и соответствующих огласовок." },
  tafkhim: { name: "Тафхим / Буква Ра", color: "#ffedd5", text: "#9a3412", desc: "Твёрдое (густое) произношение твёрдых букв (خ ص ض غ ط ق ظ), слова «Аллах» после фатхи/даммы или буквы Ра с фатхой/даммой." },
  waqf_la: { name: "Вакф «لا» (Запрет остановки)", color: "#fecaca", text: "#7f1d1d", desc: "Останавливаться здесь нельзя, так как это исказит или оборвёт смысл аята. Читайте слитно дальше." },
  waqf_ok: { name: "Вакф (Разрешённая / Желательная пауза)", color: "#fef08a", text: "#854d0e", desc: "Знак остановки (قلى — лучше остановиться, ج — можно остановиться, صلى — лучше продолжить, либо конец аята). При остановке последняя огласовка заменяется на сукун." }
};

const SURAHS = [
  {
    title: "1. Аль-Фатиха (Открывающая)",
    segments: [
      { t: "بِسْمِ ", r: null },
      { t: "اللَّهِ", r: "madd", note: "Мадд табии (2 огласовки), буква Лям читается мягко из-за кясры перед ней." },
      { t: " الرَّحْمَـٰنِ ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо, Лям шамсия не произносится." },
      { t: "الرَّحِيمِ ﴿١﴾", r: "waqf_ok", note: "Конец аята: остановка (Мадд арид лиссукун — тянем 2, 4 или 6 огласовок и ставим сукун)." },
      { t: " الْحَمْدُ لِلَّهِ ", r: null },
      { t: "رَبِّ", r: "tafkhim", note: "Буква Ра с фатхой читается твёрдо." },
      { t: " الْعَالَمِينَ ﴿٢﴾", r: "waqf_ok", note: "Конец аята: остановка с удлинением (Мадд арид)." },
      { t: " الرَّحْمَـٰنِ الرَّحِيمِ ﴿٣﴾", r: "madd", note: "Тянем звук «и» перед остановкой в конце аята." },
      { t: " مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾", r: "waqf_ok", note: "Конец аята: остановка с сукуном на букве Нун." },
      { t: " إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾", r: "madd", note: "Мадд арид при остановке в конце аята." },
      { t: " اهْدِنَا ", r: null },
      { t: "الصِّرَاطَ", r: "tafkhim", note: "Твёрдые буквы Сад, Ра и Та." },
      { t: " الْمُسْتَقِيمَ ﴿٦﴾", r: "waqf_ok", note: "Остановка в конце аята." },
      { t: " صِرَاطَ الَّذِينَ ", r: null },
      { t: "أَنْعَمْتَ", r: "izhar", note: "Изхар халькы: Нун с сукуном перед горловой буквой Айн (ع) читается чётко." },
      { t: " عَلَيْهِمْ ", r: null },
      { t: "غَيْرِ", r: "tafkhim", note: "Буква Гайн (غ) читается твёрдо, а Ра с кясрой — мягко." },
      { t: " الْمَغْضُوبِ عَلَيْهِمْ ", r: null },
      { t: "وَلَا الضَّالِّينَ ﴿٧﴾", r: "madd", note: "Мадд лязим (обязательное удлинение на 6 огласовок перед удвоенной Лям)." }
    ]
  },
  {
    title: "107. Аль-Маун (Знаки запрета и паузы)",
    segments: [
      { t: "أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ ﴿١﴾", r: "waqf_ok", note: "Остановка в конце аята." },
      { t: " فَذَٰلِكَ الَّذِي ", r: null },
      { t: "يَدُعُّ", r: "tafkhim", note: "Удвоенная буква Айн (عّ) читается напряжённо." },
      { t: " الْيَتِيمَ ﴿٢﴾", r: "waqf_ok", note: "Остановка в конце аята." },
      { t: " وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ ﴿٣﴾", r: "waqf_ok", note: "Остановка в конце аята." },
      { t: " فَوَيْلٌ لِّلْمُصَلِّينَ ﴿٤﴾", r: "idgham", note: "Идгам без гунны: танвин (ٌ) переходит в удвоенную Лям (لّ)." },
      { t: " الَّذِينَ هُمْ ", r: null },
      { t: "عَن صَلَاتِهِمْ", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Сад (ص) с твёрдой гунной." },
      { t: " سَاهُونَ ﴿٥﴾", r: "waqf_ok", note: "Смысл продолжается в следующем аяте, но в конце аята остановка разрешена." },
      { t: " الَّذِينَ هُمْ يُرَاءُونَ ﴿٦﴾", r: "madd", note: "Мадд муттасиль: после буквы мадда стоит хамза в одном слове (тянем 4-5 огласовок)." },
      { t: " وَيَمْنَعُونَ الْمَاعُونَ ﴿٧﴾", r: "waqf_ok", note: "Завершение суры с сукуном." }
    ]
  },
  {
    title: "112. Аль-Ихляс (Калькаля и Идгам)",
    segments: [
      { t: "قُلْ هُوَ ", r: null },
      { t: "اللَّهُ", r: "tafkhim", note: "Слово «Аллах» после фатхи читается твёрдо." },
      { t: " أَحَدٌ ﴿١﴾", r: "qalqalah", note: "Большая калькаля: при остановке буква Даль (د) получает сукун и произносится с отзвуком." },
      { t: " اللَّهُ ", r: null },
      { t: "الصَّمَدُ ﴿٢﴾", r: "qalqalah", note: "Большая калькаля на букве Даль при остановке." },
      { t: " لَمْ ", r: null },
      { t: "يَلِدْ", r: "qalqalah", note: "Малая калькаля: буква Даль с сукуном в середине чтения." },
      { t: " وَلَمْ ", r: null },
      { t: "يُولَدْ ﴿٣﴾", r: "qalqalah", note: "Большая калькаля при остановке в конце аята." },
      { t: " وَلَمْ ", r: null },
      { t: "يَكُن لَّهُ", r: "idgham", note: "Идгам без гунны: Нун с сукуном полностью сливается с Лям." },
      { t: " كُفُوًا ", r: "izhar", note: "Изхар: танвин перед хамзой в следующем слове читается ясно." },
      { t: "أَحَدٌ ﴿٤﴾", r: "qalqalah", note: "Большая калькаля при остановке." }
    ]
  },
  {
    title: "Пример знаков остановки (Аль-Бакара, 255)",
    segments: [
      { t: "اللَّهُ ", r: "tafkhim", note: "Твёрдое чтение слова «Аллах»." },
      { t: "لَا إِلَـٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ", r: null },
      { t: "ۚ", r: "waqf_ok", note: "Знак «ج» (Джим): допустимая остановка, смысл закончен." },
      { t: " لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ", r: "idgham", note: "Идгам с гунной: танвин перед буквой Вау (و) сливается с назализацией." },
      { t: "ۚ", r: "waqf_ok", note: "Допустимая остановка." },
      { t: " لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ", r: null },
      { t: "ۗ", r: "waqf_ok", note: "Знак «قلى» (Каля): лучше остановиться, чем продолжать." },
      { t: " مَن ذَا", r: "ikhfa", note: "Ихфа: Нун с сукуном скрывается перед буквой Заль (ذ)." },
      { t: " الَّذِي يَشْفَعُ عِندَهُ ", r: "ikhfa", note: "Ихфа: Нун с сукуном перед буквой Даль (د)." },
      { t: "إِلَّا بِإِذْنِهِ ", r: null },
      { t: "ۚ", r: "waqf_ok", note: "Допустимая остановка." },
      { t: " يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ", r: null },
      { t: "ۖ", r: "waqf_ok", note: "Знак «صلى» (Саля): остановка разрешена, но продолжить чтение лучше." },
      { t: " وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ ", r: "idgham", note: "Идгам с гунной: танвин перед буквой Мим (بِشَيْءٍ مِّنْ)." },
      { t: "عِلْمِهِ ", r: null },
      { t: "إِلَّا بِمَا شَاءَ ", r: "madd", note: "Мадд муттасиль (4-5 огласовок)." },
      { t: "ۚ", r: "waqf_ok", note: "Допустимая остановка." }
    ]
  },
  {
    title: "Пример запрета паузы «لا» (Аль-Маида, 51)",
    segments: [
      { t: "إِنَّ اللَّهَ ", r: "ghunnah", note: "Гунна на удвоенной букве Нун (نّ) — тянем 2 огласовки." },
      { t: "لَا يَهْدِي الْقَوْمَ الظَّالِمِينَ ", r: "tafkhim", note: "Твёрдые буквы Каф и За (ظ)." },
      { t: "لا", r: "waqf_la", note: "Знак «لا» (Лям-Алиф): ОСТАНОВКА ЗАПРЕЩЕНА! Если остановиться здесь, получится «Аллах не ведёт...», а при продолжении раскрывается полный смысл." }
    ]
  }
];

let currentSurah = 0;
let activeFilter = null;
let mode = "learn";
let score = 0;
let total = 0;

const surahSelect = document.getElementById("surahSelect");
const legend = document.getElementById("legend");
const ayahBox = document.getElementById("ayahBox");
const infoPanel = document.getElementById("infoPanel");
const btnLearn = document.getElementById("modeLearn");
const btnQuiz = document.getElementById("modeQuiz");

SURAHS.forEach((s, i) => {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = s.title;
  surahSelect.appendChild(opt);
});

function renderLegend() {
  legend.innerHTML = "";
  Object.entries(RULES).forEach(([key, val]) => {
    const tag = document.createElement("span");
    tag.className = "tag" + (activeFilter === key ? " selected" : "");
    tag.style.background = val.color;
    tag.style.color = val.text;
    tag.textContent = val.name;
    tag.onclick = () => {
      activeFilter = activeFilter === key ? null : key;
      renderLegend();
      renderSurah();
    };
    legend.appendChild(tag);
  });
}

function renderSurah() {
  ayahBox.innerHTML = "";
  SURAHS[currentSurah].segments.forEach((seg) => {
    const span = document.createElement("span");
    span.textContent = seg.t;
    if (seg.r) {
      const rule = RULES[seg.r];
      span.className = "seg" + (seg.r.startsWith("waqf") ? " waqf" : "");
      if (!activeFilter || activeFilter === seg.r) {
        span.style.background = rule.color;
        span.style.color = rule.text;
      } else {
        span.style.opacity = "0.35";
      }
      span.onclick = () => handleSegmentClick(seg);
    }
    ayahBox.appendChild(span);
  });
}

function handleSegmentClick(seg) {
  const rule = RULES[seg.r];
  if (mode === "learn") {
    infoPanel.innerHTML = `
      <div class="rule-title">${rule.name}</div>
      <p class="rule-desc"><strong>В этом месте:</strong> ${seg.note}</p>
      <p class="rule-desc"><strong>Общее правило:</strong> ${rule.desc}</p>
    `;
  } else {
    const keys = Object.keys(RULES).filter(k => k !== seg.r);
    const shuffled = keys.sort(() => 0.5 - Math.random()).slice(0, 3);
    const options = [...shuffled, seg.r].sort(() => 0.5 - Math.random());

    infoPanel.innerHTML = `
      <div class="quiz-header">
        <div class="rule-title">Какое правило применяется в фрагменте «${seg.t.trim()}»?</div>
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
        if (optKey === seg.r) {
          score++;
          b.classList.add("correct");
          document.getElementById("quizFeedback").innerHTML = `<strong style="color:#166534">Верно!</strong> ${seg.note}`;
        } else {
          b.classList.add("wrong");
          document.getElementById("quizFeedback").innerHTML = `<strong style="color:#991b1b">Ошибка.</strong> Правильный ответ: <b>${rule.name}</b>. ${seg.note}`;
        }
        document.querySelector(".score").textContent = `Счёт: ${score} / ${total}`;
      };
      quizOpts.appendChild(b);
    });
  }
}

surahSelect.onchange = (e) => {
  currentSurah = Number(e.target.value);
  renderSurah();
};

btnLearn.onclick = () => {
  mode = "learn";
  btnLearn.classList.add("active");
  btnQuiz.classList.remove("active");
  infoPanel.innerHTML = `<p class="rule-desc">Режим обучения: нажмите на любой выделенный участок или знак остановки.</p>`;
};

btnQuiz.onclick = () => {
  mode = "quiz";
  btnQuiz.classList.add("active");
  btnLearn.classList.remove("active");
  infoPanel.innerHTML = `<p class="rule-desc">Режим проверки: нажмите на любой подсвеченный фрагмент в тексте, чтобы угадать правило! Счёт: ${score} / ${total}</p>`;
};

renderLegend();
renderSurah();
