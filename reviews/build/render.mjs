// HTML templates. Every page is static HTML with relative links, so the site runs on any host.
import { esc, inline, rel, fmtDate, fmtShortDate, fmtMoney, fmtInt, fmtDec, ROLE, consensus, affiliateUrl, offersWithSearch, storeLabel, daysBetween } from './lib.mjs';
import { art, artKey, heroArt } from './icons.mjs';

const P = (paras) => (paras || []).map((p) => `<p>${inline(p)}</p>`).join('');
const stars = (r) => `<span class="stars" aria-hidden="true"><span style="width:${Math.max(0, Math.min(100, (r / 5) * 100)).toFixed(0)}%"></span></span>`;

export function layout(ctx, { path, title, description, body, jsonld = [], ogType = 'website', canonical = true, bodyClass = '', noindex = false, searchMeta = '' }) {
  const { cfg, cats } = ctx;
  const brand = cfg.brand.name;
  const abs404 = path === '404.html' && cfg.siteUrl;
  const r = (to) => (abs404 ? `${cfg.siteUrl}/${to}` : rel(path, to));
  const url = `${cfg.siteUrl}/${path}`.replace(/index\.html$/, '');
  const withBrand = `${title} | ${brand}`;
  const fullTitle = title.includes(brand) || withBrand.length > 62 ? title : withBrand;
  const nav = cfg.nav.map((s) => cats.find((c) => c.slug === s)).filter(Boolean);
  const ld = jsonld.length ? `<script type="application/ld+json">${JSON.stringify(jsonld.length === 1 ? jsonld[0] : jsonld).replace(/</g, '\\u003c')}</script>` : '';
  const analytics = cfg.analytics?.goatcounter ? `<script data-goatcounter="https://${esc(cfg.analytics.goatcounter)}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`
    : cfg.analytics?.cloudflareToken ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${esc(cfg.analytics.cloudflareToken)}"}'></script>` : '';
  return `<!DOCTYPE html>
<html lang="${esc(cfg.lang)}">
<head>
<meta charset="utf-8">

<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
${searchMeta ? `<meta name="claude:search" content="${esc(searchMeta)}">` : ''}
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
${canonical && cfg.siteUrl ? `<link rel="canonical" href="${esc(url)}">` : ''}
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:site_name" content="${esc(brand)}">
<meta property="og:locale" content="pt_BR">
${cfg.siteUrl ? `<meta property="og:url" content="${esc(url)}">${ctx.hasOg ? `<meta property="og:image" content="${esc(cfg.siteUrl)}/assets/og.png">` : ''}` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F1F3EC" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0E1311" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${r('assets/favicon.svg')}" type="image/svg+xml">
<link rel="alternate" type="application/rss+xml" title="${esc(brand)}" href="${r('feed.xml')}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Besley:ital,wght@0,500..900;1,500..900&family=Chivo:ital,wght@0,400..800;1,400..800&family=Sofia+Sans+Condensed:wght@500..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r('assets/site.css')}">
${ld}
</head>
<body class="${bodyClass}" data-root="${r('')}">
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="top">
  <div class="top-in">
    <a class="logo" href="${r('')}" aria-label="${esc(brand)}, página inicial">${logoMark()}${wordmark(brand)}</a>
    <form class="top-search" action="${r('busca/')}" role="search" aria-label="Busca no cabeçalho"><label class="vh" for="q-top">Buscar guias</label><input id="q-top" name="q" type="search" placeholder="Buscar: air fryer, cadeirinha…" autocomplete="off"><button type="submit" aria-label="Buscar">${searchIcon()}</button></form>
  </div>
  <nav class="nav" aria-label="Categorias"><div class="nav-in">
    <a class="nav-busca" href="${r('busca/')}">Buscar</a>
    ${nav.map((c) => `<a href="${r(`categoria/${c.slug}/`)}">${esc(c.name)}</a>`).join('')}
    <a href="${r('ofertas/')}">Ofertas</a>
    <a href="${r('bancada/')}">Bancada de testes</a>
  </div></nav>
</header>
<main id="conteudo" tabindex="-1">
${body}
</main>
${footer(ctx, path)}
<script src="${r('assets/site.js')}" defer></script>
${analytics}
</body>
</html>`;
}

// Logo symbol: a pocket comb seen flat. Coarse teeth in ink on the left, fine teeth in zarcão on
// the right: the fine side is the brand. Classes m1 spine, guards and coarse teeth, m3 fine teeth.
export const logoMark = () => `<svg class="mark" viewBox="0 0 54 40" aria-hidden="true" focusable="false"><path class="m1" d="M0 3a3 3 0 0 1 3-3h48a3 3 0 0 1 3 3v8H0zM0 11h5v29H0zM8.5 11h4v27h-4zM16 11h4v27h-4zM23.5 11h4v27h-4zM51 11h3v29h-3z"/><path class="m3" d="M31 11h1.6v27H31zM34.3 11h1.6v27h-1.6zM37.6 11h1.6v27h-1.6zM40.9 11h1.6v27h-1.6zM44.2 11h1.6v27h-1.6zM47.5 11h1.6v27h-1.6z"/></svg>`;
// Wordmark: the first word heavy, the last one light and italic ("Pente" thick, "Fino" fine).
export const wordmark = (brand) => {
  const words = String(brand).trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : '';
  return `<span class="wm"><b>${esc(words.join(' '))}</b>${last ? ` <i>${esc(last)}</i>` : ''}</span>`;
};
const searchIcon = () => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

