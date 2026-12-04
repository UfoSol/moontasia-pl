// Moontasia: tarotowy horoskop dzienny dla znaków zodiaku.
// Karta na dany dzień i znak jest stała (wyliczana z daty), więc każdy widzi tę samą kartę przez cały dzień.
"use strict";
(function () {
  const META = window.CARD_META || [];
  const SIGN_NAMES = ["Baran","Byk","Bliźnięta","Rak","Lew","Panna","Waga","Skorpion","Strzelec","Koziorożec","Wodnik","Ryby"];
  const SIGN_GEN = ["Barana","Byka","Bliźniąt","Raka","Lwa","Panny","Wagi","Skorpiona","Strzelca","Koziorożca","Wodnika","Ryb"];
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function cardFor(dateStr, sign) {
    let h = 2166136261;
    for (const ch of dateStr + "|" + sign + "|moontasia") { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    return { i: h % CARDS.length, reversed: ((h >>> 9) % 5) === 0 };
  }
  const plDate = d => d.toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long" });

  // strona jednego znaku
  const box = document.getElementById("hd-box");
  if (box) {
    const sign = +box.dataset.sign;
    const render = offset => {
      const d = new Date(); d.setDate(d.getDate() + offset);
      const { i, reversed } = cardFor(ymd(d), sign), c = CARDS[i], m = META[i] || {};
      const day = DAY_MEANINGS[c.en][reversed ? "reversed" : "upright"], love = LOVE[c.en][reversed ? "reversed" : "upright"];
      const yn = YES_NO[c.en][reversed ? "reversed" : "upright"];
      box.innerHTML = `
        <p class="hd-date">${offset ? "Jutro" : "Dziś"}, ${plDate(d)}</p>
        <div class="hd-main">
          <a class="hd-card" href="${m.url}"><img src="${m.img}" alt="Karta tarota ${c.pl}" class="${reversed ? "rev" : ""}" width="220" height="386"></a>
          <div class="hd-text">
            <h2>Karta ${offset ? "na jutro" : "dnia"} dla ${SIGN_GEN[sign]}: ${c.pl}${reversed ? " (odwrócona)" : ""}</h2>
            <p class="hd-msg">${day.message}</p>
            <div class="asc-sections">
              <div><h4>Warto ${offset ? "jutro" : "dziś"}</h4><p>${day.doToday}</p></div>
              <div><h4>Unikaj</h4><p>${day.avoidToday}</p></div>
              <div><h4>Miłość</h4><p>${love}</p></div>
              <div><h4>Tak czy nie?</h4><p>Na pytania zadane ${offset ? "jutro" : "dziś"} karta odpowiada: <b>${yn.toLowerCase()}</b>.</p></div>
            </div>
            <p><a href="${m.url}">Pełne znaczenie karty ${c.pl} →</a></p>
          </div>
        </div>`;
      window.MT_SHARE = { title: `Karta ${offset ? "na jutro" : "dnia"}: ${SIGN_NAMES[sign]}`, value: c.pl + (reversed ? " (odwrócona)" : ""), sub: day.doToday, img: m.img, url: "moontasia.pl/horoskop" };
      document.querySelectorAll("[data-hd-day]").forEach(b => b.classList.toggle("active", +b.dataset.hdDay === offset));
    };
    document.querySelectorAll("[data-hd-day]").forEach(b => b.addEventListener("click", () => render(+b.dataset.hdDay)));
    render(0);
  }

  // strona zbiorcza: karta dnia dla każdego znaku
  document.querySelectorAll("[data-hd-sign]").forEach(el => {
    const { i, reversed } = cardFor(ymd(new Date()), +el.dataset.hdSign);
    el.textContent = "Dziś: " + CARDS[i].pl + (reversed ? " (odwr.)" : "");
  });
  const hubDate = document.getElementById("hd-today");
  if (hubDate) hubDate.textContent = plDate(new Date());
})();
