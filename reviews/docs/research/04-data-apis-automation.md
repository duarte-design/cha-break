# 04 — Data sources, store APIs, legal limits and the automation stack

Research date: 2026-12-20. Author: technical-architect agent. Scope: what data the autonomous pipeline may collect, from where, under which rules, what each store lets us *display*, and the near-zero-cost stack that runs it all.

## How to read this document

Every factual claim carries a verification tag:

| Tag | Meaning |
|---|---|
| **[V]** | Verified: I read the official page or the official documentation source in full during this session. |
| **[S]** | Official page located by search; content taken from the search engine's summary of that official page, not read in full. Treat as likely-correct, re-read before relying on exact wording. |
| **[T]** | Third-party sources only (blogs, SDKs, GitHub projects). Plausible, not authoritative. |
| **[U]** | Unverified this session: from background knowledge (cutoff mid-2026). Verify at the linked official URL before building on it. |

**Research constraints (be aware):**
- This cloud session's network allowlist blocked direct reads of `affiliate-program.amazon.com`, `associados.amazon.com.br`, `developers.mercadolivre.com.br`, `developers.cloudflare.com`, `docs.github.com`, `registro.br`, `core.telegram.org` and `web.archive.org`. For GitHub and Cloudflare I read the **official documentation source repositories** instead (`github/docs`, `cloudflare/cloudflare-docs`, cloned 2026-12-20), which is the same text that renders on their docs sites. Anthropic docs were read directly on `platform.claude.com`.
- The shared web-search budget (200 calls across all agents) ran out partway through. Sections 4 (YouTube, Reddit, Google, Reclame Aqui, PROTESTE, Zoom/Buscapé), 5 (law) and parts of 6 (domain, newsletter, Telegram, WhatsApp) are therefore mostly **[U]**. They are written conservatively and the verification queue in section 11 lists exactly what to re-check.

---

## 0. Decisions in one screen

1. **Amazon is a link-only store until we have sales.** PA-API 5 is gone; its replacement, the **Creators API**, requires **10 qualified sales in the trailing 30 days** [S]. Until then a static page may show only our own words, our own photos and a tagged text link. **No Amazon prices, no Amazon star ratings or review counts, no Amazon product images** [S]. This conflicts with the current `schema/guide.md` (`consensus.sources[] {name: "Amazon", rating, count}`): remove Amazon from `consensus` until the API is live and its licence confirmed.
2. **Data APIs we can use now, with no sales history:** Shopee Affiliate Open API (GraphQL; offers + short links) [T], Mercado Livre public API for `/items` and `/reviews/item` with an app token (the `/sites/MLB/search` endpoint is reported blocked with 403 since early 2026) [S/T], Lomadee API [S], Awin product feeds once accepted by each advertiser [S], AliExpress affiliate API [T/U]. Plus Anthropic `web_search`/`web_fetch` for research with citations [V].
3. **Affiliate link generation:** Shopee has a documented mutation (`generateShortLink`) [T]. Mercado Livre and Magalu have **no official public link API** found: links come from the affiliate portal/app (ML: `meli.la` short links from a desktop link builder) [T]. Plan a small weekly human batch for those two, or start with stores that have APIs.
4. **Hosting:** do **not** host on GitHub Pages: its usage limits say Pages "is not intended for or allowed to be used as a free web-hosting service to run your online business, e-commerce site, or any other website that is primarily directed at either facilitating commercial transactions" [V]. Use **Cloudflare Pages** (free: unlimited static requests, 500 builds/month, 20,000 files) [V] with a **Pages Function / Worker for `/ir/` click redirects** (free: 100,000 requests/day) and **Workers Analytics Engine** for click counts (free: 100,000 data points/day) [V].
5. **Automation:** GitHub Actions on a public repo is free on standard runners [V]; cron can be delayed or dropped at busy times and is auto-disabled after 60 days without repo activity in public repos [V]. Our daily data commits keep it alive; schedule at odd minutes; optionally add a Cloudflare Cron Trigger as a watchdog.
6. **Research engine:** Anthropic Messages API with `web_search_20260318` ($10 per 1,000 searches) and `web_fetch_20260318` (no charge beyond tokens), both with dynamic filtering and citations [V]. Estimated research cost: about US$1 per new guide on Claude Opus 5.5, about half that on Sonnet 5.5; the Batch API halves token cost for non-urgent refreshes [V].
7. **Law, practical rule:** facts (prices, specs, average ratings, counts) are not protected by copyright; *text* (reviews, lab write-ups) is. Summarise in our own words (paraphrase is free under Lei 9.610 art. 47 [U]), quote only short excerpts with author and source for criticism (art. 46 III [U]), always link, never copy a whole database or a whole review, never store or show reviewer names (LGPD) [U].

---

## 1. Amazon Brasil (Amazon Associados)

### 1.1 PA-API 5.0 status and its replacement