function footer(ctx, path) {
  const { cfg, cats } = ctx;
  const r = (to) => (path === '404.html' && cfg.siteUrl ? `${cfg.siteUrl}/${to}` : rel(path, to));
  const s = cfg.social || {};
  const socials = [['whatsappChannel', 'Canal no WhatsApp'], ['instagram', 'Instagram'], ['telegram', 'Telegram'], ['tiktok', 'TikTok'], ['pinterest', 'Pinterest'], ['youtube', 'YouTube']]
    .filter(([k]) => s[k]).map(([k, l]) => `<a href="${esc(s[k])}" rel="noopener" target="_blank">${l}</a>`).join('');
  return `<footer class="foot">
  <div class="foot-in">
    <div class="foot-brand">
      <a class="logo" href="${r('')}">${logoMark()}${wordmark(cfg.brand.name)}</a>
      <p>${esc(cfg.brand.tagline)}. Método publicado, fontes citadas, revisão contínua.</p>
      ${newsletterForm(ctx, 'foot', path)}
    </div>
    <nav aria-label="Guias"><h2>Guias</h2>${cats.map((c) => `<a href="${r(`categoria/${c.slug}/`)}">${esc(c.name)}</a>`).join('')}<a href="${r('ofertas/')}">Ofertas da semana</a></nav>
    <nav aria-label="Sobre"><h2>${esc(cfg.brand.name)}</h2>
      <a href="${r('sobre/')}">Quem somos</a><a href="${r('como-avaliamos/')}">Como avaliamos</a><a href="${r('bancada/')}">Bancada de testes</a>
      <a href="${r('como-ganhamos-dinheiro/')}">Como ganhamos dinheiro</a><a href="${r('uso-de-ia/')}">Uso de IA</a>
      <a href="${r('privacidade/')}">Privacidade</a><a href="${r('termos/')}">Termos de uso</a><a href="${r('contato/')}">Contato e correções</a>
    </nav>
  </div>
  <div class="foot-legal">
    <p><strong>Transparência:</strong> quando você compra por um link do ${esc(cfg.brand.name)}, a loja pode nos pagar uma comissão, sem custo extra para você. Nenhuma marca paga para aparecer nos guias, e a comissão nunca decide uma escolha. Como participante do Programa de Associados da Amazon, sou remunerado pelas compras qualificadas efetuadas. <a href="${r('como-ganhamos-dinheiro/')}">Entenda</a>.</p>
    ${socials ? `<p class="soc">${socials}</p>` : ''}
    <p>© ${new Date().getFullYear()} ${esc(cfg.brand.name)}. Preços e disponibilidade mudam a qualquer momento: confira sempre na loja antes de comprar.</p>
  </div>
</footer>`;
}

export function newsletterForm(ctx, id, from = '') {
  const n = ctx.cfg.newsletter || {};
  const wa = ctx.cfg.social?.whatsappChannel;
  if (!n.action) {
    return `<div class="nl nl-soon" id="nl-${id}"><p><strong>Receba um guia novo por semana.</strong> A newsletter abre em breve${wa ? `; enquanto isso, siga o <a href="${esc(wa)}" rel="noopener" target="_blank">canal no WhatsApp</a>` : ''}.</p></div>`;
  }
  return `<form class="nl" id="nl-${id}" action="${esc(n.action)}" method="post" target="_blank">
    <label for="nl-email-${id}"><strong>Um guia novo por semana</strong>, mais as ofertas que valem a pena. Sem spam.</label>
    <div class="nl-row"><input id="nl-email-${id}" name="${esc(n.fieldName || 'email')}" type="email" required placeholder="seu@email.com" autocomplete="email"><button class="btn" type="submit">Assinar</button></div>
    <small>Ao assinar, você concorda com a <a href="${rel(from, 'privacidade/')}">política de privacidade</a>. Cancele quando quiser.</small>
  </form>`;
}

// ---------- shared pieces ----------
// Portuguese contraction before a store name: "na Amazon", "no Mercado Livre", "nas Casas Bahia".
const STORE_PREP = { mercadolivre: 'no', kabum: 'no', carrefour: 'no', pontofrio: 'no', casasbahia: 'nas', americanas: 'nas', drogariaspacheco: 'nas' };
const storePrep = (store) => STORE_PREP[store] || 'na';

// The Carimbo: the status stamp. It is decorative, so the same status is always written out in
// plain text next to it. Only two states exist: "Analisado" and "Testado".
const stamp = (g) => {
  const t = g.status === 'testado';
  return `<span class="stamp ${t ? 'stamp-t' : 'stamp-a'}" aria-hidden="true"><b>${t ? 'Testado' : 'Analisado'}</b><small>${t ? 'na bancada' : 'sem teste prático'}</small></span>`;
};

function buyButtons(pick, ctx, { primaryOnly = false } = {}) {
  const offers = offersWithSearch(pick, ctx.cfg);
  if (!offers.length) return `<p class="muted small">Sem loja verificada no momento.</p>`;
  const btn = (o, i) => {
    const where = `${storePrep(o.store)} ${storeLabel(o.store, ctx.cfg)}`;
    const verb = o.search ? 'Buscar' : 'Ver';
    return `<a class="${i === 0 ? 'btn btn-buy' : 'btn btn-alt'}" href="${esc(affiliateUrl(o, ctx.cfg))}" rel="sponsored nofollow noopener" target="_blank" data-store="${esc(o.store)}" data-pick="${esc(pick.id)}"${o.search ? ' data-search="1"' : ''} aria-label="${verb} ${esc(where)}: ${esc(pick.name)} (abre em nova aba)">${verb} ${esc(where)}</a>`;
  };
  return `<div class="buy">${(primaryOnly ? offers.slice(0, 2) : offers).map(btn).join('')}</div>`;
}

function priceLine(pick, ctx) {
  if (!ctx.cfg.display?.showPriceRanges || !pick.price) return '';
  const p = pick.price;
  const range = p.min === p.max ? fmtMoney(p.min, ctx.cfg) : `${fmtMoney(p.min, ctx.cfg)} a ${fmtMoney(p.max, ctx.cfg)}`;
  return `<p class="price"><span>Faixa de preço</span> <strong>${range}</strong> <small>vista em ${fmtShortDate(p.asOf, ctx.cfg)}</small></p>`;
}

