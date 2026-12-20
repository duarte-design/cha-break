# 06 - Plugins, skills and connectors for Pente Fino

Research date: 2026-12-20. Research only: nothing was installed, enabled or connected.

## How this was researched (and its limits)

- **Installed and enabled items** come from `ListPlugins`, `ListSkills` (183 enabled skills), the synced plugin manifest in `~/.claude/plugins/synced/.../manifest.json`, each plugin's `.mcp.json`, and the connector tools loaded in this session.
- **Candidates** come from `SearchPlugins` against the **Anthropic Directory** (`marketplace_name: anthropic-plugin-directory`), about 20 keyword searches covering every category in the brief. Every item below was returned by those searches. The display name, plugin id and publisher tier are copied from the search results.
- `SearchSkills` only searches this account's own skills, so it found nothing new. `ListConnectors` and `SearchMcpRegistry` were **not available** to this agent. Connector status is inferred from the tools loaded in this session and from plugin `.mcp.json` files.
- **Prices are mostly unverified.** The shared web-search budget ran out after two searches. Vendor sites (for example markifact.com) are blocked by this sandbox's network. A cost appears below only where a listing or vendor page states one; everything else says "not verified".
- **Plugins only help Claude sessions.** They work in interactive or scheduled Claude Code / claude.ai sessions. The GitHub Actions pipeline that calls the Claude API directly gets no plugins, so it must call vendor APIs itself (see "Gaps").
- **Network allowlist.** In this cloud sandbox, plugin MCP servers only connect if their host is allowed in the environment's network settings. Right now every bundled connector fails with `ERR_PROXY_TUNNEL ... 403` (details below).

---

## 1. Already have

### 1a. Connectors that are connected and working in this session

| Name | What it does for Pente Fino | How to use it | Status |
|---|---|---|---|
| Google Sheets | Price-history table, Melissa's test queue, affiliate revenue log; agents read and append rows | `mcp__Google_Sheets__append_values` / `get_values` from scheduled sessions | Connected |
| Google Drive | Inbox folder where Melissa drops test photos and voice notes from her phone; agents pick them up | `search_files`, `download_file_content`; read the Drive server note first: it can usually only *change* files it created | Connected |
| Google Docs / Slides | Long-form drafts Melissa can comment on; partner pitch decks | `read_doc`, `update_doc` | Connected |
| Gmail | Parse affiliate-program and payout emails, partner/PR pitches; draft (not send) replies | `search_threads`, `create_draft` | Connected |
| Google Calendar | Melissa's testing schedule (e.g., "day 30 of air fryer test"), seasonal campaign dates (Black Friday, Dia das Mães) | `create_event`, `list_events` | Connected |
| Google Cloud BigQuery | Warehouse for analytics and price history if GA4 export is linked later | `execute_sql_readonly` | Connected (no dataset for this project yet) |
| Notion | Optional editorial board / Melissa task list (the Notion *plugin* below only adds skills on top of this) | `notion-create-pages`, `notion-query-data-sources` | Connected |
| Claude Docs | Shared, commentable docs (editorial calendar, methodology page drafts) | `mcp__Claude_Docs__batch` | Connected |
| Claude Artifacts | Private live pages: KPI dashboard (traffic, clicks, commissions), Melissa's "what to test next" page | `publish_version` / `publish_files` | Connected |
| Claude Code Remote | **Scheduled tasks** (cron) that start fresh sessions, `send_later` reminders, child sessions for parallel research, environment network settings | `create_trigger` with `create_new_session_on_fire=true` for the daily/weekly agents | Connected; this is the backbone for autonomy |
| Claude Academy | Reference material on Claude features | search | Connected (not needed day to day) |
| Spotify, Booking.com, Kiwi.com, athletedata | Personal | none | Connected, not relevant |

### 1b. Plugins installed on this account (Anthropic Directory and uploads)

