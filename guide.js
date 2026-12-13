const LETTER_AUDIO_BASE = "./audio/";
const SIFAT_LETTERS = [
  { l: "ا / ء", name: "Алиф / Хамза", pairs: ["Джахр (звонкость)", "Шидда (смычка)", "Истифаль (мягкость)", "Инфитах (раскрытие)", "Исмат (тяжесть)"], single: "Нет одиночных сыфатов" },
  { l: "ب", name: "Ба", pairs: ["Джахр", "Шидда", "Истифаль", "Инфитах", "Изляк (лёгкость)"], single: "Калькаля (отзвук)" },
  { l: "ت", name: "Та", pairs: ["Хамс (придыхание)", "Шидда", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ث", name: "Са", pairs: ["Хамс", "Рахава (проточность)", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ج", name: "Джим", pairs: ["Джахр", "Шидда", "Истифаль", "Инфитах", "Исмат"], single: "Калькаля (отзвук)" },
  { l: "ح", name: "Ха (мягкая)", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "خ", name: "Ха (твёрдая)", pairs: ["Хамс", "Рахава", "Исти'ля (подъём/твёрдость)", "Инфитах", "Исмат"], single: "Нет" },
  { l: "د", name: "Даль", pairs: ["Джахр", "Шидда", "Истифаль", "Инфитах", "Исмат"], single: "Калькаля (отзвук)" },
  { l: "ذ", name: "Заль", pairs: ["Джахр", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ر", name: "Ра", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль (кроме твёрдых случаев)", "Инфитах", "Изляк"], single: "Инхираф (отклонение), Такрир (лёгкая вибрация)" },
  { l: "ز", name: "Зай", pairs: ["Джахр", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Сафир (свист)" },
  { l: "س", name: "Син", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Сафир (свист)" },
  { l: "ش", name: "Шин", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Тафашши (рассеивание воздуха)" },
  { l: "ص", name: "Сад", pairs: ["Хамс", "Рахава", "Исти'ля (твёрдость)", "Итбак (смыкание)", "Исмат"], single: "Сафир (свист)" },
  { l: "ض", name: "Дад", pairs: ["Джахр", "Рахава", "Исти'ля (твёрдость)", "Итбак (смыкание)", "Исмат"], single: "Иститаля (удлинение звука по краю языка)" },
  { l: "ط", name: "Та (твёрдая)", pairs: ["Джахр", "Шидда", "Исти'ля (твёрдость)", "Итбак (смыкание)", "Исмат"], single: "Калькаля (отзвук)" },
  { l: "ظ", name: "За (твёрдая)", pairs: ["Джахр", "Рахава", "Исти'ля (твёрдость)", "Итбак (смыкание)", "Исмат"], single: "Нет" },
  { l: "ع", name: "Айн", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "غ", name: "Гайн", pairs: ["Джахр", "Рахава", "Исти'ля (твёрдость)", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ف", name: "Фа", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Изляк"], single: "Нет" },
  { l: "ق", name: "Каф", pairs: ["Джахр", "Шидда", "Исти'ля (твёрдость)", "Инфитах", "Исмат"], single: "Калькаля (отзвук)" },
  { l: "ك", name: "Кяф", pairs: ["Хамс", "Шидда", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "ل", name: "Лям", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль (кроме слова Аллах)", "Инфитах", "Изляк"], single: "Инхираф (отклонение кончика языка)" },
  { l: "م", name: "Мим", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль", "Инфитах", "Изляк"], single: "Гунна (носовой призвук)" },
  { l: "ن", name: "Нун", pairs: ["Джахр", "Тавассут (среднее)", "Истифаль", "Инфитах", "Изляк"], single: "Гунна (носовой призвук)" },
  { l: "هـ", name: "Ха (глубокая)", pairs: ["Хамс", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Нет" },
  { l: "و", name: "Уау", pairs: ["Джахр", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Лин (мягкость при сукуне после фатхи)" },
  { l: "ي", name: "Йа", pairs: ["Джахр", "Рахава", "Истифаль", "Инфитах", "Исмат"], single: "Лин (мягкость при сукуне после фатхи)" }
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
  { sign: "نۨ", title: "Малый Нун (نۨ)", desc: "Встречается в суре Аль-Анбия (21:88) в слове «نُۨجِى» (нунджи). Означает, что вторая буква Нун произносится полностью (скрыто с ихфа перед Джим)." },
  { sign: "سۜ", title: "Малый Син (سۜ)", desc: "Ставится над или под буквой «Сад» (ص). Если «س» сверху (Аль-Бакара 2:245 — يَبْصُۜطُ; Аль-А'раф 7:69 — بَصْۜطَةً), читается ТОЛЬКО «Син». Если снизу (Ат-Тур 52:37 — ٱلْمُصَۜيْطِرُونَ), разрешено читать и «Сад», и «Син»." },
  { sign: "ءَا۬عْجَمِىٌّ", title: "Точка Тасхиль (Фуссылят, 41:44)", desc: "Чёрная точка над вторым алифом означает «Тасхиль» (облегчение): вторая хамза произносится мягко, средне между хамзой и алифом, без резкого толчка." },
  { sign: "تَأْمَ۫نَّا", title: "Ромб Ишмам (Юсуф, 12:11)", desc: "Знак над буквой Нун означает «Ишмам»: во время удвоенной гунны губы вытягиваются трубочкой (как для даммы), но звук «У» при этом не произносится — это видно только визуально." },
  { sign: "مَجْرٜىٰهَا", title: "Точка / ромб Ималя (Худ, 11:41)", desc: "Единственное место в риваяте Хафс: фатха наклоняется к кясре, а алиф — к йя. Читается как «МаджрЭха», буква «Ра» звучит мягко." },
  { sign: "ۛ ... ۛ", title: "Три точки Муанака (Аль-Бакара, 2:2)", desc: "Парный знак остановки: можно остановиться только на одном из двух мест, но нельзя останавливаться на обоих сразу." }
];

(function initGuideModal() {
  const controls = document.querySelector(".controls");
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

  if (!controls) return;

  const guideBtn = document.createElement("button");
  guideBtn.id = "guideBtn";
  guideBtn.textContent = "📖 Справочник";
  guideBtn.title = "Сыфаты букв, Адабы и редкие знаки";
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
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
        <button class="active" id="tabSifat">Сыфаты букв (28)</button>
        <button id="tabAdab">Адабы чтения</button>
        <button id="tabRare">Редкие знаки</button>
      </div>
      <div id="guideBody"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const guideBody = document.getElementById("guideBody");
  const tabSifat = document.getElementById("tabSifat");
  const tabAdab = document.getElementById("tabAdab");
  const tabRare = document.getElementById("tabRare");

  function setActiveTab(activeBtn) {
    [tabSifat, tabAdab, tabRare].forEach(b => b.classList.remove("active"));
    activeBtn.classList.add("active");
  }

  function renderSifat(selectedIdx = 0) {
    setActiveTab(tabSifat);
    const item = SIFAT_LETTERS[selectedIdx];
    let gridHtml = `<div style="display:grid; grid-template-columns:repeat(7, 1fr); gap:6px; direction:rtl; margin-bottom:12px;">`;
    SIFAT_LETTERS.forEach((s, i) => {
      const isSel = i === selectedIdx;
      gridHtml += `<button data-idx="${i}" class="sifat-letter-btn ${isSel ? "active" : ""}" style="font-family:'Amiri',serif; font-size:1.35rem; padding:6px 0; text-align:center;">${s.l}</button>`;
    });
    gridHtml += `</div>`;

    const cardHtml = `
      <div style="background:var(--ayah-bg); border:1px solid var(--border); border-radius:10px; padding:12px;">
        <div style="font-size:1.1rem; font-weight:700; color:var(--primary); margin-bottom:6px;">
          Буква «${item.name}» (<span style="font-family:'Amiri',serif; font-size:1.4rem;">${item.l}</span>)
        </div>
        <p style="margin:0 0 8px 0; font-size:0.9rem;"><strong>Парные сыфаты (5 основных):</strong> ${item.pairs.join(" • ")}</p>
        <p style="margin:0; font-size:0.9rem;"><strong>Одиночный сыфат:</strong> ${item.single}</p>
      </div>
    `;
    guideBody.innerHTML = gridHtml + cardHtml;
    guideBody.querySelectorAll(".sifat-letter-btn").forEach(btn => {
      btn.onclick = () => renderSifat(Number(btn.dataset.idx));
    });
  }

  function renderAdabs() {
    setActiveTab(tabAdab);
    guideBody.innerHTML = ADABS_LIST.map(a => `
      <div style="margin-bottom:10px; padding-bottom:8px; border-bottom:1px dashed var(--border);">
        <div style="font-weight:700; color:var(--primary); font-size:0.95rem;">${a.title}</div>
        <div style="font-size:0.88rem; margin-top:2px;">${a.text}</div>
      </div>
    `).join("");
  }

  function renderRare() {
    setActiveTab(tabRare);
    guideBody.innerHTML = RARE_SIGNS_LIST.map(r => `
      <div style="margin-bottom:10px; padding-bottom:8px; border-bottom:1px dashed var(--border);">
        <div style="font-weight:700; color:var(--primary); font-size:0.95rem;">
          <span style="font-family:'Amiri',serif; font-size:1.35rem; margin-right:6px;">${r.sign}</span> ${r.title}
        </div>
        <div style="font-size:0.88rem; margin-top:2px;">${r.desc}</div>
      </div>
    `).join("");
  }

  tabSifat.onclick = () => renderSifat(0);
  tabAdab.onclick = renderAdabs;
  tabRare.onclick = renderRare;
  guideBtn.onclick = () => {
    renderSifat(0);
    modal.classList.remove("hidden");
  };
  document.getElementById("closeGuideBtn").onclick = () => modal.classList.add("hidden");
  modal.onclick = (e) => { if (e.target === modal) modal.classList.add("hidden"); };
})();