function consensusLine(pick, ctx) {
  const c = consensus(pick, ctx.cfg);
  if (!c) return '';
  const where = `${c.storesCount} ${c.storesCount === 1 ? 'loja' : 'lojas'}`;
  return `<p class="cons">${stars(c.mean)} <strong>${fmtDec(c.mean, 1, ctx.cfg)}</strong> de 5 <span class="muted">· ${c.count ? `${fmtInt(c.count, ctx.cfg)} avaliações em ${where}` : `em ${where}, volume não informado`}</span></p>`;
}

function pickCard(pick, g, ctx) {
  const role = ROLE[pick.role];
  return `<article class="pc pc-${pick.role}">
    <p class="chip chip-${pick.role}">${role.label}</p>
    <h3><a href="#escolha-${esc(pick.id)}">${esc(pick.name)}</a></h3>
    <p class="pc-sum">${inline(pick.summary)}</p>
    ${consensusLine(pick, ctx)}
    ${priceLine(pick, ctx)}
    ${pick.melissa?.tested ? `<p class="tested-mini">Testado pela nossa equipe</p>` : ''}
    ${buyButtons(pick, ctx, { primaryOnly: true })}
  </article>`;
}

function statusBadge(g, ctx) {
  const n = ctx.cfg.brand.founder;
  if (g.status === 'testado') return `<p class="status status-t">${stamp(g)}<span><strong>Testado pela nossa equipe</strong> e cruzado com ${g.reviewsAnalyzed ? `${fmtInt(g.reviewsAnalyzed, ctx.cfg)} avaliações de clientes e ` : ''}${g.sourcesCount || g.sources.length} fontes.</span></p>`;
  return `<p class="status">${stamp(g)}<span><strong>Analisado:</strong> ${g.reviewsAnalyzed ? `${fmtInt(g.reviewsAnalyzed, ctx.cfg)} avaliações de clientes e ` : ''}${g.sourcesCount || g.sources.length} fontes, entre testes de laboratório e análises publicadas. <a href="${rel(g.slug + '/', 'bancada/')}">Ainda sem teste prático</a>.</span></p>`;
}

// ---------- guide page ----------
export function guidePage(g, ctx) {
  const { cfg } = ctx;
  const path = `${g.slug}/`;
  const r = (to) => rel(path, to);
  const cat = ctx.cats.find((c) => c.slug === g.category) || { slug: g.category, name: g.category };
  const picks = [...g.picks].sort((a, b) => ROLE[a.role].order - ROLE[b.role].order);
  const key = artKey(g.slug, g.category);
  const tested = picks.some((p) => p.melissa?.tested);
  const founder = cfg.brand.founder;

  const toc = [
    ['resumo', 'Resumo'], ['por-que-confiar', 'Por que confiar em nós'], g.whoFor?.length && ['para-quem', 'Para quem é'],
    ['como-escolhemos', 'Como escolhemos'],
    ...picks.map((p) => [`escolha-${p.id}`, `${ROLE[p.role].label}: ${p.name}`]),
    ['comparativo', 'Comparativo'],
    ...(g.sections || []).map((s, i) => [`sec-${i}`, s.h]),
    g.competition?.length && ['concorrencia', 'A concorrência'], g.care?.length && ['cuidados', 'Cuidados e manutenção'],
    g.faq?.length && ['perguntas', 'Perguntas frequentes'], g.upcoming?.length && ['o-que-vem', 'O que vem por aí'], ['fontes', 'Fontes'],
  ].filter(Boolean);

  const body = `
<article class="guide">
  <header class="g-head">
    <div class="g-head-in">
      <div class="g-head-text">
        <nav class="crumbs" aria-label="Você está em"><a href="${r('')}">Início</a><span aria-hidden="true">/</span><a href="${r(`categoria/${cat.slug}/`)}">${esc(cat.name)}</a></nav>
        <h1>${esc(g.title)}</h1>
        <p class="dek">${inline(g.dek)}</p>
        <p class="byline">Por <a href="${r('sobre/')}">Equipe ${esc(cfg.brand.name)}</a> <span aria-hidden="true">·</span> Atualizado em <time datetime="${g.updated}">${fmtDate(g.updated, cfg)}</time> <span aria-hidden="true">·</span> ${g.readingMinutes || 8} min de leitura</p>
      </div>
      <div class="g-fig">${art(key, { label: g.title })}</div>
      ${statusBadge(g, ctx)}
    </div>
  </header>
  <p class="disclosure"><span>Quando você compra por links nesta página, podemos ganhar uma comissão. Isso nunca muda o que recomendamos.</span> <a href="${r('como-ganhamos-dinheiro/')}">Como ganhamos dinheiro</a></p>

  <section class="picks" aria-labelledby="quadro"><div class="picks-in"><h2 class="picks-h" id="quadro">Quadro de indicações</h2><div class="picks-list">${picks.map((p) => pickCard(p, g, ctx)).join('')}</div></div></section>

  <div class="g-body">
    <aside class="toc" aria-label="Nesta página"><details open><summary>Nesta página</summary><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></details></aside>
    <div class="g-main">
      <section id="resumo"><h2>Resumo</h2><div class="bottom-line">${P([g.bottomLine])}</div></section>
      <section id="por-que-confiar"><h2>Por que confiar em nós</h2>${trustText(g, ctx)}</section>
      ${g.whoFor?.length ? `<section id="para-quem"><h2>Para quem é</h2>${P(g.whoFor)}</section>` : ''}
      <section id="como-escolhemos"><h2>Como escolhemos</h2>
        ${g.howWePicked?.length ? `<ul class="checks">${g.howWePicked.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>` : ''}
        ${g.howWeAnalyzed?.length ? `<h3>Como analisamos</h3>${P(g.howWeAnalyzed)}` : ''}
      </section>
      ${picks.map((p) => pickDetail(p, g, ctx)).join('')}
      ${comparison(picks, ctx)}
      ${(g.sections || []).map((s, i) => `<section id="sec-${i}"><h2>${esc(s.h)}</h2>${P(s.body)}</section>`).join('')}
      ${g.competition?.length ? `<section id="concorrencia"><h2>A concorrência</h2><p class="muted">Modelos que consideramos e por que ficaram de fora.</p><dl class="comp">${g.competition.map((c) => `<dt>${esc(c.name)}</dt><dd>${inline(c.why)}</dd>`).join('')}</dl></section>` : ''}
      ${g.care?.length ? `<section id="cuidados"><h2>Cuidados e manutenção</h2><ul>${g.care.map((x) => `<li>${inline(x)}</li>`).join('')}</ul></section>` : ''}
      ${g.faq?.length ? `<section id="perguntas"><h2>Perguntas frequentes</h2>${g.faq.map((f) => `<details class="faq"><summary>${esc(f.q)}</summary>${P([f.a])}</details>`).join('')}</section>` : ''}
      ${g.upcoming?.length ? `<section id="o-que-vem"><h2>O que vem por aí</h2><ul>${g.upcoming.map((x) => `<li>${inline(x)}</li>`).join('')}</ul></section>` : ''}
      <section id="fontes"><h2>Fontes</h2><p class="muted">Tudo o que lemos para este guia. Resumimos com nossas palavras; os créditos são de cada autor.</p>
        <ol class="sources">${(g.sources || []).map((s) => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.label)}</a>${s.asOf ? ` <span class="muted">(consultado em ${fmtShortDate(s.asOf, cfg)})</span>` : ''}</li>`).join('')}</ol>
      </section>
      <section class="g-end">
        <p><strong>Achou um erro ou um preço desatualizado?</strong> <a href="${r('contato/')}">Fale com a redação</a>. Corrigimos e registramos a mudança aqui.</p>
        ${(g.changelog || []).length ? `<h3>Livro de registro deste guia</h3><ul class="log">${g.changelog.map((c) => `<li><time datetime="${c.date}">${fmtShortDate(c.date, cfg)}</time> ${inline(c.note)}</li>`).join('')}</ul>` : `<p class="muted small">Publicado em ${fmtDate(g.published, cfg)}.</p>`}
        ${newsletterForm(ctx, 'guide', path)}
      </section>
    </div>
  </div>
