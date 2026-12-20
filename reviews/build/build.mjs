// Static site build. Zero dependencies: node build/build.mjs [--strict] [--preview] [--out dist]
//   --strict   exit 1 if any guide fails validation (default: skip the bad guide and keep going)
//   --preview  add the preview-only search meta used by the Claude artifact preview
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig, loadGuides, readJSON, exists, brandify, writeFile, esc, rel, fmtDate } from './lib.mjs';
import { validateAll } from './validate.mjs';
import { guidePage, homePage, categoryPage, dealsPage, benchPage, searchPage, staticPage, notFoundPage } from './render.mjs';
import { logoMark } from './render.mjs';

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const preview = args.includes('--preview');
const outArg = args.indexOf('--out');
const OUT = path.resolve(ROOT, outArg >= 0 ? args[outArg + 1] : 'dist');

const cfg = loadConfig();
const brand = cfg.brand.name;
const t0 = Date.now();

// 1. Load and validate content.
const raw = loadGuides();
const report = validateAll(raw);
const bad = new Set(report.filter((r) => r.errors.length).map((r) => r.file));
for (const r of report) {
  if (r.errors.length) console.error(`✗ ${r.file}\n  ${r.errors.join('\n  ')}`);
  else if (r.warnings.length) console.warn(`! ${r.file}: ${r.warnings.length} aviso(s)`);
}
if (strict && bad.size) { console.error(`\n${bad.size} guia(s) inválido(s). Build interrompido (--strict).`); process.exit(1); }

const guides = brandify(raw.filter((g) => !bad.has(g._file)), brand);
const cats = readJSON('content/categories.json');
const opt = (p, d) => (exists(p) ? brandify(readJSON(p), brand) : d);
const ctx = { cfg, cats, guides, preview, hasOg: fs.existsSync(path.join(ROOT, 'assets/og.png')), bench: opt('content/bench.json', {}), deals: opt('content/deals.json', { items: [] }), queue: opt('content/queue.json', []) };

// 2. Fresh output folder.
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const pages = [];
const put = (rp, html, meta) => { writeFile(OUT, rp, html); if (meta) pages.push({ rp, ...meta }); };

// 3. Pages.
put('index.html', homePage(ctx), { loc: '', priority: '1.0', lastmod: guides.map((g) => g.updated).sort().pop() });
for (const g of guides) put(`${g.slug}/index.html`, guidePage(g, ctx), { loc: `${g.slug}/`, priority: '0.9', lastmod: g.updated });
for (const c of cats) put(`categoria/${c.slug}/index.html`, categoryPage(c, ctx), { loc: `categoria/${c.slug}/`, priority: '0.7' });
put('ofertas/index.html', dealsPage(ctx), { loc: 'ofertas/', priority: '0.6', lastmod: ctx.deals.updated });
put('bancada/index.html', benchPage(ctx), { loc: 'bancada/', priority: '0.6' });
put('busca/index.html', searchPage(ctx));
put('404.html', notFoundPage(ctx));

// Static pages: content/pages/<slug>.html, first line is an HTML comment holding JSON meta.
const pdir = path.join(ROOT, 'content/pages');
if (fs.existsSync(pdir)) {
  for (const f of fs.readdirSync(pdir).filter((x) => x.endsWith('.html')).sort()) {
    const src = fs.readFileSync(path.join(pdir, f), 'utf8');
    const m = src.match(/^<!--\s*(\{[\s\S]*?\})\s*-->/);
    const meta = m ? JSON.parse(m[1]) : {};
    const slug = f.replace(/\.html$/, '');
    const html = brandify(src.slice(m ? m[0].length : 0), brand)
      .replaceAll('{{fundadora}}', cfg.brand.founder).replaceAll('{{cidade}}', cfg.brand.city).replaceAll('{{email}}', cfg.brand.email)
      .replaceAll('{{raiz}}', rel(`${slug}/`, ''));
    put(`${slug}/index.html`, staticPage({ slug, ...brandify(meta, brand), html }, ctx), { loc: `${slug}/`, priority: '0.3' });
  }
}

// 4. Assets.
const ASSETS = path.join(ROOT, 'assets');
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const f of fs.readdirSync(ASSETS)) fs.copyFileSync(path.join(ASSETS, f), path.join(OUT, 'assets', f));
// Melissa's test photos (already resized and stripped of EXIF by the pipeline).
const FOTOS = path.join(ROOT, 'content/fotos');
if (fs.existsSync(FOTOS)) fs.cpSync(FOTOS, path.join(OUT, 'fotos'), { recursive: true });
writeFile(OUT, 'assets/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><style>.bg{fill:#F1F3EC}.m1{fill:#131816}.m3{fill:#C2381A}@media(prefers-color-scheme:dark){.bg{fill:#131816}.m1{fill:#E9EEE7}.m3{fill:#FF7B54}}</style><rect class="bg" width="64" height="64"/><g transform="translate(5 12)">${logoMark().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>`);

// 5. Search index, feed, sitemap, robots.
const index = guides.map((g) => ({
  s: g.slug, t: g.title, d: g.dek, c: g.category, u: g.updated, st: g.status,
  k: [g.title, g.dek, ...(g.keywords || []), ...g.picks.map((p) => `${p.name} ${p.brand} ${p.model || ''}`)].join(' '),
  p: g.picks.filter((p) => p.role === 'top' || p.role === 'budget').map((p) => [p.role, p.name]),
}));
writeFile(OUT, 'search.json', JSON.stringify(index));

const abs = (p) => `${cfg.siteUrl}/${p}`;
const byUpdate = [...guides].sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
writeFile(OUT, 'feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${esc(brand)}</title><link>${esc(abs(''))}</link><description>${esc(cfg.brand.tagline)}</description><language>pt-br</language>
<atom:link href="${esc(abs('feed.xml'))}" rel="self" type="application/rss+xml"/>
${byUpdate.map((g) => `<item><title>${esc(g.title)}</title><link>${esc(abs(`${g.slug}/`))}</link><guid>${esc(abs(`${g.slug}/`))}</guid><pubDate>${new Date(`${g.updated}T12:00:00Z`).toUTCString()}</pubDate><description>${esc(g.dek)}</description></item>`).join('\n')}
</channel></rss>`);

writeFile(OUT, 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `<url><loc>${esc(abs(p.loc))}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}<priority>${p.priority}</priority></url>`).join('\n')}
</urlset>`);
writeFile(OUT, 'robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);
writeFile(OUT, '.nojekyll', '');
if (cfg.customDomain) writeFile(OUT, 'CNAME', `${cfg.customDomain}\n`);

console.log(`✓ ${guides.length} guias, ${pages.length} páginas no sitemap, em ${Date.now() - t0} ms → ${path.relative(process.cwd(), OUT) || OUT}${bad.size ? ` (${bad.size} guia(s) pulado(s) por erro)` : ''}`);
void fmtDate;
