// ============================================================
//  Menu strony: działy (pigułka u góry / dolny pasek na telefonie)
//  i podstrony aktualnego działu (drugi pasek).
//  Kolejność i nazwy zmieniasz tutaj, potem: node tools/build.mjs
// ============================================================

const ICONS = {
  tarot: '<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M12 8.2l1.1 2.3 2.5.4-1.8 1.7.4 2.5L12 14l-2.2 1.1.4-2.5-1.8-1.7 2.5-.4z"/>',
  astro: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"/>',
  num: '<path d="M9 4L7 20M17 4l-2 16M4.5 9h15M3.5 15h15"/>',
  sennik: '<path d="M15.5 3.5a8.5 8.5 0 1 0 5 14.5A9 9 0 0 1 15.5 3.5z"/><path d="M7 5l.5 1.3L9 7l-1.5.5L7 9l-.5-1.5L5 7l1.5-.7z"/>',
  blog: '<path d="M3 5c3-1.5 6-1.5 9 0v15c-3-1.5-6-1.5-9 0zM21 5c-3-1.5-6-1.5-9 0v15c3-1.5 6-1.5 9 0z"/>',
};

export const NAV = [
  { id: "tarot", name: "Tarot", href: "/rozklad-3-karty/", items: [
    ["/rozklad-3-karty/", "Rozkład na 3 karty"],
    ["/tarot-milosny/", "Tarot miłosny"],
    ["/rozklad-5-kart/", "Krzyż z 5 kart"],
    ["/tarot-tak-nie/", "Tak / nie"],
    ["/tarot-tak-nie-3-karty/", "Tak / nie z 3 kart"],
    ["/karta-dnia/", "Karta dnia"],
    ["/znaczenie-kart/", "Znaczenie kart"],
    ["/zapisane-odczyty/", "Zapisane odczyty"],
  ] },
  { id: "astro", name: "Astrologia", href: "/horoskop/", items: [
    ["/horoskop/", "Horoskop dzienny"],
    ["/ascendent/", "Ascendent"],
    ["/znak-ksiezyca/", "Znak Księżyca"],
    ["/zgodnosc-znakow/", "Zgodność znaków"],
    ["/horoskop-chinski/", "Horoskop chiński"],
  ] },
  { id: "num", name: "Numerologia", href: "/matryca/", items: [
    ["/matryca/", "Matryca przeznaczenia"],
    ["/matryca-partnerska/", "Matryca partnerska"],
    ["/ogon-karmiczny/", "Ogon karmiczny"],
    ["/karta-urodzenia/", "Karta urodzenia"],
    ["/liczba-drogi-zycia/", "Liczba drogi życia"],
    ["/numerologia-imienia/", "Numerologia imienia"],
  ] },
  { id: "sennik", name: "Sennik", href: "/sennik/", items: [] },
  { id: "blog", name: "Blog", href: "/blog/", items: [] },
];

const icon = id => `<svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[id]}</svg>`;
const inPath = (path, href) => path === href || (href !== "/" && path.startsWith(href));

function locate(path) {
  for (const s of NAV) {
    const item = [...s.items].sort((a, b) => b[0].length - a[0].length).find(([h]) => inPath(path, h));
    if (item) return { section: s, item: item[0] };
    if (!s.items.length && inPath(path, s.href)) return { section: s, item: null };
  }
  return { section: null, item: null };
}

export function headerFor(path) {
  const { section, item } = locate(path);
  const tabs = NAV.map(s => `<a href="${s.href}"${section === s ? ' class="on" aria-current="true"' : ""}>${icon(s.id)}<span>${s.name}</span></a>`).join("");
  const sub = section && section.items.length
    ? `<nav class="subnav" aria-label="${section.name}: podstrony"><div class="subnav-in">${section.items.map(([h, n]) =>
        `<a href="${h}"${h === item ? ' class="on" aria-current="page"' : ""}>${n}</a>`).join("")}</div></nav>`
    : "";
  return `<header class="site-header">
  <div class="bar">
    <a class="logo" href="/" aria-label="Moontasia – strona główna"><img src="/logo/moontasia-purple.png" alt="Moontasia" width="150" height="42"></a>
    <nav class="pill-nav" aria-label="Menu główne">${tabs}</nav>
  </div>
</header>
${sub}
<nav class="tabbar" aria-label="Menu główne">${tabs}</nav>`;
}
