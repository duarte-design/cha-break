// Content validator. The build refuses to publish a guide that fails it, so a bad agent run
// can never reach the live site. Run alone: node build/validate.mjs [file...]
import { loadGuides, ROLE, storeHostOk } from './lib.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const STORES = new Set(['amazon', 'mercadolivre', 'magalu', 'shopee', 'kabum', 'casasbahia', 'fastshop', 'americanas', 'carrefour', 'pontofrio', 'leroymerlin', 'drogasil', 'drogariasaopaulo', 'drogariaspacheco', 'belezanaweb', 'centauro', 'netshoes', 'loja']);
// Claims of hands-on testing are only allowed when Melissa actually tested something.
const TEST_CLAIMS = /\b(testamos|testei|nossos testes|em nossos testes|no nosso teste|usamos por|usei por|em casa, vimos|medimos)\b/i;

function walkStrings(v, fn, at = '') {
  if (typeof v === 'string') fn(v, at);
  else if (Array.isArray(v)) v.forEach((x, i) => walkStrings(x, fn, `${at}[${i}]`));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!k.startsWith('_')) walkStrings(x, fn, at ? `${at}.${k}` : k);
}

const isUrl = (u) => { try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:'; } catch { return false; } };

export function validateGuide(g) {
  const errors = [];
  const warnings = [];
  const req = (cond, msg) => { if (!cond) errors.push(msg); };
  const warn = (cond, msg) => { if (!cond) warnings.push(msg); };

  req(typeof g.slug === 'string' && SLUG.test(g.slug), 'slug ausente ou inválido');
  for (const k of ['category', 'title', 'seoTitle', 'metaDescription', 'dek', 'bottomLine']) req(typeof g[k] === 'string' && g[k].trim(), `${k} ausente`);
  req(ISO.test(g.published || ''), 'published deve ser AAAA-MM-DD');
  req(ISO.test(g.updated || ''), 'updated deve ser AAAA-MM-DD');
  req(['analisado', 'testado'].includes(g.status), 'status deve ser "analisado" ou "testado"');
  warn((g.seoTitle || '').length <= 65, `seoTitle longo (${(g.seoTitle || '').length} caracteres)`);
  warn((g.metaDescription || '').length <= 160, `metaDescription longa (${(g.metaDescription || '').length})`);

  const picks = Array.isArray(g.picks) ? g.picks : [];
  req(picks.length >= 2 && picks.length <= 6, `precisa de 2 a 6 escolhas (tem ${picks.length})`);
  req(picks.filter((p) => p.role === 'top').length === 1, 'precisa de exatamente uma escolha "top"');
  const ids = new Set();
  let anyTested = false;
  picks.forEach((p, i) => {
    const at = `picks[${i}] (${p.name || '?'})`;
    req(typeof p.id === 'string' && SLUG.test(p.id), `${at}: id inválido`);
    req(!ids.has(p.id), `${at}: id repetido`); ids.add(p.id);
    req(ROLE[p.role], `${at}: role inválido "${p.role}"`);
    for (const k of ['name', 'brand', 'summary', 'goodFor']) req(typeof p[k] === 'string' && p[k].trim(), `${at}: ${k} ausente`);
    req(Array.isArray(p.why) && p.why.length >= 1, `${at}: why precisa de parágrafos`);
    req(Array.isArray(p.pros) && p.pros.length >= 1, `${at}: pros vazio`);
    req(Array.isArray(p.cons) && p.cons.length >= 1, `${at}: cons vazio (todo produto tem defeitos)`);
    if (p.price != null) {
      req(typeof p.price.min === 'number' && typeof p.price.max === 'number' && p.price.min <= p.price.max, `${at}: price.min/max inválidos`);
      req(ISO.test(p.price.asOf || ''), `${at}: price.asOf ausente`);
    }
    for (const s of p.consensus?.sources || []) {
      if (s.rating != null) req(s.rating >= 0 && s.rating <= 5, `${at}: nota fora de 0 a 5 em ${s.name}`);
      if (s.count != null) req(Number.isInteger(s.count) && s.count >= 0, `${at}: contagem inválida em ${s.name}`);
      if (s.url) req(isUrl(s.url), `${at}: URL inválida em consenso ${s.name}`);
      warn(!s.rating || ISO.test(s.asOf || ''), `${at}: consenso ${s.name} sem asOf`);
    }
    for (const s of p.consensus?.sources || []) warn(!/amazon/i.test(s.name), `${at}: nota da Amazon não é exibida sem a API oficial (regra do programa)`);
    for (const e of p.expert || []) if (e.url) req(isUrl(e.url), `${at}: URL inválida em análise ${e.outlet}`);
    if (p.reputation?.url) req(isUrl(p.reputation.url), `${at}: URL inválida em reputação`);
    for (const ph of p.melissa?.photos || []) req(/^fotos\/[a-z0-9-]+\/[a-z0-9.-]+\.(jpe?g|png|webp)$/.test(ph.src || ''), `${at}: caminho de foto inválido`);
    for (const e of p.expert || []) warn(!(/proteste/i.test(e.outlet) && e.score), `${at}: nota da Proteste não é exibida (termos de uso); fica só o resumo com link`);
    for (const o of p.offers || []) {
      warn(STORES.has(o.store), `${at}: loja sem programa conhecido "${o.store}" (link sai sem código de afiliado)`);
      req(isUrl(o.url), `${at}: URL de oferta inválida (${o.store})`);
      req(!o.affiliateUrl, `${at}: affiliateUrl não é aceito no conteúdo (o código de afiliado vem da configuração)`);
      if (isUrl(o.url)) req(storeHostOk(o.store, o.url), `${at}: link da oferta não é do site oficial da loja "${o.store}"`);
      if (o.store === 'amazon' && o.asin) req(/^[A-Z0-9]{10}$/.test(o.asin), `${at}: ASIN inválido`);
    }
    warn((p.offers || []).length > 0, `${at}: sem onde comprar`);
    req(p.melissa && typeof p.melissa.tested === 'boolean', `${at}: melissa.tested ausente`);
    if (p.melissa?.tested) {
      anyTested = true;
      req(ISO.test(p.melissa.since || ''), `${at}: teste sem data de início`);
      req(typeof p.melissa.verdict === 'string' && p.melissa.verdict.trim(), `${at}: teste sem veredito`);
    }
  });

  req(g.status !== 'testado' || anyTested, 'status "testado" exige ao menos uma escolha com melissa.tested = true');
  req(Array.isArray(g.sources) && g.sources.length >= 3, 'precisa de ao menos 3 fontes');
  for (const s of g.sources || []) req(isUrl(s.url), `fonte com URL inválida: ${s.label}`);
  for (const k of ['howWePicked', 'faq', 'competition']) warn(Array.isArray(g[k]) && g[k].length, `${k} vazio`);

  // Style and honesty lint over every string.
  walkStrings(g, (s, at) => {
    if (s.includes('\u2014')) errors.push(`travessão (em dash) em ${at}: troque por vírgula, dois-pontos ou ponto`);
    if (!anyTested && !/^sources|url/i.test(at)) {
      const re = new RegExp(TEST_CLAIMS.source, 'gi');
      let m;
      while ((m = re.exec(s))) {
        const before = s.slice(Math.max(0, m.index - 18), m.index).toLowerCase();
        if (!/n[ãa]o\s|nunca\s|vamos\s|ainda\s/.test(before)) { errors.push(`alegação de teste próprio sem teste registrado em ${at}: "${m[0]}"`); break; }
      }
    }
    if (/(estrelas?|nota|avalia[çc][õo]es)[^.;]{0,50}\bna Amazon\b|\bna Amazon[^.;]{0,30}(estrelas?|nota \d|avalia[çc][õo]es)/i.test(s) && !/^sources|url/i.test(at)) errors.push(`nota ou volume de avaliações da Amazon citado em ${at}: o programa de afiliados proíbe sem a API oficial`);
    if (/\bMelissa\b|\bfundadora\b|\bCuritiba\b|m[ãa]e de (duas|dois)|meus filhos|nossos filhos/i.test(s) && !/^sources|url/i.test(at)) errors.push(`texto cita pessoa, família ou cidade da equipe em ${at}: a voz do site é institucional`);
    if (/lorem ipsum/i.test(s) || /\bTODO\b|\bXXX+\b|\bB0X{8}\b|\[preencher\]/.test(s)) errors.push(`texto provisório em ${at}`);
  });
  return { errors, warnings };
}

export function validateAll(guides = loadGuides()) {
  const report = [];
  const slugs = new Set();
  for (const g of guides) {
    const r = validateGuide(g);
    if (slugs.has(g.slug)) r.errors.push('slug duplicado');
    slugs.add(g.slug);
    report.push({ file: g._file || g.slug, ...r });
  }
  return report;
}

// CLI
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const strict = args.includes('--strict'); // avisos também reprovam
  const files = args.filter((a) => !a.startsWith('--'));
  const guides = files.length ? files.map((f) => ({ ...JSON.parse(fs.readFileSync(f, 'utf8')), _file: f })) : loadGuides();
  const report = validateAll(guides);
  let bad = 0;
  for (const r of report) {
    const failed = r.errors.length || (strict && r.warnings.length);
    const mark = failed ? 'FALHOU' : 'ok';
    console.log(`${mark.padEnd(6)} ${r.file}`);
    r.errors.forEach((e) => console.log(`   erro: ${e}`));
    r.warnings.forEach((w) => console.log(`   aviso: ${w}`));
    if (failed) bad++;
  }
  process.exit(bad ? 1 : 0);
}
