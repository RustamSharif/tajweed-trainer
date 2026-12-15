let letterAudio = null;
let voiceGender = localStorage.getItem("tajweed_voice") || "male";

const SIFAT_LETTERS = [
  { l: "ا / ء", audio: "alif.mp3", name: "Алиф / Хамза", pairs: ["Джахр (звонкость)", "Шидда (смычка)", "Истифаль (мягкость)", "Инфитах (раскрытие)", "Исмат (тяжесть)"], single: "Нет одиночных сыфатов" },
  { l: "ب", audio: "baa.mp3", name: "Ба", pairs: ["Джахр", "Шидда", "Истифаль", "Инфитах", "Изляк (лёгкость)"], single: "Калькаля (отзвук)" },
  { l: "ت", audio: "taa.mp3", name: "Та", pairs: ["Хамс (придыхание)", "Шидда", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ث", audio: "thaa.mp3", name: "Са", pairs: ["Хамс", "Рахава (проточность)", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ج", audio: "jeem.mp3", name: "Джим", pairs: ["Джахр", "Шидда", "Истифаль", "Инфитах", "Исмат"], single: "Калькаля (отзвук)" },
  { l: "ح", audio: "haa.mp3", name: "Ха (мягкая)", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "خ", audio: "khaa.mp3", name: "Ха (твёрдая)", pairs: ["Хамс", "Рахава", "Исти'ля (подъём/твёрдость)", "Инфитах", "Исмат"], single: "Нет" },
  { l: "د", audio: "dal.mp3", name: "Даль", pairs: ["Джахр", "Шидда", "Истифаль", "Инфитах", "Исмат"], single: "Калькаля (отзвук)" },
  { l: "ذ", audio: "thal.mp3", name: "Заль", pairs: ["Джахр", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ر", audio: "raa.mp3", name: "Ра", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль (кроме твёрдых случаев)", "Инфитах", "Изляк"], single: "Инхираф (отклонение), Такрир (лёгкая вибрация)" },
  { l: "ز", audio: "zay.mp3", name: "Зай", pairs: ["Джахр", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Сафир (свист)" },
  { l: "س", audio: "seen.mp3", name: "Син", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Сафир (свист)" },
  { l: "ش", audio: "sheen.mp3", name: "Шин", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Тафашши (рассеивание воздуха)" },
  { l: "ص", audio: "sad.mp3", name: "Сад", pairs: ["Хамс", "Рахава", "Исти'ля (твёрдость)", "Итбак (смыкание)", "Исмат"], single: "Сафир (свист)" },
  { l: "ض", audio: "dad.mp3", name: "Дад", pairs: ["Джахр", "Рахава", "Исти'ля (твёрдость)", "Итбак (смыкание)", "Исмат"], single: "Иститаля (удлинение звука по краю языка)" },
  { l: "ط", audio: "tah.mp3", name: "Та (твёрдая)", pairs: ["Джахр", "Шидда", "Исти'ля (твёрдость)", "Итбак (смыкание)", "Исмат"], single: "Калькаля (отзвук)" },
  { l: "ظ", audio: "zah.mp3", name: "За (твёрдая)", pairs: ["Джахр", "Рахава", "Исти'ля (твёрдость)", "Итбак (смыкание)", "Исмат"], single: "Нет" },
  { l: "ع", audio: "ain.mp3", name: "Айн", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "غ", audio: "ghain.mp3", name: "Гайн", pairs: ["Джахр", "Рахава", "Исти'ля (твёрдость)", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ف", audio: "faa.mp3", name: "Фа", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Изляк"], single: "Нет" },
  { l: "ق", audio: "qaf.mp3", name: "Каф", pairs: ["Джахр", "Шидда", "Исти'ля (твёрдость)", "Инфитах", "Исмат"], single: "Калькаля (отзвук)" },
  { l: "ك", audio: "kaf.mp3", name: "Кяф", pairs: ["Хамс", "Шидда", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ل", audio: "lam.mp3", name: "Лям", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль (кроме слова Аллах)", "Инфитах", "Изляк"], single: "Инхираф (отклонение кончика языка)" },
  { l: "م", audio: "meem.mp3", name: "Мим", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль", "Инфитах", "Изляк"], single: "Гунна (носовой призвук)" },
  { l: "ن", audio: "noon.mp3", name: "Нун", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль", "Инфитах", "Изляк"], single: "Гунна (носовой призвук)" },
  { l: "هـ", audio: "waw.mp3", name: "Ха (глубокая)", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "و", audio: "haa2.mp3", name: "Уау", pairs: ["Джахр", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Лин (мягкость при сукуне после фатхи)" },
  { l: "ي", audio: "yaa.mp3", name: "Йа", pairs: ["Джахр", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Лин (мягкость при сукуне после фатхи)" }
];

const ADABS_LIST = [
  { title: "1. Искреннее намерение (Ихляс)", text: "Читать Коран исключительно ради довольства Аллаха, стремясь к знанию и исправлению своего сердца, а не ради похвалы людей." },
  { title: "2. Ритуальная чистота (Вуду) и место", text: "Совершить малое омовение, выбрать чистое и спокойное место, по возможности повернуться лицом в сторону Киблы и использовать сивак перед чтением." },
  { title: "3. Истиаза и Басмаля", text: "Перед началом чтения произнести «А'узу билляхи минаш-шайтанир-раджим» (просьба о защите от шайтана), а в начале суры — «Бисмилляхир-Рахманир-Рахим» (кроме суры Ат-Тауба)." },
  { title: "4. Размеренное чтение (Тартиль)", text: "Не торопиться и не проглатывать буквы, соблюдать правила таджвида, остановки (вакф) и размышлять над смыслами аятов." },
  { title: "5. Благоговение и украшение голоса", text: "Читать красивым, спокойным голосом, не повышая его чрезмерно и не мешая тем, кто рядом совершает намаз или читает Коран." },
  { title: "6. Уважение к Мусхафу", text: "Не класть на Коран посторонние предметы, не брать его без омовения и не оставлять раскрытым без надобности." }
];

const RARE_SIGNS_LIST = [
  { sign: "ن", title: "Малый Нун", desc: "Маленькая буква Нун над строкой в суре Аль-Анбия (21:88) в слове «نُۨجِى» (нунджи). Означает, что вторая буква Нун произносится полностью (скрыто с ихфа перед Джим)." },
  { sign: "س", title: "Малый Син", desc: "Маленькая буква Син над или под буквой «Сад» (ص). Если «س» сверху (Аль-Бакара 2:245 — يَبْصُۜطُ; Аль-А'раф 7:69 — بَصْۜطَةً), читается ТОЛЬКО «Син». Если снизу (Ат-Тур 52:37 — ٱلْمُصَۜيْطِرُونَ), разрешено читать и «Сад», и «Син»." },
  { sign: "ا", title: "Точка Тасхиль (Фуссылят, 41:44)", desc: "Чёрная точка над вторым алифом в слове «ءَا۬عْجَمِىٌّ» означает «Тасхиль» (облегчение): вторая хамза произносится мягко, средне между хамзой и алифом, без резкого толчка." },
  { sign: "ن", title: "Ромб Ишмам (Юсуф, 12:11)", desc: "Чёрный ромб над буквой Нун в слове «تَأْمَ۫نَّا» означает «Ишмам»: во время удвоенной гунны губы вытягиваются трубочкой (как для даммы), но звук «У» при этом не произносится." },
  { sign: "ر", title: "Точка Ималя (Худ, 11:41)", desc: "Чёрная точка (ромб) под буквой Ра в слове «مَجْرٜىٰهَا» — единственное место в риваяте Хафс: фатха наклоняется к кясре, а алиф — к йя. Читается как «МаджрЭха», буква «Ра» звучит мягко." },
  { sign: "ۛ ۛ", title: "Три точки Муанака (Аль-Бакара, 2:2)", desc: "Парный знак остановки (رَيْبَ ۛ فِيهِ ۛ): можно остановиться только на одном из двух мест, но нельзя останавливаться на обоих сразу." }
];

function playLetterSound(item) {
  if (letterAudio) {
    letterAudio.pause();
    letterAudio = null;
  }
  if (voiceGender === "male") {
    letterAudio = new Audio("./audio_male/" + item.audio);
  } else {
    const femaleFile = item.audio.replace("029-", "");
    letterAudio = new Audio("./audio/" + femaleFile);
  }
  letterAudio.play().catch(() => { });
}

(function initGuideModal() {
  const headerEl = document.querySelector("header");
  const titleEl = headerEl ? headerEl.querySelector("h1") : null;
  const installBtn = document.getElementById("installHelpBtn");

  if (headerEl && titleEl && installBtn) {
    const topBar = document.createElement("div");
    topBar.className = "header-top-bar";
    headerEl.insertBefore(topBar, titleEl);
    topBar.appendChild(titleEl);
    topBar.appendChild(installBtn);
  }

  const controls = document.querySelector(".controls");
  if (!controls) return;

  const guideBtn = document.createElement("button");
  guideBtn.id = "guideBtn";
  guideBtn.textContent = "📖 Справочник";
  guideBtn.title = "Сыфаты букв и Адабы чтения";
  controls.insertBefore(guideBtn, document.getElementById("themeToggle"));

  const modal = document.createElement("div");
  modal.className = "modal hidden";
  modal.id = "guideModal";
  modal.innerHTML = `
    <div class="modal-card" style="max-width:560px; max-height:85vh; overflow-y:auto;">
      <div class="modal-header">
        <strong>📖 Справочник таджвида</strong>
        <button class="close-btn" id="closeGuideBtn">✕</button>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
        <div style="display:flex; gap:6px;">
          <button class="active" id="tabSifat">Сыфаты букв (28)</button>
          <button id="tabAdab">Адабы чтения</button>
        </div>
        <button id="voiceToggleBtn" style="font-size:0.82rem; padding:6px 10px;">🎙 Мужской</button>
      </div>
      <div id="guideBody"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const guideBody = document.getElementById("guideBody");
  const tabSifat = document.getElementById("tabSifat");
  const tabAdab = document.getElementById("tabAdab");
  const voiceToggleBtn = document.getElementById("voiceToggleBtn");

  voiceToggleBtn.textContent = voiceGender === "male" ? "🎙 Мужской" : "🎙 Женский";
  voiceToggleBtn.onclick = () => {
    voiceGender = voiceGender === "male" ? "female" : "male";
    localStorage.setItem("tajweed_voice", voiceGender);
    voiceToggleBtn.textContent = voiceGender === "male" ? "🎙 Мужской" : "🎙 Женский";
  };

  function setActiveTab(activeBtn) {
    [tabSifat, tabAdab].forEach(b => b.classList.remove("active"));
    activeBtn.classList.add("active");
  }

  function renderSifat(selectedIdx = 0, autoPlay = false) {
    setActiveTab(tabSifat);
    voiceToggleBtn.style.display = "inline-flex";
    const item = SIFAT_LETTERS[selectedIdx];
    if (autoPlay) playLetterSound(item);

    let gridHtml = `<div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:6px; direction:rtl; margin-bottom:12px;">`;
    SIFAT_LETTERS.forEach((s, i) => {
      const isSel = i === selectedIdx;
      gridHtml += `<button data-idx="${i}" class="sifat-letter-btn ${isSel ? " active" : ""}" style="font-family:'Amiri',serif; font-size:1.35rem; padding:6px 0; text-align:center;">${s.l}</button>`;
    });
    gridHtml += `</div>`;
    const card = document.createElement("div");
    card.style.background = "var(--ayah-bg)";
    card.style.border = "1px solid var(--border)";
    card.style.borderRadius = "10px";
    card.style.padding = "12px";
    const topRow = document.createElement("div");
    topRow.style.display = "flex";
    topRow.style.justifyContent = "space-between";
    topRow.style.alignItems = "center";
    topRow.style.gap = "8px";
    topRow.style.marginBottom = "8px";
    const titleSpan = document.createElement("div");
    titleSpan.style.fontSize = "1.08rem";
    titleSpan.style.fontWeight = "700";
    titleSpan.style.color = "var(--primary)";
    titleSpan.textContent = "Буква «" + item.name + "» (" + item.l + ")";
    const replayBtn = document.createElement("button");
    replayBtn.id = "replayLetterBtn";
    replayBtn.textContent = "🔊 Звук";
    replayBtn.style.padding = "4px 10px";
    replayBtn.style.fontSize = "0.82rem";
    replayBtn.onclick = () => playLetterSound(item);
    topRow.appendChild(titleSpan);
    topRow.appendChild(replayBtn);
    const pPairs = document.createElement("p");
    pPairs.style.margin = "0 0 8px 0";
    pPairs.style.fontSize = "0.9rem";
    pPairs.textContent = "Парные сыфаты (5 основных): " + item.pairs.join(" • ");
    const pSingle = document.createElement("p");
    pSingle.style.margin = "0";
    pSingle.style.fontSize = "0.9rem";
    pSingle.textContent = "Одиночный сыфат: " + item.single;
    card.appendChild(topRow);
    card.appendChild(pPairs);
    card.appendChild(pSingle);
    guideBody.innerHTML = gridHtml;
    guideBody.appendChild(card);
    guideBody.querySelectorAll(".sifat-letter-btn").forEach(btn => {
      btn.onclick = () => renderSifat(Number(btn.dataset.idx), true);
    });
  }
  function renderAdabs() {
    setActiveTab(tabAdab);
    voiceToggleBtn.style.display = "none";
    guideBody.innerHTML = "";
    ADABS_LIST.forEach(a => {
      const box = document.createElement("div");
      box.style.marginBottom = "10px";
      box.style.paddingBottom = "8px";
      box.style.borderBottom = "1px dashed var(--border)";
      const t = document.createElement("div");
      t.style.fontWeight = "700";
      t.style.color = "var(--primary)";
      t.style.fontSize = "0.95rem";
      t.textContent = a.title;
      const d = document.createElement("div");
      d.style.fontSize = "0.88rem";
      d.style.marginTop = "2px";
      d.textContent = a.text;
      box.appendChild(t);
      box.appendChild(d);
      guideBody.appendChild(box);
    });
  }
  function renderRare() {
    [tabSifat, tabAdab].forEach(b => b.classList.remove("active"));
    voiceToggleBtn.style.display = "none";
    guideBody.innerHTML = "";
    RARE_SIGNS_LIST.forEach(r => {
      const box = document.createElement("div");
      box.style.marginBottom = "10px";
      box.style.paddingBottom = "8px";
      box.style.borderBottom = "1px dashed var(--border)";
      const t = document.createElement("div");
      t.style.fontWeight = "700";
      t.style.color = "var(--primary)";
      t.style.fontSize = "0.95rem";
      t.style.display = "flex";
      t.style.alignItems = "center";
      t.style.gap = "8px";
      const arBadge = document.createElement("span");
      arBadge.style.fontFamily = "'Amiri', 'Scheherazade New', serif";
      arBadge.style.fontSize = "1.22rem";
      arBadge.style.width = "108px";
      arBadge.style.textAlign = "center";
      arBadge.style.flexShrink = "0";
      arBadge.style.color = "var(--text)";
      arBadge.style.background = "var(--ayah-bg)";
      arBadge.style.padding = "2px 6px";
      arBadge.style.borderRadius = "8px";
      arBadge.style.border = "1px solid var(--border)";
      arBadge.textContent = r.sign;

      const titleText = document.createElement("span");
      titleText.textContent = r.title;
      t.appendChild(arBadge);
      t.appendChild(titleText);
      const d = document.createElement("div");
      d.style.fontSize = "0.88rem";
      d.style.marginTop = "4px";
      d.textContent = r.desc;
      box.appendChild(t);
      box.appendChild(d);
      guideBody.appendChild(box);
    });
  }
  tabSifat.onclick = () => renderSifat(0, false);
  tabAdab.onclick = renderAdabs;
  guideBtn.onclick = (e) => {
    e.stopPropagation();
    renderSifat(0, false);
    modal.classList.remove("hidden");
  };
  document.getElementById("closeGuideBtn").onclick = () => {
    if (letterAudio) letterAudio.pause();
    modal.classList.add("hidden");
  };
  modal.onclick = (e) => {
    if (e.target === modal) {
      if (letterAudio) letterAudio.pause();
      modal.classList.add("hidden");
    }
  };
  window.addRareCatBtn = function (targetRow) {
    const catBar = targetRow || document.querySelector("#legend > div");
    if (!catBar || document.getElementById("rareQuickBtn")) return;
    const rareQuickBtn = document.createElement("button");
    rareQuickBtn.id = "rareQuickBtn";
    rareQuickBtn.textContent = "Редкие знаки";
    rareQuickBtn.style.padding = "4px 10px";
    rareQuickBtn.onclick = () => {
      renderRare();
      modal.classList.remove("hidden");
    };
    catBar.appendChild(rareQuickBtn);
  };

  if (typeof renderLegend === "function") {
    renderLegend();
  }
})();