- **PA-API 5.0 is deprecated and replaced by the Creators API.** Amazon's Associates documentation states: "The Amazon Product Advertising API 5.0 (PA-API 5) has been deprecated and is being replaced by the Creators API", and old calls return HTTP 403 `AccessDeniedException` [S] (official page: https://affiliate-program.amazon.com/creatorsapi/docs/en-us/paapiv5-deprecation).
- **Dates:** secondary sources give **deprecation 30 Apr 2026, endpoint retirement 15 May 2026** [T] (e.g., https://dev.to/th3nate/amazon-pa-api-v5-is-shutting-down-april-30-2026-here-is-what-changes-at-the-auth-layer-22ek, https://blog.freshstore.com/amazon-creators-api-pa-api-retirement/). Either way, on 2026-12-20 PA-API is not usable; build only against the Creators API.
- **What changed technically:** new credentials (old PA-API AWS keys and SigV4 signing do not work), OAuth-style token fetched from a regional token endpoint, endpoint `https://creatorsapi.amazon`, marketplace passed in an `x-marketplace` header or a `marketplace` parameter [S] (https://affiliate-program.amazon.com/creatorsapi/docs/en-us/concepts/common-request-headers-and-parameters).
- **Brazil is a supported locale:** marketplace `www.amazon.com.br`, region **NA**, credential version **3.1**, token endpoint `api.amazon.com/auth/o2/token`, default language `pt_BR`, currency `BRL` [S] (https://affiliate-program.amazon.com/creatorsapi/docs/en-us/locale-reference/brazil). Amazon's doc says credentials work across marketplaces given a valid Partner Tag and approval for that marketplace; some third-party SDKs say credentials are region-scoped [T]. Test with a real BR call.

### 1.2 Eligibility and rate limits

- **Registration:** only the primary account holder of an Associates account that has been finally accepted into the programme (i.e., has generated qualified sales) can register for the Creators API [S] (https://affiliate-program.amazon.com/creatorsapi/docs/en-us/onboarding/register-for-creators-api).
- **Access threshold:** "at least **10 qualifying sales within the past 30 days**" [S] (https://affiliate-program.amazon.com/creatorsapi/docs/). Access is **lost** if the account has no qualified referring sales for a consecutive 30-day period [S] (https://affiliate-program.amazon.com/creatorsapi/docs/en-us/concepts/api-rates).
- **Rate limits:** new credentials start at **1 request/second and 8,640 requests/day**, rising with shipped revenue up to **10 TPS**; excess requests return `429 TooManyRequests` [S] (same api-rates page).
- **Programme acceptance (before any API):** Brazilian sources consistently report the global rule of **3 qualified sales within 180 days** of sign-up for final acceptance [T] (https://www.divulganinja.com.br/blog/como-se-afiliar-na-amazon-passo-a-passo-2026). Commissions accrue during review.

### 1.3 Display rules (Operating Agreement / Program Policies / IP licence)

Official text lives at https://associados.amazon.com.br/help/operating/policies (BR) and https://affiliate-program.amazon.com/help/operating/policies (global). I could not open either directly; the points below come from the search engine's reading of the official global pages plus consistent secondary sources. **The Brazilian agreement is a separate contract; re-read it before launch.**

| Topic | Rule | Tag |
|---|---|---|
| **Source of prices** | Prices may be displayed only if served by Amazon (Amazon-served links/widgets) or obtained through the Creators API / PA-API. A hand-typed price does not qualify. | [S] |
| **Caching** | Non-image Product Advertising Content may be cached for **up to 24 hours**, then must be refreshed via the API (or a new data feed) before re-display. **Images may not be cached**; an image *URL* may be stored for up to 24 hours. | [S] |
| **Price disclaimer** | A price shown must carry a statement that prices and availability "are accurate as of the date/time indicated and are subject to change", adjacent or via hyperlink/pop-up, plus that the price on Amazon at time of purchase applies. | [S] |
| **Timestamp** | Secondary sources say a date/time stamp must sit next to price/availability when refreshed less often than hourly. Treat as required: we will always show "Preço na Amazon em 20/12/2026 08:15". | [T] |
| **Star ratings and customer reviews** | "You will not display or otherwise use any of our customer reviews or star ratings, in part or in whole, on your site unless you have obtained a link to that customer review or star rating through the Product Advertising API and you comply with the requirements set forth in the License Agreement." (Participation Requirements). Whether the Creators API returns ratings and on what licence terms: **not verified**. | [S] / [U] |
| **Framing** | "You will not frame the Amazon Site, or any part of it, within your site." | [S] |
| **Images** | Only through the API (hotlinked, URL cached at most 24 h) or Amazon-provided link tools. Whether SiteStripe still offers image links in Brazil: **not verified** (it was removed in some marketplaces). | [S] / [U] |
| **Paid search** | No bidding on Amazon trademarks or misspellings in search ads. | [S] |
| **Short links / cloaking** | `amzn.to` (Amazon's own shortener, available in SiteStripe) is accepted. Third-party shorteners/cloakers that hide that the link goes to Amazon, or hide the referring site, are the risk area. | [T] |
| **Emails, e-books, private messages** | Global policy restricts Special Links in offline materials, e-mails and private messages. Newsletter and Telegram posts should link to **our page**, not straight to Amazon, unless the BR policy explicitly allows the channel and it is declared in the account. | [U] |
| **Disclosure** | A clear affiliate disclosure is mandatory; use the exact Portuguese sentence from the BR Operating Agreement (the US text is "As an Amazon Associate I earn from qualifying purchases"). | [U] |

**Link formats** [U]: `https://www.amazon.com.br/dp/<ASIN>?tag=<storeid>-20` (BR tracking IDs end in `-20`; confirm in the account), or an `amzn.to/...` short link from SiteStripe's "Texto" option. Add `rel="sponsored nofollow"` per Google's affiliate-link guidance [U].

### 1.4 What a static site may show about an Amazon product without the API

**Allowed (safe):**
- Product name, brand, model and specifications **in our own words** (facts).
- Our own editorial verdict, pros/cons, test notes and **our own photos** (or manufacturer press images where the press kit licence allows).
- A tagged text link or button: "Ver preço na Amazon" / "Comprar na Amazon".
- The ASIN (needed to build the link).
- The mandatory affiliate disclosure.

**Not allowed without the API (and some not even with it):**
- Any Amazon price, "a partir de R$", discount percentage, Prime/stock status.
- Amazon star ratings, "4,6 de 5", "6.320 avaliações", or excerpts of Amazon reviews.
- Amazon product images or re-hosted copies of them.
- Framing Amazon pages.

**With the Creators API (after 10 sales/30 days):** prices and availability from the API with timestamp + disclaimer, refreshed at least every 24 h; images by API URL (never re-hosted); ratings only if the API returns them under the licence (verify) [S]/[U].

### 1.5 Consequences for our schema and build

- `picks[].consensus.sources[]`: **drop the Amazon entry** (rating/count) until Creators API access and licence are confirmed.
- `picks[].price {min, max}`: compute only from sources whose terms allow display (ML/Shopee API, Awin/Lomadee feeds). Never derive it from Amazon pages.
- **Staleness guard (client-side):** each price ships with `asOf`. A 20-line script hides any Amazon price older than 24 h (and any other store's older than our chosen limit, e.g. 72 h) and shows "Ver preço" instead. This keeps us compliant even if a nightly pipeline run fails.
- Amazon offers render as a plain tagged link (see section 6.3 for why Amazon links should not go through our `/ir/` redirect).

---

## 2. Mercado Livre

### 2.1 Public API status (2025–2026)

- **Authentication:** official docs: "Por segurança, você deve enviar o token de acesso por header toda vez que fizer chamadas para a API" (send the access token in the `Authorization: Bearer` header on every call) [S] (https://developers.mercadolivre.com.br/pt_br/autenticacao-e-autorizacao; token guidance: https://developers.mercadolivre.com.br/pt_br/gestao-de-identidades-e-acessos-oauth-e-tokens).
- **Search (`/sites/MLB/search`):** many developer reports since **early 2026** of **HTTP 403** on this endpoint, **even with a valid OAuth token** and a correctly configured app, while other endpoints work [T] (https://www.reclameaqui.com.br/mercado-livre/erro-403-forbidden-no-endpoint-de-busca-publica-de-anuncios-da-api-do-mercado-livre_kl_Q1h2_x_sPnREJ/, https://github.com/RafaPato/Loja-Pato-Stuido-3d/issues/5). Anonymous calls also return 403 [T]. **No official statement found.** Treat public search as unavailable.
- **What still works (reported):** catalog/product endpoints `/products/{id}`, `/products/{id}/items` and `/items/{id}` with an app token [T] (https://github.com/electrocaiorv-boop/ravz-product-hunter/pull/5). `/products/search` is documented with a Bearer token [S] (https://developers.mercadolibre.com.ar/en_us/products-search). Items docs: https://developers.mercadolivre.com.br/en_us/items-and-searches [S].
- **Reviews:** `GET /reviews/item/$ITEM_ID` returns buyer reviews (rating average, distribution, review texts) and is available on all sites including MLB; the doc says to treat `order_id` as confidential and never expose it publicly [S] (https://global-selling.mercadolibre.com/devsite/product-reviews). A third party says only the first ~15 reviews come back per request without pagination [T].
- **Token lifecycle:** OAuth authorization-code flow; refresh tokens rotate (single use) [U]. Design consequence: the pipeline must **persist the newest refresh token** after each run (e.g., Cloudflare KV, or update a GitHub secret through the API with a fine-scoped token). If the chain breaks, a human re-authorises once.

**Practical approach:** find candidate products with Anthropic `web_search` (it returns public ML product URLs with citations), extract the `MLB…` item or catalog ID from the URL, then call `/items/{id}` (price, title, permalink, pictures, condition, seller) and `/reviews/item/{id}` (rating average and count) with the app token.

### 2.2 Rate limits

- No published default requests-per-minute number. Limits apply mainly **per Client ID (application) and per endpoint**, some per site; 429 means a temporary block; use exponential backoff with jitter; request more quota with evidence via the commercial integrations team [S] (https://developers.mercadolivre.com.br/en_us/rate-limit-429-error, https://developers.mercadolibre.com.ar/en_us/faq-frequently-asked-questions).
- Our volume (a few hundred items per day) is tiny; batch with multiget (`/items?ids=...`) where available [U].

### 2.3 Terms on reusing content (developer terms)

- The developer terms define "Conteúdo do Mercado Livre" as including third-party-generated information, which remains the responsibility of whoever generated it; ML may limit API calls at its discretion and monitor usage; the licence can be revoked [S] (https://developers.mercadolivre.com.br/pt_br/termos-e-condicoes; English: https://developers.mercadolibre.com.ar/en_us/mercado-libre-developer-terms-and-conditions). The page version found may be old.
- I did **not** find a clause specifically licensing republication of review text. Safe pattern: show **numbers** (average, count, with date and link), write **our own summary** of recurring praise/complaints, quote at most a short excerpt with attribution, never show reviewer names or order data.

### 2.4 Mercado Livre Afiliados: how links are generated

- Official programme page: https://www.mercadolivre.com.br/l/afiliados-home [S]. Links can be generated for **new products from sellers with green reputation** (official page; one third-party says yellow too) [S]/[T]. Commissions vary by category (reported 1% to 16%) [T]. Paid search ads on Google/Bing pointing to affiliate links are prohibited; organic SEO allowed [T].
- **Generation:** the **link builder in the affiliate area** produces short `meli.la` links carrying the `matt_tool` and `matt_word` parameters; reported to work only on desktop and only for approved accounts [T] (https://grupozap.online/afiliados/mercado-livre).
- **Programmatic generation:** most sources say there is **no official affiliate API** [T] (https://botdoafiliado.com/blog/api-de-afiliados-do-mercado-livre/). Tools that do it automate the logged-in browser session or reuse session cookies (e.g., https://github.com/Afilimax/mercado-livre-provider) [T]. That likely breaches ML terms and risks account blocks. **Do not automate the session.**
- **Plan:** the pipeline writes a weekly `links-needed.csv` (product URLs lacking affiliate links); the owner pastes them into the link builder (it is reported to accept several URLs at once [U]) and drops the result back. Until a link exists, the page shows a plain (non-affiliate) ML link or hides that offer.

### 2.5 What we may display (ML)

Title/specs (facts, own words), price from the API with timestamp and "sujeito a alteração", average rating + count with "no Mercado Livre em DD/MM" and link, our summary of reviews. Images: ML picture URLs belong to sellers; prefer our own or manufacturer images, or hotlink API URLs without re-hosting [U].

---

## 3. Magalu, Shopee, AliExpress, Awin, Lomadee

### 3.1 Magalu (Parceiro Magalu / Magazine Você)

- Free programme; the partner gets a virtual store (domain `magazinevoce.com.br`), picks products, generates personal links in the **Parceiro Magalu app or partner web panel**; tiered commission levels [T] (https://www.divulganinja.com.br/blog/parceiro-magalu-o-que-e-como-funciona-2026, https://www.mobills.com.br/blog/ganhar-dinheiro/influenciador-magalu/).
- **No official public API for affiliates found**; link generation is app/panel-based [T] (https://www.divulganinja.com.br/blog/como-gerar-link-afiliado-magazine-luiza-2026). Whether Magalu appears on Awin Brasil: **not confirmed** [T].
- **Display:** no data licence found, so show name/specs in own words and a link only; no Magalu prices, ratings or images unless obtained through a feed whose terms allow it.
- **Plan:** same weekly human link batch as ML, or defer Magalu to phase 2.

### 3.2 Shopee Afiliados (Open API, GraphQL)

- Brazil endpoint used by several independent projects: `https://open-api.affiliate.shopee.com.br/graphql` [T] (https://github.com/bcat95/shopee-aff, https://www.nuget.org/packages/Shopee.Affiliate/0.2.0).
- Queries: **`productOfferV2`** (filters: keyword, productCatId, itemId, sortType, page, limit; returns offer data including price, commission, image, offer link), **`generateShortLink(input:{originUrl, subIds})`** returning a tracked short link, up to 5 subIds [T].
- Auth: App ID + Secret from the **Open API** section of the affiliate dashboard after approval; signature reported as `SHA256(appId + timestamp + payload + secret)` with Unix-seconds timestamp [T] (https://apify.com/viralanalyzer/shopee-affiliate-products). Rate-limit error code 10030 reported; no official quota found [T].
- **No sales threshold reported**; affiliate approval reported as manual, 5–15 days [T].
- **This is the most automation-friendly store today**: product discovery + price + image + link generation, all by API. Caveat: product quality varies; for a Wirecutter-style site, use Shopee mainly for official brand stores ("Shopee Mall") [U].

### 3.3 AliExpress affiliate API

- App Key + App Secret from the AliExpress Open Platform console after requesting Affiliates API access via the affiliate portal (portals.aliexpress.com) [T] (https://botize.com/en/api-credentials/aliexpress_associates). Method names `aliexpress.affiliate.product.query`, `aliexpress.affiliate.link.generate`, `aliexpress.affiliate.hotproduct.query` are from background knowledge [U]. Commissions are paid/reported in USD converted to BRL [T].
- Low fit for a trust-first review site (shipping times, import taxes since 2024 "Remessa Conforme" rules [U]). Keep for a later "achados baratos" section at most.

### 3.4 Awin (Brazil)

- Awin provides **product data feeds** from advertisers (name, description, price, image, deep link), downloadable as CSV/XML through **Create-a-Feed**, combinable across advertisers [S] (https://success.awin.com/s/article/What-is-a-Product-Data-Feed?language=pt_BR, https://help.awin.com/developers/docs/product-feed-publisher, https://www.awin.com/br/marketing-de-afiliacao/aproveitando-as-ferramentas-awin).
- **Which Brazilian stores have feeds:** not verifiable from outside the publisher UI. Third-party directories list ~296 Awin advertisers usable from Brazil and name Samsung, Nike, Casas Bahia and Centauro [T] (https://proafiliados.com/lojas/awin). Magalu: unconfirmed. **Action:** after sign-up, filter the Advertiser Directory by "product feed available" and record the list in `content/stores.json`.
- Each advertiser must accept us individually. Feeds are licensed for promoting that advertiser; still show timestamp and disclaimer on prices.

### 3.5 Lomadee

- Official API docs exist: REST API for campaigns, brands, orders; API keys provisioned via the dashboard, sent as `x-api-key`, **scoped** (missing scope = 403); page limits 20–100; `GET /affiliate/products` accepts `limit` 1–100 [S] (https://docs.lomadee.com.br/api-reference/introduction). A link shortener (`lmdee.link`) with scope `shortener:write` is reported [T].
- 300+ Brazilian brands, accepts CPF, Pix payouts [T] (https://ligadosafiliados.com.br/programas/lomadee). The product catalogue endpoint may be limited to some affiliate organisations [T].

### 3.6 Summary: programmatic capability per store

| Store / network | Product data by API | Affiliate link by API | Needs sales history? |
|---|---|---|---|
| Amazon BR | Creators API only | Build `?tag=` URL (no API needed) | **Yes**: 10 sales / 30 days [S] |
| Mercado Livre | `/items`, `/reviews/item` with token; search blocked [S/T] | **No** (portal link builder) [T] | No |
| Magalu | No public API found [T] | **No** (app/panel) [T] | No |
| Shopee | `productOfferV2` [T] | `generateShortLink` [T] | No (approval only) |
| AliExpress | Affiliate product query [T/U] | Link generate [T/U] | No (app approval) |
| Awin advertisers | Product feeds (CSV/XML) [S] | Deep-link builder / API [U] | No (per-advertiser approval) |
| Lomadee brands | Products endpoint (may be restricted) [S/T] | Shortener scope [T] | No |

---

## 4. Other aggregation inputs

### 4.1 YouTube Data API v3 [U]
- Default quota **10,000 units/day** per Google Cloud project; `search.list` costs **100 units**, `videos.list` and `commentThreads.list` 1 unit; quota increases by application. Docs: https://developers.google.com/youtube/v3/determine_quota_cost.
- **Transcripts:** `captions.download` requires OAuth and works only for captions the authorised account may edit (in practice, the video owner); there is no official way to fetch third-party transcripts. Scraping YouTube's timed-text endpoints breaches the YouTube Terms. Docs: https://developers.google.com/youtube/v3/docs/captions/download.
- **Developer Policies** (https://developers.google.com/youtube/terms/developer-policies): stored API data must be refreshed or deleted within a set period (30 days for most non-authorised data, from memory); verify any AI-related clauses.
- **Use:** discover Brazilian review videos (search, ~50 searches/day fits the quota), store video ID/title/channel/date, embed with the official player and link. Summarise from the title/description and our own viewing notes only, no transcripts.

### 4.2 Reddit [U]
- Data API Terms (https://redditinc.com/policies/data-api-terms) and Developer Terms: free tier for non-commercial use (100 queries/minute per OAuth client), commercial use needs a separate agreement; using Reddit content to train ML models requires permission. In late 2025 Reddit moved new API access to pre-approval and has sued several scrapers and AI companies (including Anthropic, June 2025, per news coverage).
- **Use:** none in the autonomous pipeline. Set `blocked_domains: ["reddit.com"]` on the Anthropic tools by default. Brazilian Reddit is small for appliance reviews anyway.

### 4.3 Google Shopping / Merchant data [U]
- No legal API to read Google Shopping offers across merchants. Content API for Shopping / Merchant API serve only a merchant's **own** catalogue (Content API is being replaced by Merchant API in 2026). Scraping Google results breaches Google's terms (Google sued SerpApi in late 2025, per news coverage).
- **Use:** none. Anthropic `web_search` is our licensed search channel.

### 4.4 Reclame Aqui [U]
- No public third-party API (its APIs serve companies managing their own complaints). Terms of use restrict reproduction of site content.
- **Use (factual, linked, dated):** per-brand reputation score and label ("RA1000", "Bom") with link and date, collected by the research agent via `web_search`/`web_fetch` (if `robots.txt` allows; the Anthropic fetcher honours robots.txt [V]). Describe complaint *patterns* in our own words; never copy complaint text or names.

### 4.5 PROTESTE [U]
- Test results are mainly member content; PROTESTE (Euroconsumers group) historically prohibits use of its name, seals ("Escolha Certa", "Melhor do Teste") and results for commercial or advertising purposes without a licence. An affiliate page is a commercial context.
- **Use:** at most a one-line factual mention of a **publicly released** result with link, no seal/logo, no score tables, and only after reading their current terms (https://www.proteste.org.br). The current schema's `expert[] { outlet: "Proteste" }` example should be treated as high-risk until checked. Similar "no commercial use" rules exist for Consumer Reports (US) [U].

### 4.6 Zoom / Buscapé [U]
- Price-comparison sites (same group). No public API known; terms prohibit scraping. **Use:** research agent may consult public pages for sanity checks on price history; do not republish their charts or data.

### 4.7 Published lab tests and reviews (Wirecutter, RTINGS, Tecnoblog, Canaltech, INMETRO) [U]
Measurements and verdicts as **facts** with attribution and link are fine; their text and tables are protected. Write "Nos testes do RTINGS, o modelo X ficou em Y dB (link)", never paste paragraphs. INMETRO data (energy labels, certification) is public administrative data and the strongest Brazil-specific objective source; official acts are excluded from copyright (Lei 9.610 art. 8 IV) [U].

---

## 5. Brazilian law on scraping and reusing reviews

All statutory quotes below are from memory **[U]**: confirm the wording at planalto.gov.br before quoting publicly. This is engineering guidance, not legal advice; a lawyer's one-off review of the methodology page is worth it once revenue starts.

### 5.1 Copyright (Lei 9.610/98)
- **Art. 7**: protects creative works fixed in any medium. A customer review or a lab write-up is a literary work if it has minimal originality.
- **Art. 8**: not protected: ideas, methods, systems; "as informações de uso comum"; isolated names and titles; official texts. **Prices, specs, ratings and counts are information, not works.**
- **Art. 46, III**: permitted without authorisation: "a citação em livros, jornais, revistas ou qualquer outro meio de comunicação, de passagens de qualquer obra, para fins de estudo, crítica ou polêmica, na medida justificada para o fim a atingir, indicando-se o nome do autor e a origem da obra."
- **Art. 46, VIII**: reproduction of **small excerpts** when it is not the main purpose of the new work and does not harm normal exploitation of the original.
- **Art. 47**: "São livres as paráfrases e paródias que não forem verdadeiras reproduções da obra originária nem lhe implicarem descrédito." Our own-words synthesis of what reviewers say is the core legal basis of an aggregator.
- **Art. 29**: everything else needs prior express authorisation.

### 5.2 Databases
- **Art. 7, XIII and §2**: databases are protected only when their *selection, organisation or arrangement* is an intellectual creation, and the protection "não abarca os dados ou materiais em si mesmos."
- **Art. 87**: the owner controls reproduction and distribution of the database's *structure/form of expression*.
- Brazil has **no EU-style sui generis database right**. Extracting a handful of facts per product is lawful under copyright; systematically copying a store's whole review corpus or a reviewer site's tables is not.

### 5.3 Unfair competition
- **Lei 9.279/96 (LPI) art. 195** (e.g., III, diverting clientele by fraudulent means) and the doctrine of *concorrência parasitária* can reach wholesale copying of a competitor's content even where copyright does not. Stay far from it: no mirrored text, no mirrored tables, no confusing branding.

### 5.4 Terms of service and scraping
- Clickwrap terms (accepted when opening an API/affiliate account) are binding contracts; adhesion contracts are read in favour of the adhering party (Código Civil arts. 423–424), but breach still gets accounts closed. Browsewrap terms on public pages are weaker but still relevant evidence of bad faith.
- I know of no settled STJ precedent on scraping public product pages. **Practical rule:** use official APIs and feeds where they exist; for everything else use the Anthropic fetcher (honours `robots.txt` [V]) at low volume, summarise, cite, link.

### 5.5 LGPD (Lei 13.709/18) and user-generated content
- Reviewer names, usernames, photos and anything identifying are personal data.
- **Art. 7 §3**: processing publicly accessible data must consider "a finalidade, a boa-fé e o interesse público que justificaram sua disponibilização"; **§4**: consent is waived for data "tornados manifestamente públicos pelo titular", with the data subject's rights preserved; **§7**: further processing for new purposes needs legitimate, specific purposes.
- **Our design avoids the issue:** we store and show **aggregates only** (average, count, recurring themes). No reviewer identities enter the repo, the prompts' outputs, or the site.
- Small processing agents have simplified duties (Resolução CD/ANPD nº 2/2022), but a privacy policy and a contact channel are still needed.

### 5.6 Consumer and advertising law
- **CDC art. 36**: advertising must be immediately identifiable as such → affiliate disclosure on every page with offers, near the buttons, not only in the footer. **CDC art. 37 §1**: misleading advertising → stale or wrong prices are a legal risk, hence timestamps and the staleness guard. CONAR's *Guia de Publicidade por Influenciadores Digitais* (2021) asks for explicit identification of paid/affiliate relationships.
- Honesty rule in `schema/guide.md` ("analisamos" vs. "testamos") matches CDC art. 37: never claim hands-on testing that did not happen.

### 5.7 The safe aggregator pattern (checklist for every agent)
1. **Numbers, not text:** store `rating`, `count`, `price`, `asOf`, `url` per source.
2. **Own words:** the agent writes syntheses ("quem comprou elogia o cesto fácil de lavar e reclama do cheiro de plástico nas primeiras semanas"), never pastes review sentences.
3. **Short, attributed quotes only** when the quote itself is the point (criticism), ≤ 1–2 sentences, author/outlet + link.
4. **Always link** to the source of every number and every expert claim (`web_search` citations give us the URL automatically [V]).
5. **No identities** of reviewers; no complaint text from Reclame Aqui.
6. **No logos/seals** of third parties (PROTESTE, Consumer Reports) without licence.
7. **Per-store display rules** from section 9 enforced in the build (`validate.mjs` should fail a guide that shows an Amazon rating, for example).

---

## 6. Hosting and automation stack (near-zero cost, public repo)

### 6.1 GitHub Pages: limits and why not to use it [V]
Source: `github/docs` → `content/pages/getting-started-with-github-pages/github-pages-limits.md` (renders at https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
- "GitHub Pages is not intended for or allowed to be used as a free web-hosting service to run your online business, e-commerce site, or any other website that is primarily directed at either facilitating commercial transactions or providing commercial software as a service (SaaS)."
- Published site ≤ 1 GB; source repo recommended ≤ 1 GB; deployments time out after 10 min; **soft** bandwidth 100 GB/month; soft 10 builds/hour (not applicable to custom Actions workflows); 429 rate limiting possible.
- An affiliate review site is arguably content rather than commerce, but its revenue *is* facilitating transactions. Not worth the risk of a takedown of the whole business. **Use Cloudflare Pages.**

### 6.2 GitHub Actions [V]
Source: `github/docs` (billing and Actions reference; renders under https://docs.github.com/en/actions and https://docs.github.com/en/billing).
- **Cost:** "The use of standard GitHub-hosted runners is free: In public repositories; For GitHub Pages; For Dependabot." Larger runners are billed even in public repos.
- Private repos are also viable: the Free plan includes **US$12/month of compute** (≈ 2,000 minutes at the standard Linux rate of US$0.006/min). Our pipeline (~20–30 min/day) fits either way, so the repo does **not** have to be public. A private repo keeps prompts and the source list away from copycats.
- **Job limits:** 6 h per job on GitHub-hosted runners; 35 days per workflow run; 20 concurrent jobs on Free.
- **Schedule reliability:** shortest interval every 5 minutes; "The `schedule` event can be delayed during periods of high loads … High load times include the start of every hour. If the load is sufficiently high enough, some queued jobs may be dropped." Scheduled workflows run only on the default branch. Time-zone-aware cron (`timezone: "America/Sao_Paulo"`) is supported on github.com.
- **Auto-disable:** "In a public repository, scheduled workflows are automatically disabled when no repository activity has occurred in 60 days." Our pipeline commits data daily, which counts as activity.
- **Hardening:** schedule at odd minutes (e.g., `17 9 * * *`), make every job idempotent, and add a watchdog: a Cloudflare Cron Trigger (5 per account on Workers Free [V]) that checks the last successful run and calls `workflow_dispatch` if a run was missed (the GitHub token sits in a Worker secret).
- **Secrets in a public repo:** keep API keys in Actions secrets, never in files; do not use `pull_request_target`; set `permissions:` minimally per workflow [U].

### 6.3 Cloudflare Pages + Workers (free) [V]
Source: `cloudflare/cloudflare-docs` (renders at https://developers.cloudflare.com/pages/platform/limits/, /workers/platform/limits/, /workers/platform/pricing/, /kv/platform/limits/, /analytics/analytics-engine/pricing/).

| Item | Free plan |
|---|---|
| Pages builds | 1 concurrent, **500/month**, 20 min timeout |
| Pages files / file size | **20,000 files**, 25 MiB per file |
| Pages custom domains | 100 per project |
| Static asset requests | "free and unlimited" |
| Workers / Pages Functions requests | **100,000/day** (reset 00:00 UTC; Error 1027 beyond) |
| CPU per request | 10 ms (network wait not counted) |
| Cron Triggers | 5 per account |
| Workers KV | 100,000 reads/day, **1,000 writes/day**, 1 GB |
| D1 (SQLite) | 10 DBs, 500 MB each, 5 GB per account |
| Analytics Engine | **100,000 data points written/day**, 10,000 read queries/day |
| Paid upgrade | Workers Paid from US$5/month |

**Affiliate redirect `/ir/` design:**
- `functions/ir/[slug].js` (Pages Function) looks up `slug → destination URL` from a JSON map bundled at build time (no KV read needed), writes one Analytics Engine data point (`slug`, store, page, country from `request.cf`), and returns `302`. Free tier covers ~100k clicks/day.
- **Amazon exception:** keep Amazon offers as direct tagged links in the HTML (transparent destination, no cloaking question; see 1.3) and count them with `navigator.sendBeacon('/c', …)` to the same Function. Use `/ir/` for ML/Magalu/Shopee/Awin/Lomadee, whose links are already shorteners.
- Do not use KV for counters (1,000 writes/day).
- Deploy from Actions with `wrangler pages deploy` (Direct Upload). Whether Direct Upload deployments count against the 500 builds/month: **not verified** [U]; at 1–4 deploys/day we are under 500 either way.

### 6.4 Domain (.com.br at registro.br) [U]
- About **R$ 40/year** for `.com.br`; titular needs a CPF or CNPJ; registro.br is the only registrar for `.br`. https://registro.br/ajuda/
- Point nameservers to Cloudflare DNS (free) and attach the domain to the Pages project.

### 6.5 Analytics and LGPD cookie implications
- **Cloudflare Web Analytics** [V]: free; "Cloudflare Web Analytics does not collect or use your visitors' personal data"; free plan has 0 rules (snippet on all subdomains); soft limit of 10 non-proxied sites per account. **Recommended** (zero cost, cookieless, same vendor).
- **GoatCounter** [V] (from the official repo): hosted service "currently offered for free for reasonable public usage. Running your personal website or small-to-medium business on it is fine, but sending millions of pageviews/day isn't"; cookieless unique visits via a non-identifiable hash; self-hostable without restrictions. Good second option if we want per-page referrer data in an open dashboard.
- **Plausible** [U]: cookieless, paid hosted plans (from ~US$9/month), self-hostable Community Edition.
- **LGPD/cookies** [U]: ANPD's *Guia Orientativo: Cookies e Proteção de Dados Pessoais* (2022) expects consent for non-essential cookies that process personal data. With cookieless analytics and no ad trackers, **we set no cookies**, so no consent banner is required; we still need a privacy policy explaining analytics, the click log (aggregated, no IP stored), newsletter, and that **stores set their own cookies after the click**. Avoid Google Analytics / Meta Pixel unless we add a proper consent manager.

### 6.6 Newsletter tools with free tiers usable from Brazil [U]

| Tool | Free tier (verify) | API on free tier | Notes |
|---|---|---|---|
| Buttondown | up to 100 subscribers | Yes | Markdown-native, developer-friendly, simplest to drive from Actions |
| MailerLite | historically 1,000 subs / 12,000 emails/month (reported reduced in 2025) | Yes | Good automations, Portuguese UI |
| Brevo | 300 emails/day, large contact allowance | Yes (transactional + campaigns) | Strong deliverability in Brazil, PT-BR UI |
| beehiiv | up to 2,500 subscribers | Limited on free; post-creation API on top plans | Growth features; less pipeline-friendly |
| Kit (ConvertKit) | up to 10,000 subscribers (newsletter plan) | Yes | Generous free list size |

**Recommendation:** Brevo (free, API, PT-BR, high daily sends covers a weekly digest up to ~2,000 subscribers if spread over days) or Buttondown (cleanest API; pay when past 100). Use double opt-in (LGPD consent evidence) and authenticate the sending domain (SPF/DKIM/DMARC). Newsletter links go to **our pages**, not directly to Amazon (see 1.3).

### 6.7 Telegram and WhatsApp
- **Telegram Bot API** [U]: free. Create the bot with @BotFather, make it an admin of a public channel, post with `sendMessage` / `sendPhoto` using `chat_id: "@canal"`. Message text ≤ 4,096 chars, photo caption ≤ 1,024. Bots FAQ guidance: about 1 message/second per chat, 20 messages/minute per group, ~30 messages/second overall. https://core.telegram.org/bots/api, https://core.telegram.org/bots/faq. **Fully automatable from Actions.**
- **WhatsApp Channels** [U]: no official API for posting to Channels; the WhatsApp Business Platform (Cloud API) covers business-to-user messaging, not Channels. Unofficial libraries (whatsapp-web.js, Baileys) automate a phone session and breach WhatsApp's terms (ban risk). **Workflow:** the pipeline sends the owner a ready-made daily "post kit" (text + image + our links) via the Telegram bot to a private chat; the owner forwards/pastes it into the WhatsApp Channel (about 2 minutes/day). Skip WhatsApp until the Telegram channel proves demand.

---

## 7. Anthropic API: research with citations from GitHub Actions [V]

Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool, https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool, https://platform.claude.com/docs/en/about-claude/pricing (all read 2026-12-20).

### 7.1 Web search tool
- **Versions:** `web_search_20250305` (basic), `web_search_20260209` (adds **dynamic filtering**: Claude writes code that filters results before they enter context), `web_search_20260318` (adds `response_inclusion`). Dynamic filtering needs Claude 4.6+ models; it runs through code execution that the API provisions automatically, with no extra charge for that code execution.
- **Parameters:** `max_uses`, `allowed_domains` **or** `blocked_domains` (not both; 400 otherwise), `user_location` (`type: "approximate"`, `city`, `region`, `country` ISO-3166 alpha-2, `timezone`; an unsupported country code returns 400, so test `"BR"`), `allowed_callers`, `response_inclusion`.
- **Citations** are always on: each `web_search_result_location` has `url`, `title`, `cited_text` (≤ 150 chars), `encrypted_index`. The docs add: "When displaying API outputs directly to end users, citations must be included to the original source." Our guides always link sources, which satisfies this.
- **Pricing:** **US$10 per 1,000 searches** plus tokens for result content; failed searches are not billed; same price in the Batch API (Batch throttles web search per organisation).
- Errors come back inside a 200 response (`too_many_requests`, `max_uses_exceeded`, `query_too_long`, `unavailable`, …). Long turns may end with `stop_reason: "pause_turn"`: resend the assistant message to continue.
- An organisation admin can disable web search in the Console; then requests fail with 400.

### 7.2 Web fetch tool
- **Versions:** `web_fetch_20250910` (basic), `web_fetch_20260209` (dynamic filtering), `web_fetch_20260309` (adds `use_cache`), `web_fetch_20260318` (adds `response_inclusion`).
- **Parameters:** `max_uses`, `allowed_domains`/`blocked_domains`, `url_sources`, `citations: {enabled: true}` (off by default), `max_content_tokens`, `use_cache`.
- **Constraints that shape the pipeline:**
  - Claude can fetch **only URLs that already appeared in the conversation** (user message, client tool result, or earlier search/fetch results). So: either search first, or pass the URL list in the user message.
  - Refuses URLs blocked by `robots.txt` and private addresses (`url_not_allowed`): a built-in politeness/compliance signal.
  - **No JavaScript rendering.** Many store pages are JS-heavy, which is one more reason to take store data from APIs/feeds, not fetches.
  - Results can be cached; set `use_cache: false` when freshness matters.
- **Pricing:** **no additional charge** beyond tokens (~2,500 tokens for a 10 kB page).

### 7.3 Models and prices (per million tokens)

| Model | ID | Input | Output | Batch in/out | Cache hit |
|---|---|---|---|---|---|
| Claude Opus 5.5 | `claude-opus-5-5` | $4 | $20 | $2 / $10 | $0.20 |
| Claude Sonnet 5.5 | `claude-sonnet-5-5` | $2 | $10 | $1 / $5 | $0.10 |
| Claude Haiku 5.5 (prompts ≤ 100k) | `claude-haiku-5-5` | $0.10 | $0.50 | $0.05 / $0.25 | $0.01 |

There is no free tier; minimum credit purchase US$5 [V].

### 7.4 Request shape (Python SDK; fields exactly as documented)

```python
import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY from the Actions secret

response = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=16000,
    messages=[{"role": "user", "content": RESEARCH_PROMPT_PT_BR}],
    tools=[
        {
            "type": "web_search_20260318",
            "name": "web_search",
            "max_uses": 20,
            "blocked_domains": ["reddit.com"],
            "user_location": {"type": "approximate", "country": "BR",
                              "timezone": "America/Sao_Paulo"},
        },
        {
            "type": "web_fetch_20260318",
            "name": "web_fetch",
            "max_uses": 25,
            "citations": {"enabled": True},
            "max_content_tokens": 20000,
        },
    ],
)
# Loop while response.stop_reason == "pause_turn" (resend the assistant content unchanged).
# Read response.usage.server_tool_use.web_search_requests for cost tracking.
```

Notes for the implementer: on Claude Opus 5.5 effort defaults to `medium`; set `output_config={"effort": "high"}` for guide research. Also enable server-side refusal fallbacks (beta `server-side-fallback-2026-07-01`, `fallbacks: "default"`) and write the final guide JSON with structured outputs (`output_config.format`) so `validate.mjs` always receives valid JSON. Read the current SDK docs before coding these two features.

### 7.5 Cost estimate (assumptions stated)
- **New guide** (research + draft): ~20 searches (US$0.20) + ~150k input tokens after dynamic filtering + ~15k output → **≈ US$1.10 on Opus 5.5**, ≈ US$0.55 on Sonnet 5.5.
- **Monthly refresh of an existing guide** (lighter pass, ~8 searches): ≈ US$0.40 on Opus 5.5; ≈ US$0.20 via Batch.
- **Daily deals copy** (Haiku 5.5): cents per month.
- **Example month:** 30 new guides + 100 refreshes + daily deals ≈ **US$75 on Opus 5.5** (≈ US$40 using Batch for refreshes); roughly half on Sonnet 5.5. Model choice is the owner's call; quality of the writing is the product, so start on Opus 5.5 and measure. Set a monthly spend limit in the Console.

### 7.6 Why GitHub Actions + Messages API (and when to switch)
Actions gives free compute with native repo write access, and the pipeline is mostly deterministic code (fetch APIs → compute → call Claude for research/writing → validate → commit → deploy). **Claude Managed Agents** with scheduled deployments is the upgrade path if research sessions become long and multi-step (billed tokens + US$0.08 per session-hour [V]); it needs GitHub credentials in a vault to push results.

---

## 8. Recommended architecture

```
                        ┌───────────────────────────── GitHub repo (content + code) ─────────────────────────────┐
                        │  content/guides/*.json   content/offers/*.json   content/deals/*.json   pipeline/*.py   │
                        └───────────▲───────────────────────────▲─────────────────────────────▲──────────────────┘
                                    │ commit                    │ commit                      │ commit
  ┌─────────────────────────────────┴───────┐   ┌───────────────┴──────────────┐   ┌──────────┴───────────────────┐
  │ WF-1  research.yml  (weekly + manual)    │   │ WF-2  prices.yml (daily 06:17)│   │ WF-3  deals.yml (daily 09:23) │
  │ pick next category from backlog          │   │ ML /items + /reviews/item     │   │ Shopee productOfferV2,        │
  │ Claude Opus 5.5 + web_search/web_fetch   │   │ Shopee productOfferV2         │   │ ML items, Awin/Lomadee feeds  │
  │  → sources, lab results, consensus       │   │ Awin/Lomadee feeds            │   │ price drop vs 30-day median   │
  │  → guide JSON (structured output)        │   │ Amazon Creators API (later)   │   │ Haiku 5.5 writes short copy   │
  │ validate.mjs (display-rule checks)       │   │ write asOf timestamps         │   │ → deals JSON, Telegram post,  │
  │ open PR or commit to main                │   │ links-needed.csv for ML/Magalu│   │   WhatsApp "post kit" to owner│
  └──────────────────────────────────────────┘   └──────────────────────────────┘   └──────────────────────────────┘
                                    │                           │                             │
                                    └──────────────┬────────────┴─────────────────────────────┘
                                                   ▼
                                    WF-4  build-deploy.yml (on push to main)
                                    node build → static HTML → wrangler pages deploy
                                                   │
                                                   ▼
          ┌──────────────────────────── Cloudflare (free) ───────────────────────────────┐
          │ Pages: static site on www.<marca>.com.br (unlimited static requests)         │
          │ Pages Function /ir/<slug> → 302 to affiliate URL + Analytics Engine datapoint │
          │ Pages Function /c  ← sendBeacon for direct Amazon links                      │
          │ Web Analytics (cookieless)                                                   │
          │ Cron Trigger watchdog → GitHub workflow_dispatch if a scheduled run was missed│
          │ KV: Mercado Livre rotating refresh token (one write per run)                  │
          └──────────────────────────────────────────────────────────────────────────────┘
                                                   │
                     WF-5 weekly-digest.yml: Brevo/Buttondown API newsletter (links to our pages)
                     WF-6 monthly-report.yml: clicks per guide/store from Analytics Engine SQL API,
                          API spend, stale prices, broken links → issue for the owner
```

Design rules: every workflow idempotent; data commits are small JSON diffs (they keep the scheduled workflows alive); the build never shows a number without `asOf` and `url`; the client-side staleness guard hides prices past their limit; `validate.mjs` enforces section 9.

---

## 9. What we may display, per store

| Source | Name / specs | Price | Star rating / count | Review text | Product images | Link format | Data channel |
|---|---|---|---|---|---|---|---|
| **Amazon BR, no API** (today) | Yes, own words | **No** | **No** | **No** | **No** (own/press photos only) | `amazon.com.br/dp/ASIN?tag=…-20` or `amzn.to/…` (direct, not via `/ir/`) | none |
| **Amazon BR, Creators API** (after 10 sales/30 d) | Yes | Yes: API only, ≤ 24 h old, date/time + disclaimer | Only if API returns it and licence allows (unverified) | No | API image URL hotlinked; URL cached ≤ 24 h; never re-hosted | same | Creators API |
| **Mercado Livre** | Yes | Yes from API, with `asOf` + "sujeito a alteração" | Average + count, dated, linked | Own summary; ≤ 1–2 sentence quotes; no names | Prefer own/press; hotlink API URL at most | `meli.la/…` from portal, via `/ir/` | `/items`, `/reviews/item` (token) |
| **Magalu** | Yes | No (no licensed data channel found) | No | No | No | Partner-store link from app/panel, via `/ir/` | none |
| **Shopee** | Yes | Yes from `productOfferV2`, dated | API rating field, dated | No | API `imageUrl` hotlinked | `generateShortLink` result, via `/ir/` | Open API (GraphQL) |
| **AliExpress** | Yes | Yes from API, dated | If API provides | No | API image | `link.generate`, via `/ir/` | Affiliate API |
| **Awin advertisers** | Yes | Yes from feed, dated | Only if feed includes it | No | Feed image | Awin deep link, via `/ir/` | Product feed |
| **Lomadee brands** | Yes | Yes from API/feed, dated | If provided | No | If provided | `lmdee.link`, via `/ir/` | Lomadee API |
| **Reclame Aqui** | n/a | n/a | Brand score + label, dated, linked | No complaint text | No logos | Plain link | Research agent |
| **PROTESTE / Consumer Reports** | n/a | n/a | No scores or seals without licence | No | No | Plain link at most | Manual review only |
| **YouTube** | n/a | n/a | n/a | Own summary of the video | Official embed only | Embed / link | Data API (search, videos) |
| **Lab/press reviews** (RTINGS, Tecnoblog…) | n/a | n/a | Measurements/verdicts as facts with attribution | Own words; short quotes only | No | Plain link | Research agent |
| **Reddit** | n/a | n/a | n/a | No | No | No | Blocked |

---

## 10. Human involvement

### Once (setup; roughly one afternoon plus approval waits)
1. **Anthropic Console:** account, API key, US$5+ credits, monthly spend limit, confirm web search/fetch enabled for the organisation.
2. **GitHub:** repo, Actions secrets (Anthropic, ML, Shopee, Awin, Lomadee, Telegram, newsletter, Cloudflare tokens).
3. **Cloudflare:** account, Pages project, API token for `wrangler`, Analytics Engine dataset, Web Analytics site, Cron Trigger watchdog with a GitHub token secret.
4. **registro.br:** buy the `.com.br` with a CPF/CNPJ; set nameservers to Cloudflare.
5. **Amazon Associados BR:** sign up, declare the site and channels (site, Telegram, newsletter), copy the tracking ID; later, after 10 sales in 30 days, the **primary account holder** registers for the Creators API and adds the credentials.
6. **Mercado Livre:** Afiliados sign-up; ML Developers app (client ID/secret, redirect URI); one OAuth consent to mint the first refresh token.
7. **Shopee Afiliados:** sign-up (manual review, days); copy App ID/Secret from the Open API section.
8. **Parceiro Magalu:** sign-up (optional, phase 2).
9. **Awin and Lomadee:** publisher sign-ups; apply to advertisers; generate Lomadee API key with needed scopes.
10. **Telegram:** create bot (@BotFather), create channel, add the bot as admin. **WhatsApp Channel:** create it (optional).
11. **Newsletter:** Brevo or Buttondown account, sender-domain DNS (SPF/DKIM/DMARC), double opt-in form.
12. **Google Search Console + Bing Webmaster:** DNS verification, submit sitemap.
13. **Google Cloud:** project + YouTube Data API key.
14. **Legal pages:** privacy policy, affiliate disclosure, methodology page ("como avaliamos"); one review by a lawyer when revenue starts.
15. **Payout/tax setup** in each programme (CPF/CNPJ, bank/Pix).

### Recurring, light (target < 30 min/week)
- **Weekly:** paste `links-needed.csv` into the ML (and Magalu) link builders and commit the result (~10 min), until an official API exists.
- **Daily, optional:** forward the WhatsApp post kit (~2 min).
- **Monthly:** read the auto-generated report issue (clicks, revenue, spend, stale data), answer any store/rights-holder emails, reconcile payouts.
- **When re-auth breaks:** re-consent ML OAuth if the refresh-token chain fails (rare).
- **Optional, the growth lever:** hands-on testing and photos (sets `melissa.tested`), which no competitor's automation can copy.

### Never (fully automated)
Category research, source gathering with citations, guide drafting and validation, price/rating refresh, staleness hiding, Shopee/Awin/Lomadee link generation, daily deal detection and copy, Telegram posting, newsletter sending, build and deploy, broken-link checks, sitemap, click analytics, cost tracking, watchdog re-runs.

---

## 11. Open questions and verification queue (re-check before relying)

1. Read the **Amazon.com.br Operating Agreement and Program Policies** in full (prices, ratings, images, e-mail/private-message rule, exact disclosure sentence, whether Telegram/WhatsApp channels are allowed "Sites"). Blocked host this session.
2. Creators API: does it return **customer ratings** for BR, and under what licence? Exact PA-API retirement date (for the record).
3. Mercado Livre: official status of `/sites/MLB/search`; current developer-terms clause on review content; affiliate programme terms (price display, channels); refresh-token lifetime; any official affiliate link API.
4. Shopee BR Open API: official docs, quota, signature format, programme terms on displaying price/rating/images.
5. Awin: list of Brazilian advertisers with product feeds (from inside the UI); is Magalu there?
6. Lomadee: access to `GET /affiliate/products` for a new CPF account.
7. YouTube Developer Policies: storage period and any AI-related restrictions; Reddit current API access rules.
8. PROTESTE and Reclame Aqui terms of use on citation in commercial pages.
9. Newsletter free-tier limits (MailerLite, Brevo, Buttondown, beehiiv, Kit) as of 2026-12.
10. registro.br current price and CPF eligibility for `.com.br`; Telegram Bot API limits.
11. Whether Cloudflare Pages Direct Upload deployments count toward the 500 builds/month.
12. Anthropic `user_location.country = "BR"` accepted (test call).
13. Statutory wording (Lei 9.610 arts. 7, 8, 29, 46, 47, 87; LGPD art. 7; CDC arts. 36–37; LPI art. 195) at planalto.gov.br.
14. Brazil AI bill (PL 2338/2023) status and any disclosure duty for AI-written content.

---

## Sources

**Read in full this session [V]**
- Anthropic, Web search tool: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool
- Anthropic, Web fetch tool: https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool
- Anthropic, Pricing: https://platform.claude.com/docs/en/about-claude/pricing
- GitHub Pages limits (source `github/docs/content/pages/getting-started-with-github-pages/github-pages-limits.md`): https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- GitHub Actions limits (`content/actions/reference/limits.md`): https://docs.github.com/en/actions/reference/limits
- GitHub Actions `schedule` event (`content/actions/reference/workflows-and-actions/events-that-trigger-workflows.md`, reusables `schedule-delay`, `actions-scheduled-workflow-example`): https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule
- GitHub Actions billing (`content/billing/concepts/product-billing/github-actions.md`, reusables `actions-included-quotas`, `compute-allowance-model`): https://docs.github.com/en/billing/concepts/product-billing/github-actions
- Cloudflare Pages limits (`cloudflare-docs/src/content/docs/pages/platform/limits.mdx`): https://developers.cloudflare.com/pages/platform/limits/
- Cloudflare Workers limits and pricing: https://developers.cloudflare.com/workers/platform/limits/, https://developers.cloudflare.com/workers/platform/pricing/
- Cloudflare KV limits: https://developers.cloudflare.com/kv/platform/limits/ ; D1 limits: https://developers.cloudflare.com/d1/platform/limits/
- Workers Analytics Engine pricing/limits: https://developers.cloudflare.com/analytics/analytics-engine/pricing/
- Cloudflare Web Analytics (about, limits, FAQ): https://developers.cloudflare.com/web-analytics/
- GoatCounter (official repo README and site template): https://github.com/arp242/goatcounter

**Official pages via search summary [S]**
- Amazon Creators API: https://affiliate-program.amazon.com/creatorsapi/docs/ ; deprecation: https://affiliate-program.amazon.com/creatorsapi/docs/en-us/paapiv5-deprecation ; rates: https://affiliate-program.amazon.com/creatorsapi/docs/en-us/concepts/api-rates ; Brazil locale: https://affiliate-program.amazon.com/creatorsapi/docs/en-us/locale-reference/brazil ; headers: https://affiliate-program.amazon.com/creatorsapi/docs/en-us/concepts/common-request-headers-and-parameters ; registration: https://affiliate-program.amazon.com/creatorsapi/docs/en-us/onboarding/register-for-creators-api
- Amazon Associates Program Policies: https://affiliate-program.amazon.com/help/operating/policies ; Participation Requirements: https://affiliate-program.amazon.com/help/operating/participation/ ; Linking: https://affiliate-program.amazon.com/gp/associates/help/operating/linking/ ; Brazil: https://associados.amazon.com.br/help/operating/policies
- Mercado Livre auth: https://developers.mercadolivre.com.br/pt_br/autenticacao-e-autorizacao ; tokens: https://developers.mercadolivre.com.br/pt_br/gestao-de-identidades-e-acessos-oauth-e-tokens ; items: https://developers.mercadolivre.com.br/en_us/items-and-searches ; products search: https://developers.mercadolibre.com.ar/en_us/products-search ; reviews: https://global-selling.mercadolibre.com/devsite/product-reviews ; 429: https://developers.mercadolivre.com.br/en_us/rate-limit-429-error ; terms: https://developers.mercadolivre.com.br/pt_br/termos-e-condicoes ; affiliates: https://www.mercadolivre.com.br/l/afiliados-home
- Awin product feeds: https://success.awin.com/s/article/What-is-a-Product-Data-Feed?language=pt_BR ; https://help.awin.com/developers/docs/product-feed-publisher ; https://www.awin.com/br/marketing-de-afiliacao/aproveitando-as-ferramentas-awin
- Lomadee API: https://docs.lomadee.com.br/api-reference/introduction

**Third-party [T]** (used only where marked)
- PA-API dates: https://dev.to/th3nate/amazon-pa-api-v5-is-shutting-down-april-30-2026-here-is-what-changes-at-the-auth-layer-22ek ; https://blog.freshstore.com/amazon-creators-api-pa-api-retirement/ ; https://www.keywordrush.com/blog/amazon-creator-api-what-changed-and-how-to-switch/
- Amazon price/short-link practice: https://devdome.com/blog/amazon-price-display-rules-affiliates/ ; https://geniuslink.com/blog/using-short-links-amazon/ ; https://github.com/ltoinel/amw/issues/205
- Amazon BR acceptance: https://www.divulganinja.com.br/blog/como-se-afiliar-na-amazon-passo-a-passo-2026
- ML search 403 reports: https://www.reclameaqui.com.br/mercado-livre/erro-403-forbidden-no-endpoint-de-busca-publica-de-anuncios-da-api-do-mercado-livre_kl_Q1h2_x_sPnREJ/ ; https://github.com/RafaPato/Loja-Pato-Stuido-3d/issues/5 ; https://github.com/electrocaiorv-boop/ravz-product-hunter/pull/5
- ML affiliate links: https://botdoafiliado.com/blog/api-de-afiliados-do-mercado-livre/ ; https://grupozap.online/afiliados/mercado-livre ; https://github.com/Afilimax/mercado-livre-provider ; https://rallydevendas.com.br/blog/como-criar-link-afiliado-mercado-livre
- Magalu: https://www.divulganinja.com.br/blog/parceiro-magalu-o-que-e-como-funciona-2026 ; https://www.divulganinja.com.br/blog/como-gerar-link-afiliado-magazine-luiza-2026 ; https://www.mobills.com.br/blog/ganhar-dinheiro/influenciador-magalu/
- Shopee: https://github.com/bcat95/shopee-aff ; https://www.nuget.org/packages/Shopee.Affiliate/0.2.0 ; https://apify.com/viralanalyzer/shopee-affiliate-products ; https://ce-docs.keywordrush.com/modules/affiliate/shopee
- AliExpress: https://botize.com/en/api-credentials/aliexpress_associates
- Awin BR advertisers: https://proafiliados.com/lojas/awin ; Lomadee overview: https://ligadosafiliados.com.br/programas/lomadee

**To verify [U]** (official URLs)
- YouTube quota: https://developers.google.com/youtube/v3/determine_quota_cost ; captions.download: https://developers.google.com/youtube/v3/docs/captions/download ; policies: https://developers.google.com/youtube/terms/developer-policies
- Reddit Data API Terms: https://redditinc.com/policies/data-api-terms
- Telegram Bot API: https://core.telegram.org/bots/api ; FAQ: https://core.telegram.org/bots/faq
- registro.br: https://registro.br/ajuda/
- Laws: Lei 9.610/98 https://www.planalto.gov.br/ccivil_03/leis/l9610.htm ; LGPD https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm ; CDC https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm ; LPI https://www.planalto.gov.br/ccivil_03/leis/l9279.htm
- ANPD cookies guide: https://www.gov.br/anpd/pt-br/documentos-e-publicacoes
- PROTESTE: https://www.proteste.org.br ; Reclame Aqui terms: https://www.reclameaqui.com.br
