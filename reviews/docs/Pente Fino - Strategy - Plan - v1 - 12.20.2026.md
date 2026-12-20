# Pente Fino: strategy and plan (v1)

20 Dec 2026. Source: research files 01 to 07 in `docs/research/`, plus the repo config and workflows.

How to read the tags: **estimate** is the research agent's own judgment. **Not verified** means nobody read the official page (most affiliate, INPI and registro.br pages were blocked during research). Every commission rate is "last reported", not guaranteed.

## The answer

The site can record its first commission within weeks. Running it costs about US$ 11 a month in API fees (estimate), plus the products Melissa buys to test. Cash lands about February to March 2027. Three things need you before launch: the name check, the entity and tax choice, and whether guides may publish without a human read.

## 1. Goal and north-star metric

- **Goal:** an independent buying guide for home and family products in Portuguese, paid by commissions from several stores. Melissa's home tests are what rivals cannot copy.
- **North star:** approved affiliate commission per month (R$), by program and by channel. Early signal: clicks out to stores.

## 2. How it makes money right away

Join three programs in week 1. All accept an individual (CPF).

| Order | Program | Reported commission | Payout | Why first |
|---|---|---|---|---|
| 1 | Mercado Livre | Up to 16%. Baby 14% in file 02, about 8% in file 03 | Mercado Pago, about 60 days after purchase. Minimum unknown | Its page allows WhatsApp and Telegram. Fastest growth |
| 2 | Amazon | 7 to 13%. Home and kitchen 8%, baby 13%, electronics 3 to 5% | R$ 30 minimum, about 2 months after month end | Account closes without 3 qualified sales in 180 days (about June 2027) |
| 3 | Shopee | 3% to 15% reported | R$ 30 minimum, by the 10th. Withholds 11% INSS plus income tax on a CPF | Easy approval. Can create links by API |

Week 2: Awin (Kabum, Casas Bahia at about 2 to 3%, Fast Shop rate unknown) and Parceiro Magalu (about 1 to 12%, official table unknown). Skip Lomadee for now: payment complaints.

**First cash:** a first pending commission in 1 to 2 weeks is plausible (estimate). Money in the bank: about February to March 2027.

## 3. Revenue per 1,000 visits

Every input is an estimate. No Brazilian benchmark was found.

| Case | Click rate | Store conversion | Order value | Commission | R$ per 1,000 visits | Monthly at 10k / 50k / 200k visits |
|---|---|---|---|---|---|---|
| Low | 10% | 3% | R$ 150 | 6% | 23 | 230 / 1,148 / 4,590 |
| Base | 15% | 4% | R$ 180 | 7% | 64 | 643 / 3,213 / 12,852 |
| High | 25% | 6% | R$ 250 | 9% | 287 | 2,869 / 14,344 / 57,375 |

All cases assume 85% of orders survive returns. WhatsApp channel revenue is not modeled.

**365-day target (a target, not a forecast):** R$ 10,000 a month in approved commissions in November and December 2027, with a floor of R$ 5,000. At the base case that needs about 80,000 visits a month for the floor and about 156,000 at peak. The R$ 10,000 is a placeholder. You two set the real number.

## 4. The plan

| When | What |
|---|---|
| **Week 1** (Dec 21 to 27) | Melissa opens the three accounts and saves a screenshot of each official commission table. WhatsApp channel live. Secrets set so the agents run. First test logged on a product already at home |
| **30 days** (about Jan 19) | Awin and Magalu applied. Back-to-school and summer guides live. First pending commission. Name cleared and domain bought. Accountant consulted |
| **90 days** (about Mar 20) | Amazon's 3 sales done. First cash received. Dia do Consumidor (Mar 15) covered. Dia das Mães guides out by Apr 1. Target in file 02: about 10,000 visits a month |
| **Year 1** (to Dec 2027) | Floor of R$ 5,000 a month. Company opened. Newsletter running. Decide on Melissa full-time |

**Pace conflict.** File 02 wants 30 guides in 30 days and about 300 in a year. The config publishes 2 a week, and file 01 warns that mass pages trigger Google's spam policy. I kept 2 a week. File 02's guide counts will not be met, so its traffic dates are uncertain.

Seasonal dates for 2027:

| Season | Date | Pages ready by |
|---|---|---|
| Back to school | January to February (exact dates unknown) | Late December |
| Dia das Mães | May 9 | April 1 |
| Summer refresh | Each year | Mid-October |
| Black Friday | November 26 | October 1 |
| Natal | December 25 | November 1 |

## 5. What runs by itself, what needs a human

| Runs by itself (GitHub Actions) | Needs a human |
|---|---|
| New guide, Tuesday and Friday | Opening accounts, tax, name |
| Refresh of the oldest guide, Wednesday | Home tests, photos, the test form (Melissa) |
| Price check and deal posts, Monday, Thursday, Saturday. Posts to Telegram if set up | Pasting deal posts into WhatsApp. No tool can post to a Channel |
| Weekly report, Monday, as a GitHub issue | Approving pull requests for safety categories |
| Build and deploy to Cloudflare Pages | Mercado Livre and Magalu links: no link API found (not verified) |

