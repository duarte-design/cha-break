// Small helpers shared by the build, the validator and the agent pipeline. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const readJSON = (p) => JSON.parse(fs.readFileSync(path.resolve(ROOT, p), 'utf8'));
export const exists = (p) => fs.existsSync(path.resolve(ROOT, p));

export function loadConfig() {
  const cfg = readJSON('site.config.json');
  // SITE_URL (set by the deploy workflow) wins over the file; a placeholder address counts as "not set",
  // so previews never publish canonical links to a domain that is not ours.
  cfg.siteUrl = String(process.env.SITE_URL || cfg.siteUrl || '').replace(/\/+$/, '');
  if (/\/\/(www\.)?example\.com$/.test(cfg.siteUrl)) cfg.siteUrl = '';
  return cfg;
}

export function loadGuides() {
  const dir = path.resolve(ROOT, 'content/guides');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .sort()
    .map((f) => ({ ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), _file: `content/guides/${f}` }));
}

export function loadTests() {
  const dir = path.resolve(ROOT, 'content/tests');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
}

// HTML escaping: every value that came from content files goes through esc().
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

// Light inline formatting for content strings: **bold**, _italic_ and [texto](https://url).
export function inline(s) {
  let out = esc(s);
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(])_([^_]+)_(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (m, t, u) => `<a href="${u}" rel="noopener" target="_blank">${t}</a>`);
  return out;
}

export const slugify = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Relative URL from one output page to another, so the site works on any host or sub-path.
// Paths are like "melhor-air-fryer/" (a folder with index.html) or "assets/site.css".
export function rel(from, to) {
  const depth = from.split('/').length - 1; // "a/b/" -> 2, "" -> 0, "404.html" -> 0
  const up = depth > 0 ? '../'.repeat(depth) : './';
  return (up + to).replace(/^\.\/(?=.)/, './');
}