</article>`;

  return layout(ctx, {
    path, title: g.seoTitle || g.title, description: g.metaDescription, body, ogType: 'article', bodyClass: 'page-guide',
    jsonld: guideJsonLd(g, ctx, picks, cat),
  });
}

function trustText(g, ctx) {
  const { cfg } = ctx;
  const n = cfg.brand.founder;
  const tested = g.picks.filter((p) => p.melissa?.tested);
  const parts = [
    `O ${esc(cfg.brand.name)} é independente: nenhuma marca paga para aparecer aqui e nenhuma vê o guia antes de você. Ganhamos uma comissão quando você compra por nossos links, e a regra da casa é simples: a comissão nunca decide uma escolha.`,
    `Para este guia, ${g.reviewsAnalyzed ? `consideramos ${fmtInt(g.reviewsAnalyzed, cfg)} avaliações de clientes em lojas brasileiras, ` : ''}lemos ${g.sourcesCount || g.sources.length} fontes, entre testes de laboratório, análises especializadas e o histórico de reclamações das marcas, e descartamos padrões típicos de avaliação comprada. Agentes de IA fazem a primeira leitura; as escolhas seguem o nosso <a href="${rel(g.slug + '/', 'como-avaliamos/')}">método público</a>.`,
    tested.length
      ? `Nossa equipe testou na prática ${tested.map((p) => esc(p.name)).join(', ')}, com protocolo fixo e medições registradas.`
      : `Este guia ainda não passou por teste prático da nossa equipe. Quando passar, ele recebe o carimbo "Testado" com medições e fotos. Acompanhe na <a href="${rel(g.slug + '/', 'bancada/')}">bancada de testes</a>.`,
  ];
  return parts.map((p) => `<p>${p}</p>`).join('');
}

function pickDetail(p, g, ctx) {
  const { cfg } = ctx;
  const role = ROLE[p.role];
  const c = consensus(p, cfg);
  const specs = Object.entries(p.specs || {});
  const founder = cfg.brand.founder;
  return `<section id="escolha-${esc(p.id)}" class="pd pd-${p.role}">
    <p class="chip chip-${p.role}">${role.label}</p>
    <h2>${esc(p.name)}</h2>
    <p class="pd-sum">${inline(p.summary)}</p>
    <div class="pd-box">
      ${consensusLine(p, ctx)}
      ${priceLine(p, ctx)}
      <p class="small"><strong>Para quem:</strong> ${inline(p.goodFor)}</p>
      ${buyButtons(p, ctx)}
    </div>
    ${p.melissa?.tested ? `<aside class="mel"><p class="mel-h">Teste prático da equipe${p.melissa.days ? `, ${p.melissa.days} dias de uso` : ''}</p>${P([p.melissa.verdict])}${p.melissa.score != null ? `<p class="mel-score">Nota do teste: <strong>${fmtDec(p.melissa.score, 1, cfg)}</strong>/10</p>` : ''}${p.melissa.sourcing ? `<p class="mel-src">${p.melissa.sourcing === 'comprado' ? 'Produto comprado pela equipe' : `Produto ${esc(p.melissa.sourcing)}`}</p>` : ''}${(p.melissa.photos || []).map((ph) => `<figure><img src="${esc(rel(g.slug + '/', ph.src))}" alt="${esc(ph.alt || '')}" loading="lazy"><figcaption>${esc(ph.caption || '')}</figcaption></figure>`).join('')}</aside>` : ''}
    ${P(p.why)}
    <div class="pc2">
      <div><h3>O que gostamos</h3><ul class="pros">${p.pros.map((x) => `<li>${inline(x)}</li>`).join('')}</ul></div>
      <div><h3>Defeitos, mas nada grave</h3><ul class="cons-l">${p.cons.map((x) => `<li>${inline(x)}</li>`).join('')}</ul></div>
    </div>
    ${c ? `<h3>O que dizem os clientes</h3><div class="bars">${c.sources.map((s) => `<div class="bar"><span class="bar-l">${s.url ? `<a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.name)}</a>` : esc(s.name)}</span><span class="bar-t"><span style="width:${((s.rating / 5) * 100).toFixed(0)}%"></span></span><span class="bar-v">${fmtDec(s.rating, 1, cfg)}${s.count ? ` <small>(${fmtInt(s.count, cfg)})</small>` : ''}</span></div>`).join('')}</div><p class="muted small">Confiança ${c.confidence} pelo volume de avaliações. Notas vistas em ${fmtShortDate(c.sources[0]?.asOf, cfg) || 'data não informada'}.</p>` : ''}
    ${(p.expert || []).length ? `<h3>O que dizem os especialistas</h3><ul class="experts">${p.expert.map((e) => `<li><strong>${e.url ? `<a href="${esc(e.url)}" rel="noopener" target="_blank">${esc(e.outlet)}</a>` : esc(e.outlet)}</strong>${e.score && !(cfg.display?.hideExpertScoresFrom || []).some((x) => String(e.outlet).toLowerCase().includes(x.toLowerCase())) ? ` <span class="score">${esc(e.score)}</span>` : ''}: ${inline(e.verdict)}</li>`).join('')}</ul>` : ''}
    ${(p.complaints || []).length ? `<h3>Reclamações que se repetem</h3><ul class="warn">${p.complaints.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>` : ''}
    ${p.reputation ? `<p class="rep small"><strong>Reputação da marca:</strong> ${esc(p.reputation.brand || p.brand)} tem ${esc(p.reputation.score || 'nota não informada')}${p.reputation.label ? ` (${esc(p.reputation.label)})` : ''} no ${p.reputation.url ? `<a href="${esc(p.reputation.url)}" rel="noopener" target="_blank">${esc(p.reputation.source)}</a>` : esc(p.reputation.source)}${p.reputation.asOf ? `, em ${fmtShortDate(p.reputation.asOf, cfg)}` : ''}.</p>` : ''}
    ${specs.length ? `<h3>Ficha técnica</h3><div class="scroll"><table class="specs"><tbody>${specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>` : ''}
  </section>`;
}

function comparison(picks, ctx) {
  const { cfg } = ctx;
  const keys = [];
  for (const p of picks) for (const k of Object.keys(p.specs || {})) if (!keys.includes(k) && picks.filter((q) => q.specs?.[k]).length >= Math.min(2, picks.length)) keys.push(k);
  const cols = keys.slice(0, 4);
  return `<section id="comparativo"><h2>Comparativo</h2>
  <div class="scroll"><table class="cmp stack"><thead><tr><th scope="col">Modelo</th><th scope="col">Clientes</th>${cfg.display?.showPriceRanges ? '<th scope="col">Preço</th>' : ''}${cols.map((k) => `<th scope="col">${esc(k)}</th>`).join('')}</tr></thead><tbody>
  ${picks.map((p) => { const c = consensus(p, cfg); return `<tr><td><a href="#escolha-${esc(p.id)}"><strong>${esc(p.name)}</strong></a><br><span class="chip chip-${p.role} chip-s">${ROLE[p.role].label}</span></td><td data-l="Clientes">${c ? `${fmtDec(c.mean, 1, cfg)}${c.count ? ` <small>(${fmtInt(c.count, cfg)})</small>` : ''}` : '<span class="muted">sem dados</span>'}</td>${cfg.display?.showPriceRanges ? `<td data-l="Preço">${p.price ? (p.price.min === p.price.max ? fmtMoney(p.price.min, cfg) : `${fmtMoney(p.price.min, cfg)} a ${fmtMoney(p.price.max, cfg)}`) : '<span class="muted">varia</span>'}</td>` : ''}${cols.map((k) => `<td data-l="${esc(k)}">${esc(p.specs?.[k] || '')}</td>`).join('')}</tr>`; }).join('')}
  </tbody></table></div></section>`;
}

function guideJsonLd(g, ctx, picks, cat) {
  const { cfg } = ctx;
  const url = `${cfg.siteUrl}/${g.slug}/`;
  const org = { '@type': 'Organization', name: cfg.brand.name, url: cfg.siteUrl || undefined };
  const tested = picks.some((p) => p.melissa?.tested);
  return [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.metaDescription,
      datePublished: g.published, dateModified: g.updated, inLanguage: 'pt-BR', mainEntityOfPage: url,
      author: org, publisher: org,
    },
    {
      '@context': 'https://schema.org', '@type': 'ItemList', name: g.title,
      itemListElement: picks.map((p, i) => ({
        '@type': 'ListItem', position: i + 1, url: `${url}#escolha-${p.id}`,
        item: {
          '@type': 'Product', name: p.name, brand: { '@type': 'Brand', name: p.brand }, ...(p.model ? { model: p.model } : {}),
          description: p.summary,
          ...(p.melissa?.tested && p.melissa.score != null ? { review: { '@type': 'Review', author: org, reviewBody: p.summary, reviewRating: { '@type': 'Rating', ratingValue: p.melissa.score, bestRating: 10, worstRating: 0 } } } : {}),
        },
      })),
    },
    ...(g.faq?.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${cfg.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: cat.name, item: `${cfg.siteUrl}/categoria/${cat.slug}/` },
      { '@type': 'ListItem', position: 3, name: g.title, item: url },
    ] },
  ];
}