| Plugin (as installed) | Useful parts for Pente Fino | How to use | Status |
|---|---|---|---|
| **Marketing** (Anthropic, v1.2.0) | Skills: `marketing:seo-audit`, `marketing:draft-content`, `marketing:content-creation`, `marketing:email-sequence` (newsletter welcome series), `marketing:competitive-brief` (vs. other Brazilian guide sites), `marketing:performance-report`, `marketing:brand-review`, `marketing:campaign-plan` | Call the skills directly; they work without connectors | **Skills work. Bundled connectors are installed but failing to connect**: this session reported ahrefs, canva, hubspot, klaviyo, similarweb and supermetrics with "proxy 403, no rule allows this host". The rest of the bundle (figma, notion, slack, amplitude) is configured the same way. Each connector also needs its own vendor account. |
| **Product Management** (Anthropic) | `product-management:metrics-review`, `roadmap-update`, `sprint-planning`, `write-spec`, `competitive-brief` | Monthly business review | Skills work; bundled connectors failing (reported: amplitude, asana, atlassian, clickup, figma, fireflies) |
| **Design** (Anthropic) | `design:accessibility-review` (WCAG 2.1 AA), `design:ux-copy`, `design:design-critique`, `design:design-system` | Run on templates before launch | Skills work; bundled connectors (figma, linear, asana, atlassian, notion, intercom, slack) not usable from this sandbox |
| **website-design** (UXKIN) | `website-design:web-design-system`, `landing-page`, `web-review` | Design direction / page reviews | Skills work with no account; the UXKIN MCP is optional and "searching the library needs a UXKIN plan" (plugin README). Connection status not shown in this session. |
| **copywriting-kit** | `copywriting-kit:brand-voice` (lock Melissa's voice), `copy-proof-check` (claims vs. evidence), `copy-edit`, `copy-diagnose` | Run on guide intros and the "Sobre" page | Works (no connectors) |
| **Product Legal** | `product-legal:marketing-claims-review` (claims needing substantiation), `is-this-a-problem` | Gate for superlatives, health claims, "testado" claims | Skills work; bundled connectors not usable from this sandbox (proxy 403) |
| **Legal** | `legal:compliance-check`, `legal:legal-risk-assessment` | Affiliate disclosure and advertising-rule questions | Skills work; bundled connectors not usable from this sandbox (proxy 403) |
| **Privacy Legal** | `privacy-legal:pia-generation`, `policy-monitor`, `use-case-triage` | Privacy policy for newsletter/WhatsApp opt-ins (GDPR-style framework; adapt to LGPD with a human check) | Skills work; bundled connectors not usable from this sandbox (proxy 403) |
| **IP Legal** | `ip-legal:clearance` (first-pass trademark knockout for the brand name), `ip-legal:takedown` (when someone copies our guides), `ip-legal:oss-review` | One-off | Skills work; bundled connectors not usable from this sandbox (proxy 403) |
| **Commercial Legal** | `commercial-legal:review` | Read affiliate-program terms before joining | Skills work; bundled connectors not usable from this sandbox (proxy 403) |
| **AI Governance Legal** | `ai-governance-legal:policy-starter` | Draft the public "how we use AI" disclosure | Skills work; bundled connectors not usable from this sandbox (proxy 403) |
| Corporate / Litigation / Regulatory Legal | Little relevance now | none | Installed |
| User-uploaded skills: `learn-taste`, `apple-design`, `emil-design-eng` | Turn design corrections into rules; UI polish | Use while building templates | Enabled |
| User-uploaded skill: `side-business-legal-review` | Legal checklist for a Brazil side business's outreach and documents | Partly reusable for outreach to brands | Enabled |
| Other personal uploaded skills | Not for this business. | none | Not listed |

### 1c. Built-in Claude Code skills in this environment worth using

`deep-research` (multi-source research with citations), `skill-creator` (write and evaluate our custom skills), `claude-api` (Claude API usage inside GitHub Actions), `dataviz` (dashboard charts), `xlsx` (affiliate report exports), `chrome-browser` / `computer-use` (log into affiliate dashboards on the user's own computer), `code-review`, `security-review`, `loop`, `workflow-authoring`, `session-start-hook`.

### 1d. Tooling notes from this session

- `gh` CLI is installed, but its token is invalid in this session (`gh auth status`: "The token in GH_TOKEN is invalid"). Git push goes through the session proxy.
- This session reported 36 plugin connectors failing (30 named plus "6 more"), all with the proxy 403 "no rule or network setting allows this host". That is an environment network allowlist issue, not missing plugins. Fixing them also requires each vendor's account (for example Ahrefs and Similarweb).

---

## 2. Recommended to add: top 15, ranked

All items are in the **Anthropic Directory**. Install by searching the display name there. The plugin id is given so the right one is picked. Where the listing shows an upstream repo, it is listed for Claude Code `/plugin` installs.

| # | Display name (exact) / plugin id | Type | Job it automates for Pente Fino | Setup effort | Cost (source) | Priority |
|---|---|---|---|---|---|---|
| 1 | **SEO by Markifact** / `plugin_014B1rW3ieWqva16yybn3HXf` (partner). Pair with **Keyword Research by Markifact** / `plugin_01AMe9p8aiinTqgTpS6BuKrF` and **Google Analytics by Markifact** / `plugin_01XAYTjbJq6R6zGN9cVVbGgU` (same account). Upstream `github.com/markifact/markifact-mcp`. | Plugin + MCP | Search Console and Bing Webmaster reports, URL inspection, sitemap/URL submission (each change waits for approval), keyword volume/difficulty/intent from Keyword Planner, Semrush, Ahrefs or DataForSEO, Google Trends, live SERPs, GA4 reports. Feeds the keyword queue and the refresh agent. | Low-Medium: Markifact account + Google OAuth (vendor page says no API credentials needed) | Not verified. A third-party listing found by web search mentions a free tier and a paid "Starter" tier; check markifact.com/pricing. | **P0** |
| 2 | **Apify** / `plugin_0151j7DjM9gEr5iRHq17V8Kr` (partner). Upstream `github.com/apify/apify-claude-code-plugin`. | Plugin + MCP | Runs ready-made scraper "Actors" to collect store ratings, review counts, review text and prices from marketplace listings for the `consensus`, `complaints` and `price` fields. Core of the "aggregate reviews" engine. Check each store's terms. | Medium: Apify account + token; choose Actors per store | Not verified | **P0** |
| 3 | **beehiiv** / `plugin_01DgpTsGDRhNm3gX143ShJ4T` (partner, official). Upstream `github.com/beehiiv/agents`. | Plugin + MCP | Weekly newsletter: draft and edit posts, segments, automations (welcome series), `pre-send-check`, `performance-report`, `revenue-report`, `subscribe-form`. The only newsletter platform found with an official read-and-write MCP. | Low: beehiiv account + OAuth | Not verified | **P0** |
| 4 | **Canva** / `plugin_01XFp1QBWyxgdQtJTzQZm39Y` (partner, official). Upstream `github.com/canva-sdks/canva-skills`. | Plugin + MCP | Templated deal cards and "melhor X" carousels via `canva-autofill` and `canva-bulk-create`, `canva-resize-for-social-media` (IG feed, Stories, Pinterest), `canva-instagram-post`, `canva-thumbnail-maker`, `canva-brand-check`. Replaces the failing canva connector inside Marketing. | Low | The Canva AI Connector works on all Canva accounts including Free, **but Autofill is not on Canva Free or Pro Lite** ([Canva help](https://canva.com/help/mcp-agent-setup)). Claude connectors need a paid Claude plan ([Canva dev docs](https://www.canva.dev/docs/connect/canva-mcp-server-setup)). | **P0** |
| 5 | **Iminify** / `plugin_01Pw3oW7X6MibXnkaQFvZ3fK` | Plugin + MCP | Compresses, converts and resizes Melissa's photos, writes AI alt text and descriptive file names (`image-seo`), fixes images behind Core Web Vitals (`fix-core-web-vitals`) | Low | Not verified | **P1** |
| 6 | **TubeAlfred YouTube** / `plugin_011f91W7GrZEFZWuwzmCaKfa` | Plugin + MCP | Read-only YouTube transcripts, comments and sentiment (`youtube-transcript`, `youtube-sentiment`, `youtube-comments`), so Brazilian video reviews can be cited in the `expert` and `complaints` fields. Labels what it observed versus inferred. | Low-Medium | Not verified. Free alternative: **YouTube Transcriber** / `plugin_011nweHFb3bHq6MyN9goAytk`, "free, no API key needed" (listing). | **P1** |
| 7 | **Windsor.ai Ads and Marketing Data** / `plugin_016kuwsMDQc89V8ESFD2yev5` (partner). Upstream `github.com/windsor-ai/claude-windsor-ai-plugin`. | Plugin + MCP | One connector for GA4, Search Console, Instagram, YouTube, TikTok organic, Threads and Facebook Pages reporting, plus `social-media-publish` skill and `publish-post` command. A weekly cross-channel report and possibly Instagram posting. | Medium: Windsor.ai account + connect each channel | Not verified | **P1** |
| 8 | **MakeBox for Pinterest** / `plugin_0149MWFFJQo7aexy8b9dtWaj` (partner). Upstream `github.com/russol07/makebox-pinterest-plugin`. | Plugin + MCP | Create, publish and schedule image, carousel and video Pins with SEO titles, descriptions and alt text; boards; calendar; analytics and trends. You approve every Pin. Pinterest suits buying guides. | Low-Medium | Not verified | **P1** |
| 9 | **Cloudflare** / `plugin_01JBJRTKZtTWY8YRJgGr3aQY` (partner). Upstream `github.com/cloudflare/skills`. | Plugin + MCP | Deploy the static site on Cloudflare, `web-perf` skill, Workers for a small `/ir/` affiliate-redirect counter, Turnstile on forms, `cloudflare-email-service`. `site.config.json` already has a `cloudflareToken` analytics slot. | Medium | Not verified | **P1** (only if hosting on Cloudflare) |
| 10 | **github** / `plugin_01UZByMPnV7hP67cma9DLbSR` (official GitHub MCP, in `anthropics/claude-plugins-official`) | Plugin + MCP | Agents open PRs and issues, read Actions runs and comment on content PRs. Useful while `gh` is broken in this session. | Low | Not verified | **P1** |
| 11 | **firecrawl** / `plugin_01BvGk85kuyYVn9VvpWhepfd` (partner). Upstream `github.com/firecrawl/firecrawl-claude-plugin`. | Plugin (CLI skills) | Scrape, search, crawl and map pages; `firecrawl-monitor` watches pages for changes (manufacturer spec pages, a competitor guide, a lab-test page). Alternative or complement to Apify. | Medium: Firecrawl key | Not verified | **P1** |
| 12 | **Notion** / `plugin_01TEMWvrvE7S6fRSzDo4zUcE` (partner, Notion Labs). Upstream `github.com/makenotion/claude-code-notion-plugin`. | Plugin (skills on the already-connected Notion MCP) | `notion-database-designer`, `notion-planner`, `notion-weekly-project-digest`, `create-task`: a test-queue board for Melissa (product, arrival date, test day, photos done, verdict) | Low (connector already connected) | Not verified | **P2** (skip if Sheets is enough) |
| 13 | **WhatsApp Business by GREEN-API** / `plugin_018VZx5rjifVW9y1fXPM4VxA` | Plugin + MCP | Official WhatsApp Business API: approved templates, replies inside the 24-hour window, template management, reading incoming messages. Good for an opt-in deals list and answering reader questions. **It does not post to WhatsApp Channels**; no tool found does. | Medium-High: WABA number, template approval | Not verified | **P2** |
| 14 | **Axe Accessibility** / `plugin_01QV2DUjjPbeVsXzasLorUj7` (partner, Deque). Upstream `github.com/dequelabs/axe-accessibility`. | Plugin + MCP | Scan, remediate and verify accessibility on templates, with keyboard tests. Complements the installed `design:accessibility-review`. | Medium | Not verified | **P2** |
| 15 | **Adobe** / `plugin_01293zvwbPSkzLtyCCXMzoR3` (partner). Upstream `github.com/adobe/skills`. | Plugin + MCP | `adobe-product-photo-cutout`, `adobe-batch-edit-photos`, `adobe-resize-photos-and-videos`, `adobe-create-social-variations`: clean, consistent product shots from Melissa's real photos | Medium: Adobe account | Not verified | **P2** |

### Strong alternatives (pick one per job; all from the same directory search)

| Job | Alternative (display name / id) | Note from listing |
|---|---|---|
| SEO data | **SEO & GEO by HYPD** / `plugin_01N4nsnZ3AhtG6zvTz55SY8R` | Read-only GSC + GA4, keyword research, SERP analysis, competitor gaps, content briefs, indexing and CWV page audits. Read-only is safer for unattended agents. |
| SEO data | **DidYouSEO** / `plugin_01111zJ69kWo6CgXinZ5PMqX` | GSC + GA4, keywords and backlinks, `striking-distance-keywords`, `low-ctr-title-fix`, **IndexNow** submission |
| SEO data | **HarborRank SEO** / `plugin_014GNfnYdp1mhEDMkRuaDxQ4` | "start with a 7-day free trial" (listing); keyword clustering, cannibalization, schema markup |
| SEO data | **SE Ranking** / `plugin_01BixAycnpr7Q8EW8W8JdTUQ` | Skills for the SE Ranking MCP including GSC, PSI, CrUX, GA4 and YouTube |
| SEO (offline) | **querymantic** / `plugin_01VyRw9Tx4r2oYkhUUS5f5D8` | Analyzes keyword exports with no external API calls |
| GA4 only | **GA4 Reports by HYPD** / `plugin_011x1Wdi5EwYDwGPY21zaiHn`; **Hermoso Ads Reporting** / `plugin_01DJUfZL96Pe7A88kip7RQd5` | Hermoso: GA4 + GSC, read-only, "free to start" (listing) |
| Pinterest | **Pin Generator for Pinterest** / `plugin_01DaAHE27bW4CjzN5gqvUbvY` | Renders 1000x1500 pins from an article URL; builds bulk-upload CSVs |
| Performance | **Web Vitals Auditor** / `plugin_015MAx9iPbZGaBPEsGbveJ6o`; **Perf Profiler: Lighthouse and Core Web Vitals** / `plugin_014XC9BBW9WGS2ARcDJ5kvVK` | Lighthouse, image/font audits, performance budgets |
| Site QA | **Snagly** / `plugin_017U9ktfUSbx3husd7CshFQa` | Playwright QA: link audit, a11y, visual regression, SEO |
| Newsletter QA | **Newsletter Review** / `plugin_01LnjVQQnjXBPUu6qUzmjToP` | `check-newsletter-claims`; keeps sponsor disclosures; no connector needed |
| Email (alt. platform) | **Brevo Skills - Automations.app** / `plugin_01DkUaDm8bTx2VEGqnNBW69n` | 12 skills (consent, double opt-in, deliverability) but **no connector** |
| Video | **Remotion** / `plugin_01JDeXWVDGBcvjLeLqQwb5bB`; **Poppify** / `plugin_01PG7ng6AGfFbTHVRnpUFCCk` | Remotion: programmatic videos from guide data. Poppify: 9:16 reels from 1-10 photos, can publish. |
| Telegram | **telegram** / `plugin_01VdXP3hUf4WXSKxP9zJ7b26` (Anthropic) | A chat bridge to a Claude Code session (Melissa could send test notes from her phone). **Not a channel publisher.** |
| Social planning | **Social Media & Scheduling - Automations.app** / `plugin_01TZDNJuhsgrZzVzJQ2twuan`; **Instagram Insights - Automations.app** / `plugin_01MZph6H193xJ2tCyCcSNRGL` | Planning and analysis skills only; scheduling hands off as CSV |
| Bridge to everything | **Small Business** / `plugin_017fqi3mNPVpSHyJZ7kzaP5u` (Anthropic) | Bundles Zapier, Trello, TikTok, Canva, Mailchimp and Google Drive connectors plus `business-pulse` and `social-content-engine` skills. Zapier can bridge to tools without MCPs. |
| Agent memory | **claude-md-management** / `plugin_01PssTdS9J9Ryku67vDEthP5` (Anthropic) | Keeps CLAUDE.md current for the agent fleet |
| Affiliate research | **FindAffiliates** / `plugin_01HtxaXbypLLpY7BU2Vn1BbJ` | Research and compare affiliate programs (Brazil coverage unknown) |

### Found but not recommended

- **Amazon Selling Partner** (`plugin_01K77UGRkSH3t4wDz8BtfCYA`) and **BridgeSell Marketplaces** (`plugin_01AudAbRPYtyLuM9K5e5STGe`, a Brazilian company covering Amazon, Mercado Livre, Shopee and TikTok Shop): both are **seller-side** tools. They do not help an affiliate publisher.
- **Abracadabrax AI Product Photo Generator** (`plugin_015UPxwkWHgwdh9WPpz9W2ch`): AI-made product photos would undercut the "Melissa tested it" promise and the schema's honesty rule.
- **Mercado Pago** (`plugin_018KkHfTfWVJ2kb3kU2vTBtX`): only useful if a paid membership is sold later.
- Ads tools (AdCopilot, HYPD Meta Ads, Markifact Amazon or Pinterest Ads): paid acquisition is not part of the plan now.

---

## 3. Custom skills we should write ourselves

Write these with the installed `skill-creator` skill and keep them in the repo (for example `.claude/skills/`) so every session and agent uses them. Every skill reads `schema/guide.md`, enforces its honesty rule, and runs `build/validate.mjs` before proposing a change.

1. **`pauta-seo` (keyword queue builder).** *Trigger:* monthly scheduled task, or "monte a pauta". *Steps:* pull keyword ideas for "melhor X", "X vale a pena", "X ou Y" and "X barato" with volume, difficulty and intent (Markifact Keyword Research or HYPD). Add the Brazilian seasonal calendar (volta às aulas, Dia das Mães, Black Friday, verão). Score each topic by volume x typical price x estimated commission x (1 / difficulty), plus a bonus where Melissa can test at home. Write `content/queue.json`, flag the top 3 test candidates for Melissa, and open a PR.

2. **`guia-pesquisador` (guide researcher and writer).** *Trigger:* the next item in the queue, or "novo guia: <produto>". *Steps:* list 15-30 models sold in Brazil (marketplace search via Apify or Firecrawl). For each model collect store rating, review count, URL and date. Gather Reclame Aqui reputation, published lab and press tests, and Brazilian YouTube reviews (TubeAlfred transcripts). Cluster recurring complaints. Filter suspicious reviews. Choose top, budget and upgrade picks. Write the guide JSON per `schema/guide.md` in PT-BR with `{{marca}}`, in our own words, citing sources. Run validate, then open a PR for the honesty gate.

3. **`honestidade-gate` (claims, copy and compliance gate).** *Trigger:* every PR or commit touching `content/`, and before any autopublish. *Steps:* block "testamos/testei/usamos em casa" unless `melissa.tested` is true. Require a source and `asOf` for every number, and null for unknowns. Flag superlatives and health or safety claims using the `product-legal:marketing-claims-review` and `copywriting-kit:copy-proof-check` patterns. Check text overlap against fetched sources (no copied text). Require an affiliate disclosure on pages and posts. Hide prices older than N days. Output pass/fail plus fixes. A fail stops `autopublish`.

4. **`teste-da-melissa` (home-test intake).** *Trigger:* new files in the Drive "Testes" folder, a Telegram message to the bot, or "registrar teste". *Steps:* read photos and voice notes (Drive connector). **Strip EXIF GPS** from photos taken at home. Resize to AVIF/WebP and write alt text (Iminify or a script). Transcribe the notes into a structured log (dates, days used, what broke, verdict). Update the guide's `melissa` block and `status: "testado"`. Create Calendar reminders for day 7, 30 and 90 check-ins. Draft social posts that use her real photos.

5. **`atualizar-guia` (refresh agent).** *Trigger:* daily scheduled task. It picks guides older than `refreshAfterDays` (45), guides whose Search Console position or CTR dropped, or guides with queries in positions 8-20. *Steps:* re-check stock, price ranges, new models and discontinued picks. Re-rank if needed. Rewrite title and meta for CTR on striking-distance queries. Update `updated` and the "O que mudou" changelog. Open a PR, which goes through the honesty gate.

6. **`ofertas-do-dia` (deals composer).** *Trigger:* scheduled 2-3 times a day. *Steps:* read price history (repo CSV or Sheets). Flag a deal only when the price is below the 90-day median by a set margin and the product is a current pick, which filters fake "de/por" discounts. Compose Telegram, WhatsApp and Instagram text with the disclosure. Generate a Canva autofill card. Post to Telegram via the Bot API script. Queue WhatsApp text for a one-tap manual forward to the Channel. Log every post for the revenue report.

7. **`newsletter-semanal` (weekly issue).** *Trigger:* weekly scheduled task. *Steps:* collect new and updated guides, Melissa's test diary, the top 5 real deals and one "pergunta do leitor". Create a beehiiv draft via MCP. Run `pre-send-check` and the honesty gate. Propose 3 subject and preview pairs. Schedule it, or leave it as a draft for Melissa's one-tap approval during the first month.

8. **`afiliados-saude` (link health and revenue report).** *Trigger:* weekly scheduled task. *Steps:* request every offer URL and flag 404s, out-of-stock items, redirects to another product and missing affiliate tags. Import commission reports (CSV exports or emails found via Gmail). Compute revenue per guide, store and channel. Publish a private KPI artifact (with `dataviz`). Open issues for broken links and for top earners that need a refresh.

---

## 4. Gaps where nothing exists, and a small script is better

| Gap | What was searched | Recommended script |
|---|---|---|
| **Affiliate link creation for Amazon BR, Mercado Livre, Magalu (Magazine Você), Shopee** | "affiliate", "amazon", "mercado livre", "shopee", "magalu", "brazil": only seller-side tools came back | Keep tagging in the build (`site.config.json` already has `affiliates.*.params`). Generate store-specific links once per pick by hand or with each program's own tool. Add a CI check that every outbound link carries the right tag. |
| **Price history and real-deal detection in Brazil** | "price tracking", "price monitoring": no Brazilian price tracker plugin | Nightly GitHub Action: fetch the current price for each offer (Apify Actor run via API, or the store's official affiliate/product API where the program offers one). Append to `data/prices/<pick>.csv`. Compute the 90-day median and minimum. The deals and refresh agents read it. |
| **Posting to a WhatsApp Channel** | "whatsapp": only the GREEN-API Business API plugin (templates and 1:1 replies) | No tool found posts to Channels. Generate the text and image automatically and let Melissa forward with one tap. Use the GREEN-API plugin only for an opt-in list. |
| **Telegram channel broadcasting** | "telegram": the Anthropic plugin is a chat bridge, not a publisher | About 30 lines: Telegram Bot API `sendPhoto`/`sendMessage` to the channel, run from GitHub Actions with the bot token as a secret |
| **Brazilian reputation and lab data (Reclame Aqui, Proteste, INMETRO/PROCEL)** | "consumer protection", "brazil": nothing | Small fetchers (or Apify/Firecrawl jobs) that cache results in `data/` with `asOf`, refreshed monthly. Keep human review for Reclame Aqui scores. |
| **Brazil-specific compliance (LGPD, CDC, CONAR advertising rules, affiliate disclosure)** | "lgpd", "affiliate disclosure", "advertising compliance": only EU, Spain or India tools | Encode the rules in `honestidade-gate`. Have a Brazilian lawyer review the policy pages once. Use the installed legal skills for first drafts. |
| **Copy-overlap (plagiarism) check against sources** | Nothing specific | Shingle or n-gram overlap script in CI comparing guide text with the cached source text |
| **Photo pipeline privacy (EXIF GPS from Melissa's home)** | Iminify covers compression and alt text, but not EXIF policy | `sharp` step in the build: strip metadata, produce AVIF/WebP at fixed sizes |
| **Privacy-friendly analytics (GoatCounter / Cloudflare Web Analytics, already in config)** | No GoatCounter plugin appeared in the analytics searches | Weekly script that pulls the stats API into `data/analytics/` for the KPI artifact |
| **Outbound click counting (which guide earns)** | Nothing | A Cloudflare Worker or a tiny `/ir/<pick>` redirect page that logs the click, then redirects to the tagged URL |

---

## 5. Suggested install order (when the owner decides)

1. **Now (P0):** SEO by Markifact (+ Keyword Research / Google Analytics by Markifact) *or* SEO & GEO by HYPD; Apify; beehiiv; Canva.
2. **Next (P1):** Iminify, TubeAlfred YouTube (or free YouTube Transcriber), Windsor.ai, MakeBox for Pinterest, github, firecrawl, Cloudflare if hosting there.
3. **Later (P2):** Notion plugin, WhatsApp Business by GREEN-API, Axe Accessibility, Adobe.
4. For each plugin used inside Claude Code cloud sessions, **allow its MCP host in the environment's network settings** (the current 403s show this is needed). Store API keys as environment secrets, never in the repo.