const tz = { timeZone: 'UTC' };
const asDate = (d) => new Date(/T/.test(d) ? d : `${d}T12:00:00Z`);
export const fmtDate = (d, cfg) => d ? new Intl.DateTimeFormat(cfg?.locale || 'pt-BR', { day: 'numeric', month: 'long', year: 'numeric', ...tz }).format(asDate(d)) : '';
export const fmtShortDate = (d, cfg) => d ? new Intl.DateTimeFormat(cfg?.locale || 'pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', ...tz }).format(asDate(d)) : '';
export const fmtMoney = (n, cfg) => n == null ? '' : new Intl.NumberFormat(cfg?.locale || 'pt-BR', { style: 'currency', currency: cfg?.currency || 'BRL', maximumFractionDigits: 0 }).format(n);
export const fmtInt = (n, cfg) => n == null ? '' : new Intl.NumberFormat(cfg?.locale || 'pt-BR').format(Math.round(n));
export const fmtDec = (n, d = 1, cfg) => n == null ? '' : new Intl.NumberFormat(cfg?.locale || 'pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
export const todayISO = () => {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
export const daysBetween = (a, b) => Math.round((asDate(b) - asDate(a)) / 86400000);

// Swap the brand placeholder into any string or nested structure.
export function brandify(value, brand) {
  if (typeof value === 'string') return value.replaceAll('{{marca}}', brand);
  if (Array.isArray(value)) return value.map((v) => brandify(v, brand));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = brandify(v, brand);
    return out;
  }
  return value;
}

export const ROLE = {
  top: { label: 'Indicação principal', short: 'Principal', order: 0 },
  budget: { label: 'Indicação econômica', short: 'Econômica', order: 1 },
  upgrade: { label: 'Um degrau acima', short: 'Degrau acima', order: 2 },
  'also-great': { label: 'Boa alternativa', short: 'Alternativa', order: 3 },
};

// Customer consensus: count-weighted mean of store ratings, plus a Bayesian-adjusted value
// used only for ordering and confidence (prior: 4.0 stars worth 300 reviews).
export function consensus(pick, cfg) {
  const hide = new Set((cfg?.display?.hideRatingsFrom || []).map((s) => s.toLowerCase()));
  const all = (pick.consensus?.sources || []).filter((s) => typeof s.rating === 'number' && s.rating > 0);
  const shown = all.filter((s) => !hide.has(String(s.name).toLowerCase()));
  const count = shown.reduce((a, s) => a + (s.count || 0), 0);
  if (!shown.length) return null;
  const mean = count > 0 ? shown.reduce((a, s) => a + s.rating * (s.count || 0), 0) / count
    : shown.reduce((a, s) => a + s.rating, 0) / shown.length;
  const m = 300, C = 4.0;
  const bayes = count > 0 ? (count / (count + m)) * mean + (m / (count + m)) * C : null;
  const confidence = count >= 5000 ? 'alta' : count >= 500 ? 'média' : 'baixa';
  return { mean, count, bayes, confidence, sources: shown, storesCount: shown.length };
}

// Affiliate links: config decides tags; content only stores the plain product URL.
// Each store's official hostnames: a buy link must point to the store it names.
export const STORE_HOSTS = {
  amazon: ['amazon.com.br', 'amzn.to'], mercadolivre: ['mercadolivre.com.br', 'mercadolivre.com', 'mercadolibre.com'],
  magalu: ['magazineluiza.com.br', 'magazinevoce.com.br', 'magalu.com'], shopee: ['shopee.com.br'], kabum: ['kabum.com.br'],
  casasbahia: ['casasbahia.com.br'], fastshop: ['fastshop.com.br'], americanas: ['americanas.com.br'], carrefour: ['carrefour.com.br'],
  pontofrio: ['pontofrio.com.br'], leroymerlin: ['leroymerlin.com.br'], drogasil: ['drogasil.com.br'], drogariasaopaulo: ['drogariasaopaulo.com.br'],
  drogariaspacheco: ['drogariaspacheco.com.br'], belezanaweb: ['belezanaweb.com.br'], centauro: ['centauro.com.br'], netshoes: ['netshoes.com.br'],
};
export function storeHostOk(store, u) {
  let h; try { const x = new URL(u); if (x.protocol !== 'https:') return false; h = x.hostname.toLowerCase(); } catch { return false; }
  const hosts = STORE_HOSTS[store];
  if (!hosts) return store === 'loja'; // generic "loja" offers: any https store page, flagged as a warning by the validator
  return hosts.some((d) => h === d || h.endsWith(`.${d}`));
}
export const safeHref = (u) => { try { return /^https?:$/.test(new URL(u).protocol) ? u : '#'; } catch { return '#'; } };

// Links made by hand in a store's own link generator (Mercado Livre, Shopee): product URL -> generated link.
// Owned by people, never written by the agents. Used exactly as generated.
let LINKS;
export function generatedLinks() {
  if (!LINKS) { try { LINKS = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/affiliate-links.json'), 'utf8')).links || {}; } catch { LINKS = {}; } }
  return LINKS;
}
export const NEEDS_GENERATOR = new Set(['mercadolivre', 'shopee']);

export function affiliateUrl(offer, cfg) {
  const made = generatedLinks()[offer.url];
  if (made && /^https:\/\//.test(made)) return made; // pasted by a person from the store's generator
  if (NEEDS_GENERATOR.has(offer.store)) return offer.url; // never edit these links; plain link until a generated one exists
  let url;
  try { url = new URL(offer.url); } catch { return '#'; }
  if (!/^https?:$/.test(url.protocol)) return '#';
  const a = cfg.affiliates?.[offer.store] || {};
  if (offer.store === 'magalu' && a.magazineVoce && /magazineluiza\.com\.br$/.test(url.hostname)) {
    url = new URL(`https://www.magazinevoce.com.br/magazine${a.magazineVoce}${url.pathname}`);
  }
  for (const [k, v] of Object.entries(a.params || {})) if (v) url.searchParams.set(k, v);
  return url.toString();
}
// Buy links for a pick: the verified offers first, then a store search for each big store that has no
// verified product page yet (display.searchFallback). A search link is honest (the label says "Buscar")
// and keeps a pick from being a dead end. Amazon search links carry the affiliate tag like any other.
const SEARCH_URL = {
  amazon: (q) => `https://www.amazon.com.br/s?k=${encodeURIComponent(q)}`,
  mercadolivre: (q) => `https://lista.mercadolivre.com.br/${encodeURIComponent(q.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, ''))}`,
};
export function offersWithSearch(pick, cfg) {
  const offers = [...(pick.offers || [])];
  const q = String(pick.name || '').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  if (!q) return offers;
  for (const store of cfg.display?.searchFallback || []) {
    if (!SEARCH_URL[store] || offers.some((o) => o.store === store)) continue;
    offers.push({ store, url: SEARCH_URL[store](q), search: true });
  }
  return offers;
}
export const storeLabel = (store, cfg) => cfg.affiliates?.[store]?.label || String(store).replace(/^./, (c) => c.toUpperCase());

export function writeFile(outDir, rp, content) {
  const full = path.join(outDir, rp);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}