// ---------- cards ----------
export function guideCard(g, ctx, from, withKeys = false) {
  const top = g.picks.find((p) => p.role === 'top');
  const budget = g.picks.find((p) => p.role === 'budget');
  const keys = withKeys ? ` data-k="${esc([g.title, g.dek, ...(g.keywords || []), ...g.picks.map((p) => `${p.name} ${p.brand}`)].join(' '))}"` : '';
  return `<a class="gc" href="${rel(from, `${g.slug}/`)}"${keys}>
    <span class="gc-art">${art(artKey(g.slug, g.category))}</span>
    <span class="gc-body">
      <span class="gc-t">${esc(g.title)}</span>
      ${top ? `<span class="gc-p"><span class="chip chip-top chip-s">${ROLE.top.short}</span> ${esc(top.name)}</span>` : ''}
      ${budget ? `<span class="gc-p"><span class="chip chip-budget chip-s">${ROLE.budget.short}</span> ${esc(budget.name)}</span>` : ''}
      <span class="gc-m">${g.status === 'testado' ? 'Testado pela equipe' : 'Analisado'} · ${fmtDate(g.updated, ctx.cfg)}</span>
    </span>
  </a>`;
}

// ---------- home ----------
export function homePage(ctx) {
  const { cfg, guides, cats, bench, deals } = ctx;
  const path = '';
  const r = (to) => rel(path, to);
  const sorted = [...guides].sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
  const lead = sorted[0];
  // The newest guide is shown as the "ficha" on the front page; the index lists the ones after it.
  const featured = sorted.length > 1 ? sorted.slice(1, 7) : sorted;
  const testing = (bench?.now || []).slice(0, 3);
  const queued = (bench?.next || []).slice(0, 3);
  const benchRows = (items) => `<ul class="bench-now">${items.map((t) => `<li><strong>${esc(t.product)}</strong><span>${esc(t.note || '')}</span></li>`).join('')}</ul>`;
  const ficha = (g) => {
    const top = g.picks.find((p) => p.role === 'top');
    const budget = g.picks.find((p) => p.role === 'budget');
    const base = `${g.reviewsAnalyzed ? `${fmtInt(g.reviewsAnalyzed, cfg)} avaliações de clientes e ` : ''}${g.sourcesCount || g.sources?.length || 0} fontes`;
    return `<aside class="ficha" aria-labelledby="ficha-nome"><div class="ficha-in">
      <p class="ficha-h"><strong id="ficha-nome">Ficha de conferência</strong><span>Guia mais recente</span></p>
      <div class="ficha-fig">${art(artKey(g.slug, g.category))}${stamp(g)}</div>
      <h2 class="ficha-t"><a href="${r(`${g.slug}/`)}">${esc(g.title)}</a></h2>
      <dl class="rows">
        ${top ? `<div><dt>${ROLE.top.label}</dt><dd>${esc(top.name)}</dd></div>` : ''}
        ${budget ? `<div><dt>${ROLE.budget.label}</dt><dd>${esc(budget.name)}</dd></div>` : ''}
        <div><dt>Situação</dt><dd>${g.status === 'testado' ? 'Testado pela equipe' : 'Analisado, ainda sem teste prático'}</dd></div>
        <div><dt>Base</dt><dd>${base}</dd></div>
        <div><dt>Revisão</dt><dd><time datetime="${g.updated}">${fmtShortDate(g.updated, cfg)}</time></dd></div>
      </dl>
    </div></aside>`;
  };
  const body = `
<section class="front">
  <div class="front-in">
    <ul class="dateline">
      <li>Guias de compra independentes</li>
      ${lead ? `<li>Última revisão em <time datetime="${lead.updated}">${fmtDate(lead.updated, cfg)}</time></li>` : ''}
      <li>${fmtInt(guides.length, cfg)} ${guides.length === 1 ? 'guia publicado' : 'guias publicados'}</li>
      <li>Nenhuma marca paga para aparecer</li>
    </ul>
    <div class="front-grid">
      <div class="front-text">
        <h1>Antes da compra, <em>a conferência.</em></h1>
        <p class="lead">O ${esc(cfg.brand.name)} confere avaliações de clientes, testes de laboratório e reclamações registradas antes de indicar um produto. Cada guia cita as fontes, explica o método e traz a data da última revisão.</p>
        <form class="find" action="${r('busca/')}" role="search" aria-label="Busca na página inicial"><label for="q-hero">O que você quer comprar?</label><div class="find-row"><input id="q-hero" name="q" type="search" placeholder="Ex.: air fryer, ventilador, cadeirinha" autocomplete="off"><button class="btn" type="submit">Buscar</button></div></form>
      </div>
      ${lead ? ficha(lead) : ''}
    </div>
  </div>
  ${heroArt(cfg.brand.name)}
</section>

<section class="band"><div class="band-in split">
  <div class="sec-h"><h2>Guias novos e atualizados</h2><a href="${r('busca/')}">Ver todos os guias</a></div>
  <div class="grid-g">${featured.map((g) => guideCard(g, ctx, path)).join('')}</div>
</div></section>

${deals?.items?.length ? `<section class="band"><div class="band-in split"><div class="sec-h"><h2>Ofertas em produtos que recomendamos</h2><a href="${r('ofertas/')}">Todas as ofertas</a></div>${dealsList(deals.items.slice(0, 4), ctx, path)}</div></section>` : ''}

<section class="band"><div class="band-in split">
  <div class="sec-h"><h2>Por categoria</h2></div>
  <ol class="dir">${cats.map((c) => { const n = guides.filter((g) => g.category === c.slug).length; return `<li><a href="${r(`categoria/${c.slug}/`)}"><span class="dir-n">${esc(c.name)}</span><span class="dir-c">${n ? `${n} ${n === 1 ? 'guia' : 'guias'}` : 'Em preparo'}</span><span class="dir-b">${esc(c.blurb)}</span></a></li>`; }).join('')}</ol>
</div></section>

<section class="band"><div class="band-in split how">
  <div class="sec-h"><h2>O método, em três passadas</h2><a href="${r('como-avaliamos/')}">O método completo</a></div>
  <ol class="passes">
    <li><h3>Primeira passada: leitura</h3><p>Avaliações de clientes nas maiores lojas do Brasil, testes de laboratório, análises especializadas e o Reclame Aqui. Agentes de IA fazem a primeira leitura e descartam avaliação suspeita.</p></li>
    <li><h3>Segunda passada: bancada</h3><p>Os finalistas passam por testes práticos com protocolo fixo e medições registradas. Só depois dessa etapa o guia recebe o carimbo "Testado".</p></li>
    <li><h3>Terceira passada: revisão</h3><p>Preço muda, modelo sai de linha, reclamação aparece. Revisamos cada guia periodicamente e mostramos a data e o registro de mudanças.</p></li>
  </ol>
</div></section>

<section class="band"><div class="band-in split">
  <div class="sec-h"><h2>Na bancada de testes</h2><a href="${r('bancada/')}">Ver a bancada</a></div>
  <div class="printout">
    ${testing.length ? `<h3>Testando agora</h3>${benchRows(testing)}` : `<p>Os primeiros testes práticos começam em janeiro. Sugestões de produtos para a bancada chegam pela <a href="${r('contato/')}">página de contato</a>.</p>`}
    ${queued.length ? `<h3>Próximos da fila</h3>${benchRows(queued)}` : ''}
  </div>
</div></section>

<section class="band"><div class="band-in split">
  <div class="sec-h"><h2>Boletim</h2></div>
  <div class="nl-band">${newsletterForm(ctx, 'home', path)}</div>
</div></section>`;

  return layout(ctx, {
    path: 'index.html', title: `${cfg.brand.name}: guias de compra para casa e família`, description: `${cfg.brand.tagline}. Recomendações independentes, baseadas em avaliações de clientes, testes publicados e método transparente.`,
    body, bodyClass: 'page-home',
    searchMeta: ctx.preview ? `${cfg.brand.name} é um site brasileiro de guias de compra para casa e família, no estilo das grandes publicações de recomendação de produtos. O leitor encontra a melhor escolha, a mais em conta e a de upgrade em cada categoria, com notas de clientes, testes publicados e testes em casa. Visual de relatório impresso: papel de formulário, tinta preta e zarcão, com desenhos de manual.` : '',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: cfg.brand.name, url: cfg.siteUrl, inLanguage: 'pt-BR', potentialAction: { '@type': 'SearchAction', target: `${cfg.siteUrl}/busca/?q={search_term_string}`, 'query-input': 'required name=search_term_string' } },
      { '@context': 'https://schema.org', '@type': 'Organization', name: cfg.brand.name, url: cfg.siteUrl}],
  });
}

