// Draws assets/og.png (1200x630 share image) from the brand name and tagline in site.config.json.
// Run by hand after a rename: `node build/og.mjs`. Needs Playwright with Chromium; the site build does not.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const { logoMark } = await import('./render.mjs');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const html = `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Besley:wght@800&family=Sofia+Sans+Condensed:wght@600;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#FBFCF8;color:#131816;position:relative;overflow:hidden;
 background-image:repeating-linear-gradient(#FBFCF8 0 45px,#DCE7D8 45px 90px)}
.holes{position:absolute;top:0;bottom:0;width:54px;border:0 solid #A9B6A8;
 background:radial-gradient(circle,#F1F3EC 0 9px,transparent 10px) center 0/54px 45px repeat-y #FBFCF8}
.holes.l{left:0;border-right-width:1px}.holes.r{right:0;border-left-width:1px}
main{position:absolute;inset:0 54px;padding:68px 64px;display:flex;flex-direction:column;justify-content:space-between}
.mark{width:150px;height:111px}.m1{fill:#131816}.m3{fill:#C2381A}
h1{font:800 104px/1 "Besley",serif;letter-spacing:-.02em;margin-top:34px}
p{font:600 40px/1.2 "Sofia Sans Condensed",sans-serif;max-width:900px}
.rule{height:6px;background:#131816;margin-bottom:26px}
.tag{font:800 26px/1 "Sofia Sans Condensed",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#C2381A;
 border:3px solid #C2381A;padding:10px 16px 8px;display:inline-block;transform:rotate(-3deg);position:absolute;right:64px;top:84px}
</style>
<div class="holes l"></div><div class="holes r"></div>
<main><div>${logoMark()}<h1>${esc(cfg.brand.name)}</h1></div>
<span class="tag">Fontes e data em cada guia</span>
<div><div class="rule"></div><p>${esc(cfg.brand.tagline)}</p></div></main>`;
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
await pg.setContent(html, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
await pg.screenshot({ path: path.join(root, 'assets/og.png') });
await b.close();
console.log('assets/og.png');
