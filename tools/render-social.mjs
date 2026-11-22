// Renderuje grafiki social media z src/social/<plik>.html do PNG 1080×1080 + podgląd siatki IG.
// Użycie: node tools/render-social.mjs src/social/seria-3.html <folder-wyjściowy>
import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const [src, out] = process.argv.slice(2);
const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
await p.goto("file://" + path.resolve(src)); await p.waitForTimeout(900);
const ids = await p.$$eval("section.post", s => s.map(x => x.id));
for (const id of ids) await (await p.$("#" + id)).screenshot({ path: `${out}/moontasia-${id.replace("p", "")}.png` });
const g = await b.newPage({ viewport: { width: 1230, height: 800 } });
await g.goto("file://" + path.resolve(out) + "/");
await g.setContent(`<style>body{margin:0;background:#fff;display:grid;grid-template-columns:repeat(3,405px);gap:4px;padding:4px}div{width:405px;height:540px;overflow:hidden;position:relative}img{width:540px;position:absolute;left:-67.5px;top:0}</style>` +
  ids.map(id => `<div><img src="moontasia-${id.replace("p", "")}.png"></div>`).join(""));
await g.waitForTimeout(800);
await g.screenshot({ path: `${out}/_podglad-siatki-ig.png`, fullPage: true });
await b.close();
console.log(ids.length, "grafik");
