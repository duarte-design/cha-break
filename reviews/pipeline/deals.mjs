// Agent: check prices of recommended products, log them, and publish only real deals.
// Optional: posts to a Telegram channel when TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are set.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadConfig, loadGuides, todayISO, daysBetween, brandify, affiliateUrl, storeLabel, fmtMoney, ROLE, storeHostOk } from '../build/lib.mjs';
import { run, prompt, webTools, extractJSON, logUsage, summary } from './lib/agent.mjs';
import { writeJSON, readOpt } from './lib/content.mjs';

const cfg = loadConfig();
const today = todayISO();
const guides = brandify(loadGuides(), cfg.brand.name);
const PRICES = path.join(ROOT, 'content/prices.jsonl');
const history = fs.existsSync(PRICES) ? fs.readFileSync(PRICES, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

const items = [];
for (const g of guides) for (const p of g.picks) {
  if (!['top', 'budget', 'upgrade'].includes(p.role)) continue;
  const past = history.filter((h) => h.guide === g.slug && h.pick === p.id && daysBetween(h.seen, today) <= 90).map((h) => h.price);
  items.push({ guide: g.slug, pick: p.id, name: p.name, model: p.model || null, role: ROLE[p.role].label,
    normal: p.price ? `${p.price.min} a ${p.price.max}` : 'desconhecida', historyMedian: past.length >= 5 ? median(past) : null, historyCount: past.length,
    stores: (p.offers || []).filter((o) => o.store !== 'amazon').map((o) => ({ store: o.store, url: o.url })) });
}
if (!items.length) { summary('Sem produtos para checar.'); process.exit(0); }
summary(`### Ofertas: checando ${items.length} produtos`);

const res = await run({ messages: [{ role: 'user', content: prompt('ofertas', { hoje: today, produtos: JSON.stringify(items, null, 1) }) }],
  tools: webTools({ searches: Math.min(40, items.length * 2), fetches: 20 }), effort: 'medium', label: 'ofertas' });
let out;
try { out = extractJSON(res.text); } catch (e) { summary(`Resposta sem JSON válido: ${e.message}`); logUsage('ofertas'); process.exit(1); }

const okUrl = (u) => { try { return /^https?:$/.test(new URL(u).protocol); } catch { return false; } };
const known = (o) => items.some((i) => i.guide === o.guide && i.pick === o.pick);
const obs = (out.observations || []).filter((o) => known(o) && o.store !== 'amazon' && typeof o.price === 'number' && o.price > 0 && okUrl(o.url) && storeHostOk(o.store, o.url));
if (obs.length) fs.appendFileSync(PRICES, obs.map((o) => JSON.stringify({ guide: o.guide, pick: o.pick, store: o.store, price: o.price, url: o.url, seen: today })).join('\n') + '\n');

// We re-check the deal rule ourselves instead of trusting the model.
const fresh = (out.deals || []).filter((d) => {
  const it = items.find((i) => i.guide === d.guide && i.pick === d.pick);
  if (!it || d.store === 'amazon' || typeof d.price !== 'number' || !okUrl(d.url) || !storeHostOk(d.store, d.url)) return false;
  const g = guides.find((x) => x.slug === d.guide);
  const p = g.picks.find((x) => x.id === d.pick);
  const ref = it.historyMedian ?? p.price?.min;
  d.ref = ref;
  // Below half the reference is almost always an installment, an accessory or a listing error.
  return ref ? d.price >= ref * 0.5 && d.price <= (it.historyMedian ? ref * 0.88 : ref * 0.97) : false;
}).map((d) => ({ guide: d.guide, pick: d.pick, store: d.store, url: d.url, price: d.price, was: Math.round(d.ref), note: String(d.note || '').slice(0, 140), found: today }));

const prev = readOpt('content/deals.json', { items: [] }).items.filter((d) => daysBetween(d.found, today) <= 3 && !fresh.some((f) => f.guide === d.guide && f.pick === d.pick));
const all = [...fresh, ...prev];
writeJSON('content/deals.json', { updated: today, items: all });

// Ready-to-post text (WhatsApp channel is manual: no posting API exists).
if (fresh.length) {
  const posts = fresh.map((d) => {
    const g = guides.find((x) => x.slug === d.guide); const p = g.picks.find((x) => x.id === d.pick);
    return [`#publi Link de afiliado: posso ganhar comissão, sem custo extra para você.`, '',
      `*${p.name}* por ${fmtMoney(d.price, cfg)} na ${storeLabel(d.store, cfg)}${d.was ? ` (antes ${fmtMoney(d.was, cfg)})` : ''}.`,
      `É "${ROLE[p.role].label.toLowerCase()}" no nosso guia: ${g.title.toLowerCase()}.`,
      `Oferta: ${affiliateUrl({ store: d.store, url: d.url }, cfg)}`,
      `Guia completo: ${cfg.siteUrl}/${g.slug}/`,
      `Preço visto em ${today.split('-').reverse().join('/')}. Pode mudar a qualquer momento.`].join('\n');
  });
  const dir = path.join(ROOT, 'content/posts');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${today}.md`), `# Posts de ofertas, ${today}\n\nCopie e cole no canal do WhatsApp.\n\n---\n\n${posts.join('\n\n---\n\n')}\n`);
  const { TELEGRAM_BOT_TOKEN: tk, TELEGRAM_CHAT_ID: chat } = process.env;
  if (tk && chat) for (const text of posts) {
    const r = await fetch(`https://api.telegram.org/bot${tk}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text }) });
    if (!r.ok) console.warn(`Telegram: ${r.status}`);
  }
}
summary(`${obs.length} preços registrados, ${fresh.length} oferta(s) nova(s), ${all.length} no ar.`);
logUsage('ofertas');