GitHub can delay or drop scheduled runs. In a public repo it switches them off after 60 days without activity.

## 6. Costs to run

| Item | Figure |
|---|---|
| GitHub Actions, public repo | Free |
| Cloudflare Pages and analytics | Free tier |
| Claude API | About US$ 1.10 per new guide, US$ 0.40 per refresh (estimates). About US$ 11 a month at the configured pace, deal runs not counted. Minimum credit US$ 5 |
| Domain .com.br | About R$ 40 a year (not verified) |
| Test tools | Caps, not checked prices: R$ 490 basic, R$ 920 full |
| Products to test | Suggested cap R$ 1,200 a month for months 1 to 3 |
| Accountant, INPI fees, plugin subscriptions | Unknown |

## 7. Top 8 risks

| Risk | Mitigation |
|---|---|
| **Google scaled-content policy.** Pages mass-produced to rank count as spam, AI or not. Reviewed closed after AI-review accusations | Hold 2 guides a week. Evidence label on every guide. Melissa's photos and measurements. AI-use page |
| **Amazon rules.** No Amazon ratings, prices or images without its API, which needs 10 sales in 30 days. Brazilian agreement not read | Config already hides Amazon ratings. Deal agent skips Amazon. Read the agreement on day 1, including whether links may go in WhatsApp (unknown) |
| **CONAR disclosure.** The May 2026 guide treats affiliate links as advertising (law-firm summaries, official text not read) | Notice above the first link, footer line, "#publi" first in every post with a link |
| **Honesty of "testado".** Claiming a test that did not happen is misleading advertising under the consumer code | "Testado" only after the test form is filed. Keep receipts, dated photos, notes |
| **IP.** Translating or closely paraphrasing other reviewers needs permission | Own words, short credited quotes, own photos. No PROTESTE seals or scores. Overlap check proposed, not built |
| **LGPD.** Reader data, and the children's images | Cookieless analytics, privacy page, double opt-in. No children's faces. Location stripped from photos |
| **Child-safety categories.** Car seats carry the highest liability | Config sends car seats, sunscreen, repellent and cribs to human review. Strollers are missing from that list: add them |
| **Tax and entity.** MEI is doubtful for affiliates. CPF payouts have withholding | Short CPF pilot only. Keep every statement. See section 8 |

## 8. Decisions needed from you two

1. **Name and domain. Check not done.** Search registro.br and INPI (classes 35 and 41) before buying anything. The researcher guesses `pentefino.com.br` is taken. Fallbacks: Peneira, Escolha da Casa. The config still shows `example.com`.
2. **Autopublish.** The config publishes most guides with no human read. File 05 recommends human sign-off before publishing. Pick one.
3. **Entity and tax.** A cross-border tax adviser should be consulted before the entity is chosen. Questions for the accountant:
   - Which CNAE fits commissions, ads and sponsorships? Which Simples annex and "fator r" treatment?
   - Is any MEI occupation lawfully usable?
   - Which service-list item applies, and what is Curitiba's ISS rate? Invoice duties?
   - On a CPF, do Amazon, Mercado Livre, Magalu and Shopee withhold income tax and INSS? Is ISS registration needed?
   - How are commissions paid from abroad treated?
   - Where is the break-even between CPF and a company?
   - What pró-labore level, and how do the dividend rules apply?
   - From 2027, stay in plain Simples or opt into IBS/CBS?
   - Are products received for review taxable?
   - Any residence or immigration checks before the owner runs a company?
4. **The real revenue target and the testing budget.**

## 9. Tools worth adding (top 6 from file 06)

Costs are not verified. Plugins help Claude sessions only, not the GitHub pipeline.

1. **SEO by Markifact:** Search Console and keyword data.
2. **Apify:** collects store ratings and prices. Check each store's terms first.
3. **beehiiv:** newsletter. File 04 prefers Brevo or Buttondown.
4. **Canva:** deal cards and social images.
5. **Iminify:** compresses photos, writes alt text.
6. **TubeAlfred YouTube:** reads Brazilian video reviews.

## Affiliate launch order (program checks, Dec 20, 2026)

From a check of both sign-up flows (nothing submitted):

1. **Go live first with 10+ guides.** Amazon reviews the site after sign-up and likely rejects a site that is not live or has under about 10 original recent posts (last 60 days).
2. **Mercado Livre Afiliados at launch.** Declare the site and only public, open channels (WhatsApp Channel, Telegram channel). Private groups are prohibited. Links must come from the Gerador de Links and are never shortened or edited: paste them in `content/affiliate-links.json`; the weekly report lists the ones missing. Payout via Mercado Pago, R$30 minimum with at least 3 buyers, about 60 days.
3. **Amazon Associados only when the site can make 3 qualified sales in 180 days.** Applying starts that clock. Own and family purchases do not count. Payout R$30 minimum, about 60 days after month end, Brazilian bank.
4. Required Amazon sentence, now on every page footer and the money page: "Como participante do Programa de Associados da Amazon, sou remunerado pelas compras qualificadas efetuadas."
5. Amazon prices, if ever shown, need a date and time stamp and a disclaimer. The site shows none today, and no Amazon ratings.
