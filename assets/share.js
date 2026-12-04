// Moontasia: udostępnianie wyniku jako grafiki 1080×1920 (relacja na Instagramie / Facebooku).
// Kalkulator ustawia window.MT_SHARE = {title, value, sub, icon?, img?, url}, a przycisk [data-share] tworzy obraz.
"use strict";
(function () {
  const W = 1080, H = 1920;
  function loadImg(src) {
    return new Promise(res => { if (!src) return res(null); const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  }
  function wrap(ctx, text, x, y, maxW, lh) {
    const lines = [];
    for (const para of String(text).split("\n")) {
      let line = "";
      for (const w of para.split(" ")) { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
      if (line) lines.push(line);
    }
    lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
    return lines.length * lh;
  }
  async function render(d) {
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2b1d2d"); g.addColorStop(.6, "#1a141b"); g.addColorStop(1, "#120e13");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const r = x.createRadialGradient(W / 2, 760, 40, W / 2, 760, 700); r.addColorStop(0, "rgba(148,70,149,.55)"); r.addColorStop(1, "rgba(148,70,149,0)");
    x.fillStyle = r; x.fillRect(0, 0, W, H);
    let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 140; i++) { x.fillStyle = `rgba(255,240,255,${.3 + rnd() * .6})`; x.beginPath(); x.arc(rnd() * W, rnd() * H, rnd() * 2.2 + .4, 0, 7); x.fill(); }
    x.strokeStyle = "rgba(217,184,218,.35)"; x.lineWidth = 2; x.beginPath(); x.arc(W / 2, 760, 400, 0, 7); x.stroke();
    x.textAlign = "center"; x.fillStyle = "#d9b8da"; x.font = "500 40px Georgia, serif";
    x.fillText("✦  " + (d.title || "Mój wynik").toUpperCase() + "  ✦", W / 2, 250);
    const img = await loadImg(d.img);
    let y = 760;
    if (img) {
      const h = 640, w = h * img.width / img.height;
      x.save(); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 50; x.fillStyle = "#f4ecd9";
      x.fillRect(W / 2 - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28); x.restore();
      x.drawImage(img, W / 2 - w / 2, y - h / 2, w, h);
      y += h / 2 + 140;
    } else {
      x.font = "200px Georgia, serif"; x.fillStyle = "#fff";
      x.fillText(d.icon || "☾", W / 2, y + 70); y += 330;
    }
    x.fillStyle = "#fff"; x.font = "92px Georgia, serif";
    y += wrap(x, d.value || "", W / 2, y, 900, 100);
    x.fillStyle = "#d6c8d5"; x.font = "44px Georgia, serif";
    if (d.sub) y += 20 + wrap(x, d.sub, W / 2, y + 20, 880, 58);
    const btnY = H - 260; x.font = "46px Georgia, serif";
    const bw = Math.min(W - 80, x.measureText(d.url || "moontasia.pl").width + 120); x.fillStyle = "#944695"; x.beginPath(); x.roundRect ? x.roundRect(W / 2 - bw / 2, btnY - 70, bw, 110, 55) : x.rect(W / 2 - bw / 2, btnY - 70, bw, 110); x.fill();
    x.fillStyle = "#fff"; x.font = "46px Georgia, serif"; x.fillText(d.url || "moontasia.pl", W / 2, btnY);
    x.fillStyle = "#b6a6b5"; x.font = "34px Georgia, serif"; x.fillText("Sprawdź swój wynik za darmo", W / 2, btnY + 110);
    return new Promise(res => c.toBlob(res, "image/png"));
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-share]"); if (!b || !window.MT_SHARE) return;
    const d = window.MT_SHARE, old = b.textContent; b.disabled = true; b.textContent = "Przygotowuję grafikę…";
    try {
      const blob = await render(d), file = new File([blob], "moontasia-wynik.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Moontasia", text: `${d.title}: ${d.value} ✦ https://${d.url || "moontasia.pl"}` });
      } else {
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }
    } catch (err) { /* użytkownik anulował udostępnianie */ }
    b.disabled = false; b.textContent = old;
  });
})();
