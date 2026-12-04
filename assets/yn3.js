// Moontasia: tarot tak/nie z 3 kart. Korzysta z CARDS i YES_NO (data.js) oraz window.CARD_META (build).
"use strict";
(function () {
  const go = document.getElementById("y3-go");
  if (!go) return;
  const SCORE = { "Tak": 2, "Raczej tak": 1, "Niejasne": 0, "Raczej nie": -1, "Nie": -2 };
  const CLS = { "Tak": "v-yes", "Raczej tak": "v-leanyes", "Niejasne": "v-unclear", "Raczej nie": "v-leanno", "Nie": "v-no" };
  const POS = ["Przeszłość / tło sprawy", "Teraźniejszość / sedno", "Kierunek / wynik"];
  const META = window.CARD_META || [];
  const box = document.getElementById("y3-cards"), res = document.getElementById("y3-result");
  let drawn = [], revealed = 0;

  function verdict(sum) {
    if (sum >= 3) return "Tak";
    if (sum >= 1) return "Raczej tak";
    if (sum === 0) return "Niejasne";
    if (sum >= -2) return "Raczej nie";
    return "Nie";
  }
  function draw() {
    const rev = document.getElementById("y3-rev").checked;
    const idx = [];
    while (idx.length < 3) { const i = Math.floor(Math.random() * CARDS.length); if (!idx.includes(i)) idx.push(i); }
    drawn = idx.map(i => ({ i, reversed: rev && Math.random() < 0.5 }));
    revealed = 0;
    res.style.display = "none";
    box.innerHTML = drawn.map((d, n) => `<button type="button" class="y3-card" data-n="${n}" aria-label="Odkryj kartę ${n + 1}">
      <span class="y3-pos">${POS[n]}</span><span class="y3-face"><span class="y3-back"></span></span><span class="y3-name">Dotknij, aby odkryć</span></button>`).join("");
    const q = document.getElementById("y3-q").value.trim();
    document.getElementById("y3-echo").textContent = q ? `„${q}”` : "";
  }
  function reveal(n) {
    const d = drawn[n], c = CARDS[d.i], m = META[d.i] || {};
    const el = box.querySelector(`[data-n="${n}"]`);
    if (!el || el.classList.contains("open")) return;
    el.classList.add("open");
    el.querySelector(".y3-face").innerHTML = `<img src="${m.img}" alt="Karta tarota ${c.pl}" class="${d.reversed ? "rev" : ""}">`;
    const a = d.reversed ? YES_NO[c.en].reversed : YES_NO[c.en].upright;
    el.querySelector(".y3-name").innerHTML = `${c.pl}${d.reversed ? " (odwrócona)" : ""}<em class="${CLS[a]}">${a}</em>`;
    d.answer = a;
    if (++revealed === 3) show();
  }
  function show() {
    const sum = drawn.reduce((s, d) => s + SCORE[d.answer], 0);
    const v = verdict(sum);
    const badge = document.getElementById("y3-verdict");
    badge.className = "verdict-badge " + CLS[v];
    badge.textContent = v;
    const yes = drawn.filter(d => SCORE[d.answer] > 0).length, no = drawn.filter(d => SCORE[d.answer] < 0).length;
    document.getElementById("y3-text").innerHTML =
      `<p>Karty „na tak”: <b>${yes}</b>, karty „na nie”: <b>${no}</b>, niejasne: <b>${3 - yes - no}</b>. ` +
      (v === "Tak" ? "Karty zgodnie wspierają sprawę." : v === "Raczej tak" ? "Przeważa „tak”, ale zwróć uwagę na kartę, która się wyłamuje: podpowiada, o co zadbać." :
       v === "Niejasne" ? "Karty się równoważą. Sprawa nie jest przesądzona i zależy od Twoich kolejnych kroków." :
       v === "Raczej nie" ? "Przeważa „nie”. Warunki na razie nie sprzyjają, ale karta „na tak” pokazuje, co może to zmienić." :
       "Karty zgodnie odradzają. Może warto poczekać albo podejść do sprawy inaczej.") +
      ` Największą wagę ma trzecia karta, bo mówi o kierunku sprawy.</p>` +
      drawn.map((d, n) => { const c = CARDS[d.i], m = META[d.i] || {};
        return `<p><b>${POS[n]}: ${c.pl}</b> (${d.answer.toLowerCase()}). <a href="${m.url}">Znaczenie karty ${c.pl} →</a></p>`; }).join("");
    res.style.display = "block";
    setTimeout(() => res.scrollIntoView({ behavior: "smooth" }), 400);
  }
  go.addEventListener("click", draw);
  document.getElementById("y3-all").addEventListener("click", () => { if (!drawn.length) draw(); [0, 1, 2].forEach((n, k) => setTimeout(() => reveal(n), k * 250)); });
  box.addEventListener("click", e => { const b = e.target.closest(".y3-card"); if (b) reveal(+b.dataset.n); });
})();