// ---------- category ----------
export function categoryPage(cat, ctx) {
  const path = `categoria/${cat.slug}/`;
  const guides = ctx.guides.filter((g) => g.category === cat.slug);
  const soon = (ctx.queue || []).filter((q) => q.category === cat.slug && !guides.some((g) => g.slug === q.slug)).slice(0, 8);
  const body = `
<section class="cat-head"><div class="cat-head-in">
  <div><nav class="crumbs" aria-label="Você está em"><a href="${rel(path, '')}">Início</a></nav><h1>${esc(cat.name)}</h1><p class="lead">${esc(cat.blurb)}</p></div>
  <div class="cat-art">${art(cat.icon)}</div>
</div></section>
<section class="band"><div class="band-in">
  ${guides.length ? `<div class="grid-g">${guides.map((g) => guideCard(g, ctx, path)).join('')}</div>` : `<p class="empty">Os primeiros guias desta categoria estão sendo escritos agora.</p>`}
  ${soon.length ? `<h2 class="soon-h">Chegando em breve</h2><ul class="soon">${soon.map((q) => `<li>${esc(q.title)}</li>`).join('')}</ul>` : ''}
</div></section>`;
  return layout(ctx, { path, title: `${cat.name}: guias de compra`, description: `${cat.blurb} Guias independentes do ${ctx.cfg.brand.name}.`, body, bodyClass: 'page-cat' });
}

// ---------- deals ----------
function dealsList(items, ctx, from) {
  const { cfg } = ctx;
  return `<ul class="deals">${items.map((d) => {
    const g = ctx.guides.find((x) => x.slug === d.guide);
    const p = g?.picks.find((x) => x.id === d.pick);
    const href = affiliateUrl({ store: d.store, url: d.url, affiliateUrl: d.affiliateUrl }, cfg);
    return `<li class="deal">
      <div class="deal-t"><strong>${esc(d.title || p?.name || '')}</strong>${g ? `<a class="small" href="${rel(from, `${g.slug}/#escolha-${d.pick}`)}">${p ? ROLE[p.role].label : 'Recomendado'} em ${esc(g.title.replace(/^[AO]s? melhor(es)? /i, ''))}</a>` : ''}</div>
      <div class="deal-p">${d.price != null ? `<strong>${fmtMoney(d.price, cfg)}</strong>` : ''}${d.was != null ? ` <s>${fmtMoney(d.was, cfg)}</s>` : ''}${d.note ? `<span class="small">${esc(d.note)}</span>` : ''}<span class="muted small">Vista em ${fmtShortDate(d.found, cfg)} ${storePrep(d.store)} ${esc(storeLabel(d.store, cfg))}</span></div>
      <a class="btn btn-buy" href="${esc(href)}" rel="sponsored nofollow noopener" target="_blank" data-store="${esc(d.store)}" data-pick="${esc(d.pick || '')}">Ver oferta</a>
    </li>`; }).join('')}</ul>`;
}

export function dealsPage(ctx) {
  const path = 'ofertas/';
  const d = ctx.deals || { items: [] };
  const wa = ctx.cfg.social?.whatsappChannel;
  const body = `
<section class="cat-head"><div class="cat-head-in"><div>
  <h1>Ofertas da semana</h1>
  <p class="lead">Só entram aqui produtos que já recomendamos nos guias, com preço abaixo do normal. Oferta boa em produto ruim não é oferta.</p>
  ${d.updated ? `<p class="muted">Atualizado em ${fmtDate(d.updated, ctx.cfg)}. Preços mudam rápido: confira na loja.</p>` : ''}
</div><div class="cat-art">${art('box')}</div></div></section>
<section class="band"><div class="band-in">
  <p class="disclosure"><span>Publicidade: os links desta página são de afiliado. Se você comprar por eles, podemos ganhar uma comissão, sem custo extra.</span> <a href="${rel(path, 'como-ganhamos-dinheiro/')}">Como ganhamos dinheiro</a></p>
  ${d.items?.length ? dealsList(d.items, ctx, path) : `<p class="empty">Nenhuma oferta que valha a pena agora. Isso também é informação: melhor esperar.${wa ? ` Para saber na hora, siga o <a href="${esc(wa)}" rel="noopener" target="_blank">canal no WhatsApp</a>.` : ''}</p>`}
</div></section>`;
  return layout(ctx, { path, title: 'Ofertas da semana em produtos recomendados', description: 'Ofertas reais em produtos que o guia recomenda. Sem promoção falsa, sem produto ruim.', body });
}

// ---------- bench ----------
export function benchPage(ctx) {
  const path = 'bancada/';
  const b = ctx.bench || {};
  const n = ctx.cfg.brand.founder;
  const row = (t) => `<li><strong>${esc(t.product)}</strong>${t.guide ? ` <a class="small" href="${rel(path, `${t.guide}/`)}">ver guia</a>` : ''}${t.note ? `<span>${esc(t.note)}</span>` : ''}${t.since ? `<span class="muted small">Desde ${fmtShortDate(t.since, ctx.cfg)}</span>` : ''}</li>`;
  const body = `
<section class="cat-head"><div class="cat-head-in"><div>
  <h1>Bancada de testes</h1>
  <p class="lead">${esc(b.intro || 'O que está em teste agora, o que vem depois e o que já foi concluído, com o protocolo usado em cada categoria.')}</p>
</div><div class="cat-art">${art('monitor')}</div></div></section>
<section class="band"><div class="band-in bench-cols">
  <div><h2>Testando agora</h2>${b.now?.length ? `<ul class="bench-list">${b.now.map(row).join('')}</ul>` : '<p class="empty">Os primeiros testes começam em janeiro.</p>'}</div>
  <div><h2>Próximos da fila</h2>${b.next?.length ? `<ul class="bench-list">${b.next.map(row).join('')}</ul>` : '<p class="empty">Fila em montagem.</p>'}</div>
  <div><h2>Já testados</h2>${b.done?.length ? `<ul class="bench-list">${b.done.map(row).join('')}</ul>` : '<p class="empty">Nenhum ainda. O primeiro relatório sai em breve.</p>'}</div>
</div></section>
<section class="band band-alt"><div class="band-in prose">
  <h2>Como são os testes</h2>
  ${(b.method || []).map((m) => `<p>${inline(m)}</p>`).join('')}
  <h2>De onde vêm os produtos</h2>
  <p>${inline(b.sourcing || 'Compramos os produtos que testamos. Quando uma marca empresta ou envia um produto, avisamos no guia, devolvemos ou doamos depois do teste, e a marca não vê nada antes da publicação.')}</p>
</div></section>`;
  return layout(ctx, { path, title: 'Bancada de testes', description: 'O que a nossa equipe está testando agora, a fila de testes e os resultados.', body });
}

// ---------- search ----------
export function searchPage(ctx) {
  const path = 'busca/';
  const body = `
<section class="cat-head"><div class="cat-head-in"><div>
  <h1>Buscar guias</h1>
  <form class="find" action="./" role="search" id="search-form" aria-label="Busca de guias"><label for="q">O que você procura?</label><div class="find-row"><input id="q" name="q" type="search" placeholder="Ex.: air fryer, ventilador silencioso, cadeirinha isofix" autocomplete="off"><button class="btn" type="submit">Buscar</button></div></form>
  <p class="muted small" id="search-status" role="status" aria-live="polite"></p>
</div></div></section>
<section class="band"><div class="band-in"><div class="grid-g" id="search-results">${ctx.guides.map((g) => guideCard(g, ctx, path, true)).join('')}</div></div></section>`;
  return layout(ctx, { path, title: 'Buscar guias', description: `Busque entre todos os guias do ${ctx.cfg.brand.name}.`, body, bodyClass: 'page-search' });
}

// ---------- static pages ----------
export function staticPage(pg, ctx) {
  const path = `${pg.slug}/`;
  const body = `
<section class="cat-head cat-head-s"><div class="cat-head-in"><div><h1>${esc(pg.title)}</h1>${pg.lead ? `<p class="lead">${esc(pg.lead)}</p>` : ''}</div></div></section>
<section class="band"><div class="band-in prose">${pg.html}</div></section>`;
  return layout(ctx, { path, title: pg.title, description: pg.description || pg.lead || pg.title, body });
}

export function notFoundPage(ctx) {
  const body = `<section class="cat-head"><div class="cat-head-in"><div><h1>Página não encontrada</h1><p class="lead">Esse endereço não existe mais, ou nunca existiu. Tente a busca ou volte ao início.</p><form class="find" action="busca/" role="search" aria-label="Busca de guias"><label for="q404">O que você procura?</label><div class="find-row"><input id="q404" name="q" type="search" placeholder="Ex.: air fryer, ventilador, cadeirinha" autocomplete="off"><button class="btn" type="submit">Buscar</button></div></form><p><a href="./">Voltar ao início</a></p></div><div class="cat-art">${art('box')}</div></div></section>`;
  return layout(ctx, { path: '404.html', title: 'Página não encontrada', description: 'Página não encontrada', body, canonical: false, noindex: true });
}

export const daysOld = (g) => daysBetween(g.updated, new Date().toISOString().slice(0, 10));
