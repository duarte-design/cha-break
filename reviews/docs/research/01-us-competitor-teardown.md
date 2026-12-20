# 01 - US competitor teardown: Wirecutter and the top US review sites

Prepared 2026-12-20 for the Brazilian product-recommendation site (working name TBD). Purpose: list every format, page type, trust mechanism, money-making lever and growth tactic that Wirecutter and its main US rivals use, so we can copy what is free to copy, adapt what needs a Brazil version, and stay clear of anything that would infringe their IP.

---

## How to read this document (method and limits)

- **What was available:** research used web search result summaries only. Direct page fetches were blocked for every host tried (nytimes.com, rtings.com, sec.gov, developers.google.com, wikipedia.org, pressgazette.co.uk), and the shared search budget ran out partway through. Items still to check are listed in section 9.
- **Evidence tags:**
  - **[V]**: confirmed through a source surfaced in this session; the URL is in the reference list (section 10).
  - **[AV]** ("a verificar"): known from prior knowledge and not re-checked this session. A canonical URL is given so someone can check it before we rely on it.
- **References:** each claim points to a reference code (e.g. `S11`, `R6`, `Gg1`). Codes resolve to URLs in section 10.
- **Matrix legend:**
  - `Y` = has it [V]
  - `y` = has it [AV]
  - `~` = partial
  - `.` = not seen or unknown
- **Column codes:**
  - WC = NYT Wirecutter
  - RT = RTINGS
  - CR = Consumer Reports
  - GH = Good Housekeeping Institute
  - ST = The Strategist (New York mag / Vox Media)
  - TECH = Tom's Guide (Future plc), CNET and PCMag (Ziff Davis)
  - VE = The Verge / Engadget
  - FOOD = Serious Eats / America's Test Kitchen
  - GL = BabyGearLab / OutdoorGearLab
- **"Para nós" values:**
  - COPIAR = free idea or format; take it.
  - ADAPTAR = take it with Brazil-specific changes.
  - EVITAR = legal, IP or business risk; the reason is given.
- **Priority:**
  - P0 = launch
  - P1 = first 3-6 months
  - P2 = later, or only once we have traction

---

## 0. Executive summary

1. **The shared template is plain and free to use.** Wirecutter-style guides rest on a fixed set of core sections: why trust us, who it's for, how we picked and tested, the picks, honest trade-offs, other good options, and what we tested and rejected [V] `S11`. Google's own review guidance asks for nearly the same things: user perspective, first-hand evidence, measurements, comparisons with competitors, pros and cons, and links to more than one seller [V] `Gg1` `Gg2`. Copying the *structure* (not the words or the look) is both safe and rewarded.
2. **Aggregating other people's testing has a precedent.** Wirecutter itself reads and cites other reviews to narrow its candidates before testing [V] `S7`. Our "consensus" layer is legitimate if we cite and add original value (price history, Melissa's hands-on notes, Brazil availability and voltage), and do not republish others' text or data tables.
3. **An autonomous site faces existential risk from Google's spam policies.**
   - "Scaled content abuse" covers mass-produced pages made mainly to rank, whether written by AI, humans or both [V] `Gg5`.
   - Reviewed (Gannett) was shut down after AI-review accusations [V] `Rv1` `Rv4`.
   - CNET's 2023 AI-article scandal preceded its sale for roughly $100M, against $1.8B in 2008 [V] `Z1` `Z2`.
   - What follows: fewer, better pages; disclose automation; put human hands-on evidence at the core.
4. **Affiliate-only income is fragile in 2025-2026.**
   - RTINGS moved its full test results behind a membership on 31 Mar 2026. Its reasons: weaker Google and affiliate economics, and AI scraping [V] `R1` `R17`.
   - Future plc's affiliate revenue fell 6% to GBP 76.7M in FY2025 [V] `F1`.
   - Consumer Reports members fell about 8% year on year, to 4.22M in May 2026 [V] `C2`.
   - Diversify cheaply from day one: own the email/WhatsApp list, and only later add a membership or licensing.
5. **Deals and seasonal peaks are where the money concentrates.**
   - Wirecutter runs a 65-person Black Friday war room [V] `S15`.
   - It runs its own "deals day" event [V] `S14`.
   - Its deals newsletter grew six-fold to about 100k subscribers (older figure) [V] `S14`.
   - Tom's Guide sells memberships built around personalised deals and email price alerts [V] `F1`.
   - In Brazil this maps to Black Friday, Dia do Consumidor, Prime Day, 11.11 and the Christmas and gifting dates.

---

## 1. Feature matrix

### 1A. Page types and products

| # | Feature / page type | WC | RT | CR | GH | ST | TECH | VE | FOOD | GL | Para nós | P | Refs / notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A1 | Category "best X" buying guide with tiered picks (best overall / budget / upgrade / alternatives) | Y | y | Y | y | Y | y | y | y | y | COPIAR (with our own labels) | P0 | Core Wirecutter sections `S11`. CR "Recommended / Top Pick / Smart Buy" `C6`. Strategist "Best in Class" flagship guides since 2021 `T1` |
| A2 | Single-product deep review with scores | ~ | Y | Y | y | . | y | y | ~ | y | COPIAR, only for products we actually handled or measured | P1 | RTINGS scores per usage, tied to a test bench `R6` |
| A3 | Side-by-side comparison ("X vs Y") and compare tool | . | Y | y | . | . | y | . | . | y | ADAPTAR: generate only where we hold real data on both items, otherwise it is scaled thin content `Gg5` | P1 | RTINGS comparison pages are updated in discussions `R18` |
| A4 | Interactive table / filter across measured products | . | Y | y | . | . | . | . | . | y | ADAPTAR: spec + price + our score table per category | P1 | RTINGS gates full results for members `R1` `R3` |
| A5 | Public methodology hub per category, with versioned test benches and changelogs | Y | Y | Y | y | . | y | Y | y | y | COPIAR (hub at P0, versioning at P1) | P0 | Wirecutter's stated testing standards `S4`. RTINGS test-bench updates and changelogs `R6` `R7` `R8` `R9`. CR reliability methodology `C9`. Engadget how-we-test page `O1` |
| A6 | "How we make money" / ethics / independence page | Y | Y | Y | y | y | y | Y | y | y | COPIAR | P0 | Wirecutter refreshed its page 3 Mar 2026 `S6`. RTINGS lists membership, affiliate, display ads and licensing `R2`. CR no-commercial-use policy `C11`. Engadget, NBC Select, CBS Essentials and TIME all publish similar pages `O1` `O2` `O3` `O4` |
| A7 | Deals hub and deals posts limited to products the site already recommends | Y | Y | . | . | y | Y | y | . | . | COPIAR | P0 | Wirecutter Deals team tracks discounts on its picks `S4`. Deals moved to a special page during Black Friday `S15`. RTINGS member deals `R5`. Tom's Guide personalised deals `F1` |
| A8 | Reader price-drop alerts | ~ | . | . | . | . | Y | . | . | . | ADAPTAR (email + WhatsApp/Telegram; Brazil shoppers distrust fake discounts) | P0 | Tom's Guide membership includes email price alerts `F1`. Wirecutter's deals team uses its own internal price alerts `S16` |
| A9 | Own deals event / reader-exclusive deals | Y | Y | . | . | . | . | . | . | . | ADAPTAR later (negotiated coupons with Brazilian retailers) | P2 | Wirecutter's own deals event `S14`. RTINGS member-exclusive deals `R5`. CNN Underscored "Deals Fest" with exclusive deals `O7` |
| A10 | Gift guides | y | . | . | y | Y | y | y | y | y | COPIAR (Brazilian gifting calendar) | P0 | The Strategist is known for its gift guides `T1` |
| A11 | Annual awards / best-of-year badges | . | . | Y | Y | . | Y | . | . | . | ADAPTAR (own name, no paid entry, no fees) | P2 | GH Best Product / Cleaning awards `G5` `G9`. CR "Best Of" label `C6`. PCMag Editors' Choice is a registered mark `Z3` |
| A12 | "Most popular with our readers" data lists (monthly / annual) | Y | . | . | . | Y | . | . | . | . | COPIAR (built from affiliate click and order data, fully automatable) | P1 | Wirecutter "100 most popular products of 2025" `S12`. Strategist "what readers are buying" top-10 `T6` |
| A13 | Staff picks: "what we actually use at home" | y | . | Y | . | Y | . | . | . | . | COPIAR as a recurring Melissa column | P0 | CR staffers' favourite things `C19`. Strategist "What I Can't Live Without" (celebrities list daily products) `T1` |
| A14 | Expert / celebrity interview roundups | . | . | . | . | Y | . | . | . | . | ADAPTAR (Brazilian professionals; written consent; CONAR disclosure) | P2 | `T1`. Disclosure rules `AV4` |
| A15 | Reader suggestions / voting on what to test next | . | Y | . | . | . | . | . | . | . | COPIAR (cheap, signals demand, builds community) | P1 | RTINGS suggestions page `R14` |
| A16 | Discussion threads per review, with staff replies | . | Y | . | . | . | . | . | . | . | ADAPTAR (moderated Q&A form → email; open forums cost moderation time) | P2 | RTINGS discussions, including "article updates" threads `R15` |
| A17 | Podcast | Y | . | . | . | . | . | . | . | . | COPIAR later | P2 | The Wirecutter Show launched Aug 2024, free on all platforms, with a car-brand sponsor `S17` |
| A18 | Newsletters (deals + editorial) | Y | Y | y | y | y | y | y | y | y | COPIAR | P0 | Wirecutter runs two free newsletters; linked articles may need a subscription `S13`. Deals newsletter about 100k (older figure) `S14`. RTINGS newsletters `R13` |
| A19 | Paywall / membership | Y | Y | Y | . | . | ~ | . | y | . | ADAPTAR later | P2 | Wirecutter metered paywall since 2021 at $5/4 weeks or $40/yr `S1`, also in the NYT bundle `S2`. RTINGS Membership 2026 `R1`. CR digital $35/yr, All-Access $55/yr `C5`. ATK `AV10` |
| A20 | AI Q&A assistant answering from the site's own test data | . | . | Y | . | . | . | . | . | . | ADAPTAR (only once our product database exists; answers must be grounded and cited) | P1 | AskCR: beta Jun 2024, open to all CR Digital members Jun 2025, more than 2M questions answered `C16` `C17` `C18` |
| A21 | Owner reliability / satisfaction surveys | . | . | Y | . | . | . | . | . | . | ADAPTAR (newsletter surveys; publish only with a minimum sample) | P2 | CR predicted-reliability methodology based on member surveys `C9`. New "#1 in reliability" badge, Oct 2026 `C10` |
| A22 | Seal / logo licensed to brands | . | . | Y | Y | . | Y | . | y | . | EVITAR at launch (conflict of interest, brand too young). Revisit at P2 with strict rules | P2 | GH Seal tied to advertisers, plus licensing deals `G1` `G3`. CR licenses its "Recommended" logo `C12` `C13` `C14` `C20`. PCMag Editors' Choice logo use requires permission `Z4` |
| A23 | Warranty backing the seal | . | . | . | Y | . | . | . | . | . | EVITAR (financial liability; consumer-law exposure under the Brazilian Consumer Code (CDC) `AV5`) | . | GH 2-year limited warranty: refund, repair or replace `G1` `G2` |
| A24 | Content syndication / licensing (to publishers and AI platforms) | Y | Y | Y | . | . | . | . | . | . | ADAPTAR later | P2 | Wirecutter lets other publishers run its reviews `S18` `S24`. NYT licensing revenue grew, including the Amazon AI deal `S9` `S26`. RTINGS lists content licensing `R2`. CR licenses articles and charts `C12` |
| A25 | Display advertising | . | Y | . | y | . | y | y | y | . | EVITAR at launch (low Brazilian ad rates, slower pages, lower trust) | P2 | RTINGS started showing ads `R11` |
| A26 | Physical pop-up store | . | . | . | . | Y | . | . | . | . | EVITAR (operational burden; their own team called it marketing, not revenue) | . | `T5` |
| A27 | Vertical expansion (e.g. style / fashion) | Y | . | . | y | y | . | . | . | . | Later | P2 | Wirecutter expanding into style `S19` |
| A28 | International editions | . | . | . | . | Y | y | . | . | . | Not applicable: we are the local edition | . | Strategist UK `T4` |
| A29 | Black Friday "war room" / live deals coverage | Y | y | . | . | y | y | y | . | . | ADAPTAR (automate the pipeline; Melissa only approves) | P0 | Wirecutter 65-person Black Friday war room `S15` |
| A30 | Distribution through aggregators / social | Y | y | y | y | y | y | y | y | y | ADAPTAR (WhatsApp Channels, Instagram, TikTok, Pinterest) | P1 | Wirecutter on Flipboard `S25` |

### 1B. Content blocks inside a guide

| # | Block | WC | RT | CR | GH | ST | TECH | VE | FOOD | GL | Para nós | P | Refs / notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| B1 | Summary box at the top: the picks, a one-line reason each, buy buttons | y | ~ | y | y | y | y | y | y | y | COPIAR | P0 | Standard pattern. Build our own visual design (see section 6) |
| B2 | Affiliate / commission disclosure near the top | Y | Y | y | y | y | y | y | y | y | COPIAR the concept; write our own wording | P0 | Wirecutter's standard disclosure line appears even on its podcast pages `S6`. Brazilian advertising must be identifiable as advertising `AV5` `AV4` |
| B3 | Visible "updated on" date plus what changed | y | Y | y | y | y | y | y | y | y | COPIAR | P0 | RTINGS "article updates" threads `R15`. Anecdotal 2025 evidence that visible update dates helped `Gg21` (third-party, weak) |
| B4 | "Why trust us" (reviewer credentials, hours spent, number tested, experts consulted) | Y | ~ | y | y | y | y | y | y | y | COPIAR (own heading) | P0 | `S11`. Matches Google's "Who" question `Gg4` |
| B5 | "Who this is for" (and who can skip it) | Y | . | . | . | . | ~ | ~ | . | ~ | COPIAR | P0 | `S11` |
| B6 | "How we picked and tested" | Y | Y | Y | y | y | y | y | y | y | COPIAR | P0 | `S11`. Google's "How" question `Gg4` |
| B7 | Pick write-up with honest trade-offs ("flaws that don't sink it") | Y | Y | y | . | . | y | y | y | y | ADAPTAR (own heading, e.g. "O que poderia ser melhor") | P0 | `S11`. Google asks for benefits and drawbacks from original research `Gg1` |
| B8 | Other good options for specific situations | Y | ~ | ~ | . | . | y | y | y | y | COPIAR | P0 | `S11` |
| B9 | What we tested or considered and rejected, with reasons | Y | . | ~ | . | . | ~ | ~ | y | y | COPIAR (auto-generate from our candidate list) | P0 | `S11` ("models tested but not recommended") |
| B10 | What's coming next (models expected or under test) | y | . | . | . | . | ~ | ~ | . | . | COPIAR | P1 | Wirecutter section; not re-checked this session [AV] |
| B11 | Care and maintenance | y | . | ~ | y | . | ~ | . | y | ~ | COPIAR | P1 | Wirecutter section; not re-checked this session [AV] |
| B12 | Numeric scores by use case | . | Y | Y | ~ | . | y | ~ | ~ | y | ADAPTAR (score only what we measured or tested; never fake precision for aggregated items) | P1 | RTINGS usage scores, e.g. "mixed usage" weights revised in TV bench 2.0 `R8` `R9` |
| B13 | Original measurements, graphs, and photos/video of our own unit | y | Y | y | y | ~ | y | y | y | y | COPIAR | P0 | RTINGS early access includes measurements, scores and photos `R3`. Google wants evidence of first-hand use `Gg1` `Gg2` |
| B14 | Price box with several retailers and live prices | y | y | ~ | y | y | Y | y | y | y | COPIAR | P0 | Google encourages links to multiple sellers `Gg2`. Future's Hawk is its own e-commerce platform `F3` |
| B15 | Note on variants, sizes and voltage (which unit we tested) | . | y | . | . | . | . | . | . | . | ADAPTAR (110V/220V and Brazil-only SKUs) | P1 | RTINGS notes size differences [AV] |
| B16 | Policy for defective or out-of-spec units | . | Y | . | . | . | . | . | . | . | ADAPTAR (buy a second unit or flag the result) | P2 | RTINGS Out-of-Spec Policy `R12` |
| B17 | Corrections note on the page | y | y | y | y | y | y | y | y | y | COPIAR | P0 | Journalistic standard [AV] |
| B18 | Author box and author pages | y | y | y | y | y | y | y | y | y | COPIAR | P0 | Google: make it clear who created the content `Gg4` |
| B19 | FAQ block | y | ~ | y | y | y | y | y | y | y | COPIAR, written for readers and AI answers, not for rich results | P1 | FAQ rich results were limited in 2023 `AV2` |
| B20 | Early access to results for members | . | Y | . | . | . | . | . | . | . | EVITAR (no paywall at launch) | . | `R3` |
| B21 | Reads and cites other reviews and experts while narrowing candidates | Y | ~ | . | . | y | y | y | y | y | COPIAR: this is the core of our "consenso" layer | P0 | Wirecutter draws on other reviews `S7` |

### 1C. Trust mechanisms

| # | Mechanism | WC | RT | CR | GH | ST | TECH | VE | FOOD | GL | Para nós | P | Refs / notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| C1 | Buys every product; no manufacturer review units | . | Y | y | . | . | . | . | y | y | ADAPTAR: state on each item whether it was bought, lent or a sample, and who paid | P0 | RTINGS buys everything itself and resells used units in Montreal `R10`. CR anonymous purchasing [AV] |
| C2 | Wall between editorial and the money side | Y | Y | y | . | Y | y | y | y | y | ADAPTAR: for a one-person site, a process wall (rubric locked before checking commission rates, logged) | P0 | Wirecutter says journalists don't see which products earn money and affiliate links are added after picks `S5` `S4`. RTINGS "strict wall" `R2`. Strategist editorial separation `T1` |
| C3 | Resale or donation of tested units | . | Y | . | . | . | . | . | . | . | COPIAR, with disclosure | P1 | `R10` |
| C4 | Physical lab | . | Y | y | Y | . | y | . | y | ~ | ADAPTAR: a documented "home test bench" (repeatable protocols, cheap instruments) | P1 | RTINGS 40,000 sq ft facility `R10`. GH Institute `G6`. Reviewed's Cambridge lab closed `Rv1` |
| C5 | Clear disclosure of AI and automation use | . | . | Y | . | . | ~ | . | . | . | COPIAR (mandatory for us) | P0 | CR publishes its approach to building generative AI `C21`. Google asks whether automation use is clear to visitors `Gg4` (exact wording [AV]). Reviewed `Rv4` and CNET `Z2` show the damage |
| C6 | Explicit labels saying what a "Recommended" badge requires | . | . | Y | y | . | y | . | . | . | COPIAR (publish our own label definitions) | P0 | CR's 2026 labels explainer `C6` |
| C7 | Visible methodology versioning (scores tied to a protocol version) | . | Y | . | . | . | . | . | . | . | COPIAR | P1 | `R6` |
| C8 | Published policy on fake / incentivised reviews | . | . | y | . | . | . | . | . | . | COPIAR (US rule as benchmark; Brazilian CDC/CONAR as law) | P0 | FTC fake-review rule `AV3`. CDC `AV5`. CONAR `AV4` |

### 1D. Growth and distribution

Covered in section 5. Matrix-relevant rows are A7-A10, A12, A15, A17, A18, A29 and A30 above.

---

## 2. Anatomy of a Wirecutter guide and an RTINGS review, plus our template

Everything below is described in our own words. No headings or text are copied.

### 2.1 Wirecutter category guide, section by section

What we confirmed [V]:
- Guides have historically been very long: one old robot-vacuum guide ran to about 17,000 words.
- They keep a set of core sections whatever their length `S11`.
- The site also reads other outlets' reviews to narrow its candidates `S7`.
- Affiliate links are added by the commerce team after picks are made `S5`.

Sections the owner listed that were not re-checked this session are marked [AV].

| Order | Block (our description) | What it does | Notes for our build |
|---|---|---|---|
| 0 | **Masthead strip:** headline "the best [category]", short deck, author(s) with photo, last-updated date, commission disclosure | Sets expectations and declares commercial interest first | Our version must also carry an **evidence badge** for the whole guide (see 2.3) |
| 1 | **Pick cards at the top:** photo, role label (overall / budget / upgrade / alternative), one-sentence reason, retailer price buttons | Lets a hurried reader buy in 10 seconds | Our own role labels and our own card design (section 6) |
| 2 | **Short intro + jump links** to every recommendation | Navigation | Auto-generated |
| 3 | **Why trust us** (`S11`): who wrote it, their background, hours or years spent, number of products considered and tested, experts interviewed | E-E-A-T "Who" | Melissa's real credentials; for aggregated guides, say plainly "we compiled N lab tests and M owner reviews" |
| 4 | **Who should buy this** (`S11`), and who doesn't need it or shouldn't upgrade | Fits the product to the reader; lowers regret and returns | Add Brazil context: apartment size, voltage, humidity, price bands in BRL |
| 5 | **How we chose and how we tested** (`S11`): selection criteria, the testing protocol, conditions | E-E-A-T "How" | Link to a permanent methodology page per category with a version number (borrowed from RTINGS) |
| 6 | **The main pick** (`S11`): why it wins, with evidence | The core recommendation | Each claim tagged as measured, hands-on, or consensus-sourced |
| 6a | **Its weaknesses that don't disqualify it** (`S11`) | Honesty that builds credibility | Own heading, e.g. "O que poderia ser melhor" |
| 6b | Long-term notes [AV]: what happened after months of use | Freshness and experience | Melissa's "3 meses depois" updates; cheap and high-trust |
| 7 | **Secondary picks** (runner-up / budget / upgrade), same pattern: why, plus weaknesses `S11` | Covers different budgets | Price bands tuned to Brazil |
| 8 | **Other good options** (`S11`) for niche needs | Catches edge cases | |
| 9 | **What's coming** [AV]: announced models, models being tested now | Keeps the page current | Auto-fed from launch and news monitoring; Melissa approves |
| 10 | **What we tried and rejected** [AV], or "models tested but not recommended" `S11`, with a sentence on why each lost | Shows breadth; captures long-tail searches for the rejected models | Auto-generated from the candidate table |
| 11 | **Care and maintenance** [AV] | Practical value after purchase; evergreen | |
| 12 | **Sources and further reading, author box, related guides** | Transparency, internal linking | We cite every external lab and review we draw on |
| 13 | **Update and correction notes** [AV] | Accountability | Visible changelog at the bottom; "what changed" line at the top |

### 2.2 RTINGS product review, section by section

Confirmed [V] this session:
- Scores are tied to a numbered **test bench**, and changes go through formal "test bench updates" with public changelogs `R6` `R7` `R8` `R9`.
- Scores are given **per use case**; e.g. the TV "mixed usage" score was rebuilt from individual test scores in TV bench 2.0 `R8`.
- Members get **early access** (roughly 3-5 days) to measurements, scores and photos; the written text comes with the public review `R3`.
- Full test results have been member-only since Mar 2026 `R1`.
- Each review and comparison has **discussions**, including "article updates" threads `R15` `R18`.
- RTINGS **buys every unit itself** `R10`.
- It has a policy for **out-of-spec units** `R12`.

Ordering and minor blocks below are [AV].

| Order | Block (our description) | What it does | Notes for our build |
|---|---|---|---|
| 0 | Header: product name, photo of the actual tested unit, test-bench version, tested and updated dates | Reproducibility and freshness | We show "protocolo v1.0" plus dates |
| 1 | **Verdict panel:** 0-10 scores for each use case (e.g. a TV's movies, sports, gaming, bright room) | Lets readers jump to the score that matches their use | Use only for categories where we really measure. Otherwise show a "consensus" panel with a clearly different visual and wording |
| 2 | Short pros and cons list | Scannable | |
| 3 | Size and variant differences: which size or variant was tested and whether results carry over | Avoids wrong extrapolation | Critical in Brazil: 110V/220V, Brazil-made versions, different model codes |
| 4 | Comparisons with rivals: short text against 2-4 competitors, linking to side-by-side tool pages | Captures "X vs Y" searches | Generate only where both items have our data |
| 5 | **Test results** grouped by area; each test has the measured value, a score, a graph or photo, and a link to "how we test this" | The evidence | Melissa's protocols, with photos of each step |
| 6 | Recommended settings / setup tips | Practical value | |
| 7 | Discussions + changelog of the review | Community and accountability | Start with a moderated Q&A form |
| 8 | Membership gate on full results (2026) | Revenue, AI-scraping defence `R1` `R17` | Not at launch |

### 2.3 Our template, merging both (proposal)

**Evidence tiers.** These are the single most important design decision for an autonomous site. Every guide and every pick carries exactly one tier, shown as a badge and in the page's structured data.

1. **"Testado em casa"**: Melissa handled the product, with photos, notes and protocol. Only this tier may use numeric "our score" values.
2. **"Consenso de especialistas"**: no hands-on test yet. The pick is summarised from cited lab tests, expert reviews and owner-review signals, with links to every source and our own analysis (price history, availability in Brazil, voltage, warranty or support, complaint signals). No invented scores. Show the number of sources and the date they were checked.
3. **"Pesquisa de mercado"**: specs plus price only; used for "what's coming" and "considered" lists. Never marked as a recommendation.

**Guide layout:**
1. Masthead: title, deck, author, updated date, evidence badge, commission disclosure.
2. Pick cards.
3. "Por que confiar" (own wording).
4. "Para quem é (e para quem não é)".
5. "Como escolhemos e testamos", with a link to methodology vN.
6. Main pick, then "O que poderia ser melhor".
7. Secondary picks.
8. "Outras boas opções".
9. "O que mais avaliamos (e por que ficou de fora)".
10. "O que vem por aí".
11. "Cuidados e manutenção".
12. FAQ.
13. Sources.
14. Changelog.
15. Author box.
16. Price-alert sign-up.

**Single-review layout (hands-on only):**
1. Header with protocol version.
2. Score panel by use.
3. Pros and cons.
4. Variants and voltage.
5. Comparisons.
6. Test results with photos.
7. Setup tips.
8. Long-term notes.
9. Q&A.
10. Changelog.

---

## 3. Monetization levers (public numbers only; "unknown" where not public)

| Competitor | Affiliate | Subscription / membership | Display ads | Licensing (seal / logo / content) | Events / audio / sponsorship | Data / AI products | Public numbers (sourced) |
|---|---|---|---|---|---|---|---|
| **NYT Wirecutter** | Yes; picks made first, links added later `S5` | Metered paywall since 2021: $5/4 weeks or $40/yr standalone; included in NYT All Access `S1`. Still standalone or in the bundle in 2025 `S2` | Unknown | Content syndication to other publishers `S18` `S24`. NYT licensing (including an Amazon AI deal) drives the line it reports in `S9` `S26` | Podcast with a corporate sponsor (Aug 2024) `S17`. Own deals event `S14` | Unknown | Wirecutter revenue is not broken out. NYT "affiliate, licensing and other" revenue: Q2 2025 $70.5M (+5.8%), driven by licensing and Wirecutter affiliate referrals `S8`; Q3 2025 $73.9M (+7.9%), mainly licensing `S9`. Bought for about $30M in 2016 `S20` `S7`. Before the sale it drove about $150M in e-commerce transactions in 2015 `S7`. Fortune estimated about $10M annual revenue then `S21` |
| **RTINGS** | Yes; once most of its revenue (about 2023) `R16` | "RTINGS.com Membership" (renamed from Insider, 31 Mar 2026); full test results member-only `R1`. Reported price about $10/month or $45/year, with first-year promos; unverified `R4` | Yes, started showing ads `R11` | Content licensing listed as a revenue source `R2` | Member-exclusive deals `R5` | Test data is the product; gating partly to curb AI scraping `R17` | Revenue split: unknown. 4,456-5,126 products bought and tested (figure varies by page and date) `R1` `R10`. 40,000 sq ft facility `R10` |
| **Consumer Reports** | Limited / unknown | Core: digital about $35/yr, All-Access about $55/yr, free email tier `C5` | No (nonprofit) [AV] | Licenses its "Recommended" logo and content to brands since about 2020-2022 `C12` `C13` `C14` `C20`. "Smart Buy" label is not licensed `C6`. New reliability badge Oct 2026, which brands may pay to use `C10` `C15` | Donations: $32.5M in FY2025 `C1` | AskCR AI assistant for members, more than 2M questions `C18` | 4,590,452 members at 31 May 2025 and 4,224,457 at 31 May 2026 (about 8% fewer) `C1` `C2`. Subscriptions, newsstand and other $208.3M in FY2025 `C1`. Total revenue about $267.2M `C3`. About 70% of revenue comes directly from the audience `C4` |
| **Good Housekeeping (Hearst)** | Yes [AV] | Magazine subscriptions [AV] | Yes [AV] | GH Seal for products advertised in the magazine, backed by a 2-year limited warranty `G1` `G2`. Seal used in Hearst licensing deals `G3`. "Nutritionist Approved" emblem `G8`. Awards programme separate from the Seal `G4` `G5` | Institute tours for the Seal's 115th anniversary `G6` | Unknown | Seal or licensing fees: unknown |
| **The Strategist** | Main model, plus "a few direct deals" `T2` `T1` | No | Unknown | Unknown | Holiday pop-up store (a marketing play) `T5`. UK expansion `T4` | Reader-purchase lists `T6` | Affiliate revenue "up 450%" in one year (undated Digiday piece; dollar figure not disclosed) `T3`. 2025 figures unknown |
| **Future plc (Tom's Guide etc.)** | Yes; proprietary Hawk e-commerce platform `F3` | Tom's Guide membership: exclusive discounts, personalised deals, email price alerts `F1` | Yes; programmatic weakness in H1 2026 `F4` | Unknown | Pivot toward creator content `F1` `F5` | Price comparison (Go.Compare) is a separate unit [V] `F6` | Affiliate revenue GBP 76.7M in FY to 30 Sep 2025 (-6%); group revenue GBP 739.2M (-6%) `F1` `F2` |
| **Ziff Davis (CNET, PCMag)** | Yes [AV] | Unknown | Yes [AV] | Editors' Choice is a registered mark; logo use needs permission `Z3` `Z4` | Unknown | Unknown | CNET bought for about $100M (Aug 2024), versus $1.8B paid by CBS in 2008 and $500M paid by Red Ventures in 2020 `Z1` `Z2`. Licensing revenue: unknown |
| **Reviewed (Gannett)** | Was affiliate-driven [AV] | . | . | . | . | . | Closure announced Aug 2024, effective 1 Nov, after an Oct 2023 AI-review controversy; about 73 jobs and the Cambridge lab affected `Rv1` `Rv2` `Rv4` `Rv5`. Wikipedia says it was later sold to StackCommerce; unverified `Rv3` |
| **BabyGearLab / OutdoorGearLab** | Main model [AV] `AV9` | . | Unknown | . | . | . | Unknown |
| **America's Test Kitchen / Serious Eats** | Yes [AV] | ATK paywalled reviews [AV] `AV10` | Serious Eats ad-supported [AV] `AV11` | Unknown | TV / video [AV] | . | Unknown |

### Five monetization lessons for us

1. **Affiliate first, but treat it as rented income.** Every player started with affiliate commissions. The 2024-2026 evidence shows how it erodes:
   - Future's affiliate revenue fell 6% as sessions dropped `F1`.
   - RTINGS moved away from affiliate dependence, citing weak Google and affiliate economics `R1` `R17`.
   - Reviewed closed `Rv1`.

   From day one, build the asset we own: email and WhatsApp subscribers and the price-alert list.
2. **Sell the moment, not just the guide.** Deals, price alerts and seasonal events are where money concentrates:
   - Wirecutter's 65-person Black Friday war room `S15`.
   - Wirecutter's own deals event `S14`.
   - Tom's Guide's membership built on personalised deals and alerts `F1`.

   For a one-person site this must be automated, with a hard rule that only already-recommended products get deal posts.
3. **Memberships only work once trust and data are scarce.**
   - NYT bundles Wirecutter rather than relying on it alone `S1` `S2`.
   - CR gets about 70% of revenue from members, but membership is falling `C2` `C4`.
   - RTINGS gates *data* (measurements and tables), not opinions `R1` `R3`.

   Our future paid tier should be data and tools (price history, alerts, comparison tables, an AI assistant), not the guides themselves.
4. **Trust marks become licensing revenue, but only later and with rules.** CR, GH and PCMag all monetize badges or seals `C12` `C14` `G1` `G3` `Z4`. Even CR keeps its value label ("Smart Buy") unlicensed to protect credibility `C6`. For us: no paid badges until the brand has authority, and if we ever license, it must be after the result is published, at a flat fee, with no influence on results.
5. **Licensing to platforms and AI is the newest line.** NYT's growth in Q3 2025 came mainly from licensing, including Amazon's AI deal `S9` `S26`. RTINGS lists content licensing as a revenue source `R2`. A structured, well-sourced Brazilian product dataset (prices, our test results, consensus summaries) could later be licensed. Keep our data clean, structured and owned from day one.

---

## 4. Trust / E-E-A-T and what Google currently rewards for product reviews

### 4.1 Google's own guidance (primary sources)

Paraphrased from Google's "Write high quality reviews" documentation `Gg1` and the 2021 product-reviews-update posts `Gg2` `Gg3`:
- Judge the product from the user's point of view.
- Show expertise in the subject.
- Back it with evidence of your own experience: visuals, audio, links.
- Give quantitative measurements across performance categories.
- Explain what sets it apart from competitors.
- Cover comparable alternatives and which suits which use.
- Lay out benefits and drawbacks based on your own original research.
- Describe how it changed from previous versions.
- Focus on the decision-making factors that matter for that type of product.
- Explain design choices and their effect on users, beyond what the manufacturer says.
- Link to helpful resources.
- Consider linking to several sellers so readers can choose `Gg2`.
- When you call something "best", say why, with first-hand evidence.
- Make ranked lists useful on their own even if separate full reviews exist.
- Quality and originality matter more than length `Gg1` `Gg2`.
- This guidance covers editorial review pages, not user-generated reviews `Gg20`.

Other Google guidance:
- **Reviews system is now continuous.** The Nov 2023 reviews update was the last one announced. Google now improves the reviews system on an ongoing basis without announcing updates, so ranking changes can show up at any time `Gg8` `Gg9`.
- **Helpful, people-first content.** Google's self-assessment asks **Who** made the content (clear authorship that signals E-E-A-T), **How** it was made (for reviews, show the testing process and evidence; say so clearly if automation or AI was used) and **Why** it exists (to help people, not to rank) `Gg4`. The exact wording on automation disclosure is [AV]. "Experience" was added to E-A-T on 15 Dec 2022 `Gg21`. E-E-A-T itself is not a single ranking factor `Gg4`.
- **Spam policies (March 2024), critical for an autonomous site.**
  - "Scaled content abuse" covers generating many pages mainly to manipulate rankings, however they are produced: automation, humans or both `Gg5` `Gg6`.
  - "Site reputation abuse" covers third-party content placed on a strong host site to exploit its rankings `Gg5`. It was tightened in Nov 2024 to cover third-party content even with first-party oversight `Gg7`. This hit Forbes Vetted, CNN Underscored, WSJ Buy Side and others `Gg15` `Gg17`. Forbes stopped using freelancers for Vetted `Gg16`.
  - Google says the policy is not aimed at affiliate content as such `Gg7`.
- **AI Overviews and AI Mode.**
  - Google says the usual SEO fundamentals carry over. Snippet controls (nosnippet, max-snippet, data-nosnippet, noindex) apply to AI features `Gg10`.
  - There are no extra technical requirements to appear beyond being indexed and eligible for a snippet `Gg11`.
  - The May 2026 guide "Optimizing your website for generative AI features on Google Search" says llms.txt, special chunking, AI-specific rewriting and special schema are **not** needed. Unique, compelling, crawlable content is what counts `Gg12` `Gg13` `Gg14`.
- **Sponsored links and FAQ.** Affiliate links should be marked `rel="sponsored"` [AV] `AV1`. FAQ rich results were restricted in 2023 [AV] `AV2`.

### 4.2 How the US players responded (2023-2026)

- **Doubling down on first-hand testing and disclosure:**
  - RTINGS states it buys every unit and versions its methodology `R6` `R10`.
  - Wirecutter refreshed its "How we make money" page in Mar 2026 `S6`.
  - CR published a plain-language explainer of all its labels in Feb 2026 `C6`.
- **Gating data:** RTINGS put full results behind membership, explicitly citing Google dependence and AI scraping `R1` `R17`.
- **Diversifying away from search:**
  - Future pushed creators, registrations and membership `F1` `F5`.
  - CR's membership model "shields revenue as traffic declines" `C4`.
  - NYT leaned on bundles and licensing `S2` `S9`.
- **Cutting freelance / third-party review content:** Forbes Vetted `Gg16`.
- **Collateral damage to small independent sites:**
  - HouseFresh (an independent air-purifier review site) reported losing about 91% of its Google traffic `Gg18`.
  - It reported a recovery above its pre-2023 peak by Oct 2025 `Gg19`.
  - A Moz study cited there associated lower "brand authority" with being hit `Gg19`.
  - What follows: brand signals (people searching our name, newsletter, social, press) matter, not just on-page work.

### 4.3 Trust checklist for our site (derived)

1. Every guide carries an evidence tier (2.3), a dated changelog, the author, and a methodology link with a version number.
2. Hands-on proof: Melissa's own photos and video of the unit in her home; measurements wherever possible.
3. An "aggregated" claim always links to its source. We never present others' lab numbers as ours.
4. AI-use disclosure on every page in a short line, plus a full policy page `Gg4`.
5. **Publish fewer, better pages.** Do not mass-generate "best X for Y" or "X vs Y" pages without unique data, because that is scaled content abuse `Gg5`.
6. Disclose that we earn commissions, at the top, in our own words. This is also legally required in Brazil: advertising must be identifiable (CDC art. 36) [AV] `AV5`, and the CONAR influencer guide applies [AV] `AV4`.
7. Unit source disclosure (bought / lent / sample) for every hands-on test (C1).
8. Multiple retailers in every price box `Gg2`. Show the price-check timestamp.
9. Corrections policy and an "report an error" form.
10. Brand building outside Google: newsletter, WhatsApp, Instagram, Reels and TikTok, Brazilian press.

---

## 5. Growth tactics

| Tactic | Who does it (evidence) | How we would run it (lean, mostly automated) | P |
|---|---|---|---|
| **Newsletters** | Wirecutter: two free newsletters, with subscriber-gated links `S13`; deals newsletter up six-fold to about 100k (older figure) `S14`. RTINGS newsletters `R13` | Weekly automated digest: new or updated picks, real price drops on picks, Melissa's note. A separate opt-in deals alert. Melissa approves in 10 minutes | P0 |
| **Deals posts and deals hub** | Wirecutter Deals team tracks price drops on its picks `S4` and uses internal price alerts `S16`. Tom's Guide personalised deals `F1`. RTINGS member deals `R5` | Pipeline: price-history service → flag drops below the trailing 90-day low → only for recommended items → auto-draft → Melissa one-click approve. Publish "why this is a real deal" with a price chart | P0 |
| **Price-drop alerts** | Tom's Guide (membership) `F1` | Free at launch (the email/WhatsApp list is the asset). A membership could add power-user alerts later | P0 |
| **Black Friday / seasonal war room** | Wirecutter 65-person war room `S15`; own "deals day" `S14`. CNN Underscored Deals Fest `O7` | Automated "verified deals" hub with price-history proof, prepared 6 weeks ahead. Brazil calendar (general knowledge, check exact dates yearly): back-to-school (Jan-Feb), Dia do Consumidor (15 Mar), Dia das Mães (May), Dia dos Namorados (12 Jun), Prime Day (Jul) [AV], Dia dos Pais (Aug), Dia das Crianças (12 Oct), 11.11, Black Friday (Nov), Natal (Dec) | P0 |
| **Gift guides** | Strategist known for them `T1`. GH, Tom's Guide and others [AV] | Templated per date and price band (R$100 / R$300 / R$500+), built only from existing picks | P0 |
| **"Most popular" lists** | Wirecutter annual top-100 `S12`. Strategist reader top-10 `T6` | Monthly and annual lists generated from affiliate data. Near-zero effort, very shareable | P1 |
| **Podcast** | The Wirecutter Show (Aug 2024), corporate-sponsored `S17` | Later: short audio or video episodes | P2 |
| **Syndication** | Wirecutter runs on other publishers' sites `S18` `S24` | Later: offer Brazilian portals a weekly "melhores compras" column, linking back | P2 |
| **Aggregator / social distribution** | Wirecutter on Flipboard `S25` | WhatsApp Channel (Brazil-specific strength) [AV], Instagram carousels and Reels, TikTok short tests, Pinterest for home and kitchen | P1 |
| **YouTube / short video** | RTINGS YouTube channel [AV] `AV13` | Melissa's 60-second test clips, which double as Google "evidence of experience" `Gg1` | P1 |
| **Community suggestions** | RTINGS "suggest a product" page `R14` | Voting widget; top requests feed Melissa's test queue | P1 |
| **AI assistant** | AskCR, with free trial questions to convert users `C17` `C18` | "Pergunte" over our own database, with citations. Later, possibly a paid tier | P1-P2 |
| **AI-search visibility** | Google: just be crawlable, unique and snippet-eligible `Gg11` `Gg12` | Server-rendered pages, clean product data, no blocking of Google's crawler. Decide separately on AI crawlers (RTINGS chose gating `R17`) | P0 |
| **Vertical expansion** | Wirecutter moved into style `S19` | Start with home, kitchen, baby and small appliances (Melissa can test at home); expand later | P2 |

---

## 6. IP no-go zones

Not legal advice. Have a Brazilian IP lawyer check our final name and logo with INPI. Brazilian law protects trademarks under the Industrial Property Law (Lei 9.279/1996), whose art. 195 covers unfair competition, including confusing imitation. Copyright falls under Lei 9.610/1998 [AV] `AV6` `AV7`.

### 6.1 Names and marks: do not use, translate or imitate

- **Wirecutter, The Wirecutter, NYT, The New York Times**, and any "-cutter" sound-alike or literal Portuguese translation of "wire cutter" used as our name or a section name. Wirecutter is a known NYT brand `S7` `S20`.
- **RTINGS** and "RTINGS.com Membership / Insider" as branding `R1`.
- **Consumer Reports, CR, Consumers Union, "CR Best Buy", "CR Smart Buy", "CR Recommended", "Top Pick" in CR's styling, "Best Brand", "#1 in Reliability".** CR enforces a No Commercial Use policy covering its ratings, content and trademarks `C11`. Its labels are defined and licensed by CR `C6` `C10` `C14`. Do **not** quote CR ratings in commercial or affiliate contexts or in ads. At most, mention as fact that CR tested something and link to it, without reproducing scores `C11`. (New York's §397 also bars using a nonprofit tester's name or results in advertising without authorisation; that is US law, but it shows the risk `C11`.)
- **Good Housekeeping, the GH Seal, Good Housekeeping Institute, "Nutritionist Approved"** `G1` `G3` `G8`. Never show a round "seal of approval" badge that looks like theirs.
- **PCMag "Editors' Choice" in its registered stylised form** (a red rectangle with yellow lettering is part of a registered mark) `Z3`, and "Readers' Choice" `Z5`. Do not name our award "Editors' Choice" or "Escolha do Editor" in a similar badge.
- **The Strategist**, and its series names used as series branding: "Best in Class", "What I Can't Live Without" `T1`.
- **America's Test Kitchen / ATK / Serious Eats, Tom's Guide, CNET, The Verge, Engadget, BabyGearLab, OutdoorGearLab** names and badge marks [AV].

### 6.2 Phrases

- **Never translate the competitors' signature heading set word for word and use it as a block.** Examples: "why you should trust us", "who this is for", "how we picked and tested", "flaws but not dealbreakers", "the competition", "what to look forward to", the "our pick / budget pick / upgrade pick" trio, Wirecutter's standard commission line `S6`, and CR's label names.
  - Short functional headings are generally weak IP.
  - But copying the *complete combination* together with layout and look builds a confusion / passing-off case.
  - Write our own vocabulary and keep a style sheet. Starting proposals: "Por que confiar", "Para quem é (e para quem não é)", "Como escolhemos", "O que poderia ser melhor", "O que mais avaliamos", "O que vem por aí"; pick roles "A melhor para a maioria", "Gasta menos, entrega muito", "Vale o investimento", "Para casos específicos".
- **No copied text, ever**, from any competitor, including "light paraphrase" of their guides. Our guides come from our own notes and data.

### 6.3 Content and data

- **Test data, charts and photos** from RTINGS, CR and others are their work. RTINGS gated its results partly to stop AI reuse `R17`.
  - Do not scrape or republish their tables, charts or scores in bulk.
  - Cite a finding in our own words with a link.
  - Use our own photos or licensed press kits only.
- **Retailer reviews (Amazon, Mercado Livre, Magalu, Shopee):** each reviewer's text is their own copyrighted work, and reviewer names are personal data under Brazil's data-protection law (LGPD) [AV] `AV15`.
  - Use aggregate signals (average rating, count, recurring complaint themes we summarise).
  - Quote at most a short excerpt with attribution, not bulk copies.
  - Retailer affiliate agreements restrict how prices and content are shown and refreshed; read the Amazon Associados agreement before showing prices [AV] `AV8`.
- **Manufacturer photos and logos:** use them only under press-kit terms, or replace them with our own photos.

### 6.4 Visual identity (trade dress)

- Do not reproduce the **overall look** of Wirecutter or NYT. That means no NYT-style blackletter or condensed-serif wordmark and no imitation of NYT typography. The same goes for any other competitor's **combination** of palette, typefaces, pick-card layout and badge shapes. Any one functional element (a summary box, a price button) is fine; the cloned whole is the risk. NYT typography and palette details were not checked this session [AV].
- **Badges:**
  - No circular "seal" (GH) `G1`.
  - No red rectangle with yellow text (PCMag) `Z3`.
  - No copy of CR's label badge styling `C6`.
  - No RTINGS-style score dials in its colours [AV].
  - Design our own badge family, especially the three evidence tiers (2.3).
- **Domain and social handles:** nothing containing a competitor mark, e.g. no "wirecutterbr" or "cr-brasil".

### 6.5 Business practices that are legal or IP risks

- **Warranty-backed seal** (like GH's): EVITAR, because of liability and the CDC `G1` `AV5`.
- **Fake or incentivised reviews, undisclosed samples:** EVITAR. The US FTC rule is a benchmark [AV] `AV3`; in Brazil, CDC and CONAR apply [AV] `AV4` `AV5`.
- **Hosting third-party "partner" review content to borrow our ranking:** EVITAR (site reputation abuse) `Gg7`.

---

## 7. Top-25 features for a lean, mostly autonomous Brazilian site

Ranked by (revenue impact + trust impact + search fit) relative to setup effort and Melissa's ongoing hours. "Auto" means the pipeline does it and Melissa approves; "M" means it needs Melissa's hands.

| Rank | Feature | Why | Auto / M | Refs |
|---|---|---|---|---|
| 1 | **Category guide template** with our own headings and the evidence-tier system ("Testado em casa / Consenso / Pesquisa") | Core product; matches Google's review criteria while staying honest | Auto drafts, M approves | `S11` `Gg1` |
| 2 | **Multi-retailer price box** (Amazon BR, Mercado Livre, Magalu, etc.) with live prices, `rel="sponsored"` and a timestamp | Main revenue; Google recommends multiple sellers | Auto | `Gg2` `AV1` |
| 3 | **Ethics pages:** how we make money, how we test, AI-use policy, labels explained, corrections | Trust + E-E-A-T; cheap, one-time | M once | `S6` `R2` `C6` `Gg4` |
| 4 | **Melissa's hands-on protocol:** a checklist per category, own photos and video, unit-source disclosure | The one thing AI and aggregators cannot copy; Google "experience" | M | `Gg1` `R10` |
| 5 | **Consensus engine:** structured summaries of cited expert and lab reviews plus owner-review signals, always linked, never copied | Coverage without a lab; Wirecutter-style candidate narrowing | Auto, M spot-checks | `S7` |
| 6 | **Price history + price-drop alerts** (email + WhatsApp/Telegram) | Owned audience; Brazil fake-discount distrust; future membership hook | Auto | `F1` |
| 7 | **Verified-deals feed**, only for recommended products, with a price-history chart | Deal posts drive large revenue | Auto, M one-click | `S4` `S15` |
| 8 | **Weekly newsletter** (picks + verified deals + Melissa's note) | The most valuable owned channel | Auto, M 10 min | `S13` `S14` |
| 9 | **Visible changelog + "price checked at" + automatic staleness checks** (out-of-stock, price jumps, replaced models) | Freshness signals; autonomy | Auto | `R15` |
| 10 | **Seasonal hubs** (Black Friday, Dia das Mães, Natal, etc.) generated from existing picks | Peaks are where the money is | Auto | `S14` `S15` |
| 11 | **Gift guides** by occasion and price band in R$ | Proven traffic format | Auto | `T1` |
| 12 | **Author page and "Na casa da Melissa" column** (what she actually uses) | E-E-A-T "Who"; personality | M | `C19` `T1` `Gg4` |
| 13 | **"O que mais avaliamos" section**, auto-built from the candidate table with reasons | Breadth proof; long-tail searches | Auto | `S11` |
| 14 | **"Para quem é / não é" + "O que poderia ser melhor"** blocks | Honesty; fewer returns | Auto drafts | `S11` `Gg1` |
| 15 | **Methodology pages with version numbers + public changelog** | RTINGS-grade transparency | M once, then Auto | `R6` |
| 16 | **Structured data + fast, crawlable, server-rendered pages** | Required for Google and AI features | Auto | `Gg11` `Gg12` |
| 17 | **Reader "what should we test next" voting** | Demand signal; community | Auto | `R14` |
| 18 | **"Mais comprados pelos leitores"** monthly and annual lists from affiliate data | Zero-effort viral format | Auto | `S12` `T6` |
| 19 | **Comparison pages (X vs Y)**, only where we have data on both | Search demand without thin pages | Auto, gated | `R18` `Gg5` |
| 20 | **Spec / score table per category** with filters | Useful tool; future member feature | Auto | `R3` |
| 21 | **Brazil-specific blocks:** voltage, Inmetro certification where applicable, warranty and support network, retailer reputation signals [AV] | Real local value add (what US sites can't give) | Auto + M | [AV] |
| 22 | **Short-form video** of Melissa's tests (Reels / TikTok / Shorts) | Brand demand outside Google; evidence | M | `Gg1` `Gg19` |
| 23 | **"O que vem por aí" + "Cuidados e manutenção"** sections | Evergreen value; freshness | Auto | [AV] |
| 24 | **"Pergunte" AI assistant** grounded in our own database with citations | AskCR-style engagement; later monetizable | Auto | `C16` `C18` |
| 25 | **Later levers:** membership ("clube" with data and alert power tools), syndication to Brazilian portals, unpaid annual awards. Brand licensing only with strict rules | Diversification once traffic exists | P2 | `R1` `S18` `C12` |

---

## 8. Brazil adaptation notes (quick list)

These are context items. Verify each before building.
- **Affiliate programmes to integrate:** Amazon Associados BR, Mercado Livre, Magalu, Shopee, and affiliate networks for other retailers. Read each operating agreement for price-display and link rules [AV] `AV8`.
- **Disclosure law:** CDC art. 36 (advertising must be identifiable) and the CONAR influencer guide (2021). Our commission disclosure and any sample or loan disclosure must be clear and up front [AV] `AV4` `AV5`.
- **Data protection (LGPD):** applies to email and WhatsApp lists and to any reviewer names we handle [AV] `AV15`.
- **Local value that US sites cannot offer:** voltage (110V/220V), local warranty and authorised service, Inmetro safety certification where applicable, Brazil-specific model codes, and price in R$ with installment ("parcelado") context [AV].

---

## 9. Gaps: what still needs checking (search budget ran out)

1. Verify all [AV] items, especially:
   - Wirecutter's current section names ("what to look forward to", "care and maintenance", "the competition") and its sample policy.
   - Wirecutter's current gift-guide branding.
   - BabyGearLab / OutdoorGearLab purchasing and test approach `AV9`.
   - ATK and Serious Eats business models `AV10` `AV11`.
   - The Verge and Engadget guide formats `AV12`.
   - RTINGS YouTube `AV13`.
2. **Newer AI-era review and shopping players (2025-2026):** e.g. AI shopping inside ChatGPT, Perplexity and Google AI Mode, and AI review-aggregator startups. These could not be researched this session; run a dedicated search.
3. **Current prices:** RTINGS membership `R4` and Wirecutter standalone (2021 figure) `S1`.
4. **Wirecutter visual identity specifics**, for the trade-dress checklist.
5. **Reviewed's post-closure status** (sale to StackCommerce?) `Rv3`.

---

## 10. References

### Wirecutter / NYT
- S1. Expertclick reprint of NYT release on the Wirecutter metered paywall ($5/4 weeks, $40/yr): https://www.expertclick.com/NewsRelease/The-New-York-Times-Puts-Wirecutter-Behind-Metered-Paywall,2021260880.aspx
- S2. Axios, NYT family subscription plans (Wirecutter in bundle or standalone), 2025-09-08: https://www.axios.com/2025/09/08/nyt-family-subscription-plans
- S3. Digiday, NYT family plan pricing: https://digiday.com/media/how-the-new-york-times-is-betting-on-a-new-family-plan-to-grow-its-digital-subscriber-base-and-revenue
- S4. NYT Help Center, Wirecutter Product Recommendations: https://thenewyorktimeshelpcenter.helpjuice.com/21869802882580-Wirecutter/21870729656596-Wirecutter-Product-Recommendations
- S5. Reddit IAmA with Wirecutter's headphone writer (editorial/commerce separation; links added after picks): https://www.reddit.com/r/IAmA/comments/1fuj69w/ (mirror seen: https://libreddit.0x0c.link/r/IAmA/comments/1fuj69w/im_the_headphone_expert_at_wirecutter_the_new/lq1joyi)
- S6. Affiverse, on Wirecutter's "How We Make Money" update (3 Mar 2026): https://www.affiversemedia.com/wirecutter-just-made-the-case-for-radical-transparency-most-publishers-wont-follow-it/
- S7. Wikipedia, Wirecutter (website) (acquisition, 2021 paywall, uses other reviews to narrow candidates, $150M transactions in 2015): https://en.wikipedia.org/wiki/Wirecutter_(website)
- S8. NYT Co. Q2 2025 results (8-K): https://www.sec.gov/Archives/edgar/data/71691/000007169125000117/pressrelease06302025.htm
- S9. NYT Co. Q3 2025 results (8-K): https://www.sec.gov/Archives/edgar/data/71691/000007169125000124/pressrelease09302025.htm
- S10. NYT Q2 2025 prepared remarks: https://s23.q4cdn.com/152113917/files/doc_events/2025/Aug/06/Q2-2025-Prepared-Remarks.pdf
- S11. Repost of Wirecutter's "The Anatomy of a Wirecutter Guide" (core sections; 17,000-word example): https://trustedreviews4onlineproduct.blogspot.com/2024/01/the-anatomy-of-wirecutter-guide.html
- S12. Repost of Wirecutter "The 100 Most Popular Products of 2025" (4,000+ products tested in 2025): https://www.sawyer.com/blog/new-york-times-wirecutter-the-100-most-popular-products-of-2025
- S13. NYT Help Center, Wirecutter Newsletters: https://thenewyorktimeshelpcenter.helpjuice.com/21869802882580-Wirecutter/21870757912084-Wirecutter-Newsletters
- S14. Digiday, "Wirecutter will launch its own deals event Aug. 21" (deals newsletter about 100k, 6x): https://digiday.com/media/wirecutter-will-launch-deals-event-aug-21/
- S15. Digiday, "Inside Wirecutter's 65-person Black Friday war room": https://digiday.com/media/inside-wirecutters-65-person-black-friday-war-room/
- S16. The Wirecutter Show transcript, "Don't Get Swindled on Black Friday" (price alerts): https://podcasts.happyscribe.com/the-wirecutter-show/don-t-get-swindled-on-black-friday
- S17. Axios, "NYT to debut weekly Wirecutter podcast" (2024-08-14): https://www.axios.com/2024/08/14/wirecutter-podcast-new-york-times
- S18. Digiday, "Why The Wirecutter lets other publishers run its product reviews": https://digiday.com/media/wirecutter-lets-publishers-run-product-reviews
- S19. Glossy, Wirecutter expanding to style: https://www.glossy.co/fashion/the-new-york-times-wirecutter-is-expanding-its-focus-to-style/
- S20. Nieman Lab, NYT buying Wirecutter for $30M (2016): https://niemanlab.org/2016/10/the-new-york-times-is-buying-the-gadget-and-technology-review-site-the-wirecutter-for-30-million
- S21. Fortune, NYT-Wirecutter deal analysis (2016): https://fortune.com/2016/10/24/nyt-wirecutter
- S22. Axios, NYT exploring a Wirecutter subscription (2020): https://www.axios.com/2020/08/11/wirecutter-subscription-new-york-times
- S23. The Ringer, critique of affiliate recommendation sites (2019): https://www.theringer.com/tech/2019/6/13/18663462/wirecutter-strategist-recommendation-sites-amazon-reviews
- S24. Engadget author page "The Wirecutter" (syndication): https://www.engadget.com/author/the-wirecutter/
- S25. Wirecutter on Flipboard: https://amp.flipboard.com/@wirecutter/make-the-most-out-of-your-money-am12u64fz
- S26. Finviz/Zacks, NYT Q3 2025 analysis (first full quarter of the Amazon AI agreement): https://finviz.com/news/221070/the-new-york-times-q3-earnings-beat-confirms-digital-strategy-success

### RTINGS
- R1. RTINGS, "Revamping Our Membership Program" (31 Mar 2026): https://rtings.com/company/revamping-our-membership-program
- R2. RTINGS, How We Make Money: https://www.rtings.com/company/how-we-make-money
- R3. RTINGS, Insider / membership page (early access contents): https://rtings.com/insider
- R4. RTINGS, Join page (pricing snippets): https://www.rtings.com/join
- R5. RTINGS, Member-Exclusive Deals: https://www.rtings.com/membership/exclusive-deals
- R6. RTINGS, Test Benches and Scoring System: https://rtings.com/company/test-benches-and-scoring-system
- R7. RTINGS, Monitor Test Bench 2.0 changelog (26 May 2025): https://www.rtings.com/monitor/tests/changelogs/2-0
- R8. RTINGS, TV Test Bench 2.0 changelog: https://rtings.com/tv/tests/changelogs/2-0
- R9. RTINGS, Monitor Test Bench 1.2 changelog: https://rtings.com/monitor/tests/changelogs/1-2
- R10. RTINGS, About Us (buys all products, resells units, Montreal lab, 40,000 sq ft): https://rtings.com/company/about-us
- R11. RTINGS, "You Might Start Seeing Ads On RTINGS.com": https://www.rtings.com/company/learn/monetization-and-ads
- R12. RTINGS, Out-of-Spec Policy: https://rtings.com/company/out-of-spec-policy
- R13. RTINGS, Newsletters: https://www.rtings.com/newsletters
- R14. RTINGS, TV suggestions: https://rtings.com/tv/suggestions
- R15. RTINGS, TV discussions: https://www.rtings.com/tv/discussions ; example article-updates thread: https://rtings.com/discussions/IAKnGRanPkgwqnNx/article-updates-lg-ut8000
- R16. Fast Company profile of RTINGS (affiliate as main revenue, about 2023): https://www.fastcompany.com/90986256/rtings-tv-reviews-cedric-demers
- R17. Back2Gaming, RTINGS locks full test results behind a paywall to combat AI scraping: https://www.back2gaming.com/news/rtings-locks-full-test-results-behind-a-paywall-to-combat-ai-scraping/
- R18. RTINGS, comparison-updates discussion example: https://rtings.com/discussions/7RlBjlcSJ-NMIs4V/comparison-updates-nikon-z-50-vs-nikon-z-50ii

### Consumer Reports
- C1. CR Annual Report 2025, financials: https://www.consumerreports.org/annual-report/2025/financials
- C2. CR Annual Report 2026, financials: https://www.consumerreports.org/annual-report/2026/financials/
- C3. InfluenceWatch, Consumer Reports: https://www.influencewatch.org/non-profit/consumer-reports/
- C4. What's New in Publishing, "Consumer Reports' Membership Model Shields Revenue as Traffic Declines": https://whatsnewinpublishing.substack.com/p/consumer-reports-membership-model
- C5. Digiday on CR membership tiers: https://digiday.com/?p=284269
- C6. CR press release, "Labels explained: Recommended, Top Pick, Best Brand, Best Of and Smart Buy" (Feb 2026): https://www.consumerreports.org/media-room/press-releases/2026/02/consumer-reports-labels-explained-recommended-top-pick-best-brand-best-of-and-smart-buy
- C7. CR Buying Guide 2021 ("CR Best Buy"): https://article.images.consumerreports.org/prod/content/dam/CRO-Images-2020/Buying%20Guide/Consumer_Reports_2021_Buying_Guide
- C8. CR Buying Guide 2024 ("CR Smart Buy"): https://article.images.consumerreports.org/image/upload/v1699303073/prod/content/dam/CRO-Images-2023/Buying%20Guide/Consumer_Reports_Buying_Guide_2024.pdf
- C9. CR Predicted Reliability Methodology: https://article.images.consumerreports.org/prod/content/dam/cro/corporate/Predicted%20Reliability%20Methodology
- C10. CR press release, new "#1 in Reliability" badge (Oct 2026): https://www.consumerreports.org/media-room/press-releases/2026/10/consumer-reports-launches-new-1-in-reliability-badge-to-help-shoppers-find-long-lasting-kitchen-appliances/
- C11. CR No Commercial Use Policy: https://www.consumerreports.org/about-us/policies-and-financials/no-commercial-use-policy
- C12. Retail Brew, why CR lifted its ban on mentioning ratings in ads (2024): https://www.retailbrew.com/stories/2024/07/29/why-consumer-reports-lifted-its-decades-long-ban-on-mentioning-ratings-in-ads
- C13. Mouseprint, CR relaxes non-commercialization policy (2024): https://www.mouseprint.org/2024/06/03/consumer-reports-relaxes-its-non-commercialization-policy/
- C14. CR Brand Licensing: https://www.consumerreports.org/brand-licensing/
- C15. Retail Brew, CR hopes brands will pay to boast about reliability: https://www.retailbrew.com/stories/why-consumer-reports-hopes-brands-will-pay-to-boast-about-reliability
- C16. CR Innovation, "Making Conversation: AskCR is here": https://innovation.consumerreports.org/making-conversation-askcr-is-here/
- C17. CR Innovation, "One Million AskCR Questions": https://innovation.consumerreports.org/one-million-askcr-questions-and-counting/
- C18. CR Innovation, "Two Million Questions in AskCR": https://innovation.consumerreports.org/?p=11491
- C19. CR, staffers' favourite things: https://www.consumerreports.org/money/cr-staffers-favorite-things-a1138328333/
- C20. CR press release, licensing programme (Feb 2021): https://www.consumerreports.org/media-room/press-releases/2021/02/consumer-reports-brings-independent-recommendations-to-more-people-with-innovative-new-program/
- C21. CR Innovation, "A Responsible Approach to Generative AI Development: It's Evaluation-Driven": https://innovation.consumerreports.org/a-responsible-approach-to-generative-ai-development-its-evaluation-driven

### Good Housekeeping
- G1. GH Seal FAQs (Yahoo syndication): https://www.yahoo.com/lifestyle/good-housekeeping-seal-faqs-193500894.html
- G2. "How the GH Limited Warranty Seal Protects You" (AOL syndication): https://www.aol.com/gh-limited-warranty-seal-protects-100000534.html
- G3. Licensing International, Hearst / GH licensing with the Seal: https://licensinginternational.org/?p=83756
- G4. GH awards FAQ (as quoted by a brand page): https://home.ulike.com/blogs/blog/good-housekeeping-awards
- G5. TODAY, GH Cleaning Awards 2026: https://www.today.com/shop/good-housekeeping-cleaning-awards-2026-rcna352219
- G6. PR Newswire, GH Seal 115th anniversary and Institute tours: https://www.prnewswire.com/news-releases/good-housekeeping-celebrated-115th-anniversary-of-iconic-good-housekeeping-seal-with-exclusive-tours-of-the-good-housekeeping-institute-302280827.html
- G7. Trellis, critique of the Green GH Seal: https://trellis.net/article/look-inside-good-housekeepings-green-seal/
- G8. Prepared Foods, GH "Nutritionist Approved" emblem: https://www.preparedfoods.com/articles/118953-good-housekeeping-nutritionist-approved-emblem
- G9. GH beauty awards, "tested nearly 1,000 products" (AOL syndication): https://www.aol.com/tested-nearly-1-000-beauty-120000934.html

### The Strategist
- T1. Wikipedia, The Strategist (Best in Class 2021, What I Can't Live Without, gift guides, affiliate model): https://en.wikipedia.com/wiki/The_Strategist
- T2. AdExchanger, New York Media CRO interview (affiliate + direct deals): https://www.adexchanger.com/the-sell-sider/new-york-medias-cro-bets-local-mags-broader-digital-play/
- T3. Digiday, New York magazine tackling e-commerce (450% affiliate growth): https://digiday.com/media/new-york-magazine-tackling-e-commerce/
- T4. Digiday, Strategist UK expansion: https://digiday.com/media/strategist-eyeing-global-expansion-stiffening-competition-gets-makeover/
- T5. Digiday, Strategist holiday pop-up store: https://digiday.com/retail/new-york-media-strategist-holiday-pop-store
- T6. Repost, "What Strategist Readers Are Buying": https://sawyer.com/blog/what-strategist-readers-are-buying-egyptian-musk-oil-and-jumpsuits-2

### Future plc / Ziff Davis / Reviewed / other trust pages
- F1. Press Gazette, Future boosts creator content, personal buying advice and registrations (affiliate GBP 76.7M; Tom's Guide membership): https://pressgazette.co.uk/publishers/digital-journalism/future-boosts-creator-content-personal-buying-advice-and-registrations/
- F2. Future plc FY2025 results (RNS): https://www.lse.co.uk/rns/2025-full-year-results-hdq7s84991uxqvh.html
- F3. Future plc investor relations (Hawk platform): https://futureplc.com/investor-relations/
- F4. Future plc 2026 half-year results: https://futureplc.com/wp-content/uploads/2026/05/Future-plc-2026-HALF-YEAR-RESULTS.pdf
- F5. Press Gazette, Future takes action on "Google zero": https://pressgazette.co.uk/publishers/magazines/future-takes-action-on-google-zero-as-revenue-declines/
- F6. Nasdaq, Future H2 earnings call highlights (Go.Compare): https://www.nasdaq.com/articles/future-h2-earnings-call-highlights
- Z1. Axios, Red Ventures sells CNET to Ziff Davis (2024-08-06): https://www.axios.com/2024/08/06/cnet-ziff-davis-red-ventures
- Z2. MediaPost, Ziff Davis to purchase CNET for $100M: https://www.mediapost.com/publications/article/398309/ziff-davis-to-purchase-cnet-for-100-million.html
- Z3. Justia Trademarks, "PC PCMAG.COM EDITORS' CHOICE": https://trademarks.justia.com/870/74/pc-pcmag-com-editors-87074333.html
- Z4. PCMag contact page, logo and award logo permissions (2022 archive): https://webcf.waybackmachine.org/web/20220520000624/https://www.pcmag.com/about/contact-pcmag
- Z5. Justia Trademarks, "PC PCMAG.COM READERS' CHOICE": https://trademarks.justia.com/871/40/pc-pcmag-com-readers-87140981.html
- Rv1. MediaPost, Gannett closes Reviewed: https://www.mediapost.com/publications/article/398833/bad-reviewed-gannett-closes-its-product-review-si.html
- Rv2. The Harvard Crimson, Reviewed's Cambridge site closes: https://thecrimson.com/article/2024/9/5/reviewed-site-cambridge-closes
- Rv3. Wikipedia, Reviewed (website): https://en.wikipedia.org/wiki/Reviewed_(website)
- Rv4. Slashdot (citing The Verge), Gannett shuttering site accused of AI product reviews: https://tech.slashdot.org/story/24/08/27/178211/gannett-is-shuttering-site-accused-of-publishing-ai-product-reviews
- Rv5. NewsGuild statement on Reviewed shutdown: https://newsguild.org/?p=27484
- Rv6. A Media Operator, analysis of Reviewed shutdown: https://www.amediaoperator.com/analysis/gannett-shutting-down-reviewed-is-unsurprising-and-more-will-follow/
- O1. Engadget/Yahoo, How we test and ethics statement: https://autos.yahoo.com/how-we-test-and-ethics-statement-213125639.html
- O2. NBC Select, About Us: https://www.nbcnews.com/select/shopping/about-ncna1280612
- O3. CBS Essentials, how we choose products: https://www.cbsnews.com/essentials/cbs-essentials-how-we-choose-products/
- O4. TIME Stamped, How we make money: https://time.com/shopping/how-we-make-money/
- O5. Reader's Digest, How we test: https://rd.com/?p=1901314
- O6. BestReviews, How we test: https://bestreviews.com/about-us/how-we-test
- O7. CNN Underscored Deals Fest 2024 (Yahoo syndication): https://www.yahoo.com/lifestyle/deals-fest-2024-15-exclusive-040126826.html
- O8. PCMag editorial mission statement (Yahoo syndication): https://tech.yahoo.com/general/articles/pcmag-editorial-mission-statement-153947398.html

### Google (primary docs first)
- Gg1. Google Search Central, Write high quality reviews: https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews
- Gg2. Google Search Central blog, December 2021 product reviews update and your site: https://developers.google.com/search/blog/2021/12/product-reviews-update-and-your-site
- Gg3. Google Search Central blog, April 2021 product reviews update: https://developers.google.com/search/blog/2021/04/product-reviews-update
- Gg4. Google Search Central, Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Gg5. Google Search Central blog, March 2024 core update and new spam policies: https://developers.google.com/search/blog/2024/03/core-update-spam-policies
- Gg6. Google blog, New ways we're tackling spammy, low-quality content on Search (Mar 2024): https://blog.google/products/search/google-search-update-march-2024/
- Gg7. Google Search Central blog, Updating our site reputation abuse policy (Nov 2024): https://developers.google.com/search/blog/2024/11/site-reputation-abuse
- Gg8. Google Search Status Dashboard, November 2023 reviews update: https://status.search.google.com/incidents/VqRTcmyQCwfpuYeaVNfn
- Gg9. Search Engine Land, Google releases November 2023 reviews update: https://searchengineland.com/google-releases-november-2023-reviews-update-434262
- Gg10. Google Search Central blog, Top ways to ensure your content performs well in Google's AI experiences on Search (May 2025): https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
- Gg11. Google Search Central, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Gg12. Google Search Central, Optimizing your website for generative AI features on Google Search (May 2026): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Gg13. Google Search Central blog, A new resource for optimizing for generative AI in Google Search (May 2026): https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing
- Gg14. Search Engine Land, Google publishes guide on optimizing for generative AI features: https://searchengineland.com/google-publishes-guide-on-optimizing-for-generative-ai-features-477671
- Gg15. Press Gazette, site reputation abuse update hits publisher shopping revenue: https://pressgazette.co.uk/platforms/google-dealt-blow-to-publisher-shopping-revenue-on-eve-of-black-friday-site-reputation-abuse-update/
- Gg16. Search Engine Roundtable, Forbes fires freelancers over site reputation abuse policy: https://www.seroundtable.com/forbes-fires-freelancers-google-site-reputation-abuse-38594.html
- Gg17. Search Engine Land, Google begins enforcement of site reputation abuse policy: https://searchengineland.com/google-begins-enforcement-of-site-reputation-abuse-policy-with-portions-of-sites-being-delisted-440294
- Gg18. Search Engine Land, Small review site lost 91% of Google traffic (HouseFresh): https://searchengineland.com/review-site-google-traffic-affiliate-seo-content-440143
- Gg19. PPC Land, HouseFresh traffic recovery (Oct 2025; Moz brand-authority study): https://ppc.land/housefresh-achieves-notable-traffic-recovery-after-google-algorithm-impacts-2/
- Gg20. Search Engine Journal, Google clarifies product review best practices (not for UGC): https://www.searchenginejournal.com/google-clarifies-product-review-best-practices/467398/
- Gg21. Search Engine Land, E-E-A-T guide (Experience added 15 Dec 2022); anecdotal Dec 2025 core-update analysis: https://searchengineland.com/guide/google-e-e-a-t-for-seo ; https://dev.to/synergistdigitalmedia/googles-december-2025-core-update-the-e-e-a-t-changes-nobody-saw-coming-3j8i

### [AV] to verify (prior knowledge; not re-checked this session)
- AV1. Google, Qualify your outbound links (rel="sponsored"): https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
- AV2. Google, Changes to HowTo and FAQ rich results (Aug 2023): https://developers.google.com/search/blog/2023/08/howto-faq-changes
- AV3. FTC, final rule banning fake reviews and testimonials (Aug 2024): https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials
- AV4. CONAR, Guia de Publicidade por Influenciadores Digitais (2021): http://conar.org.br/pdf/CONAR_Guia-de-Publicidade-Influenciadores_2021-03-11.pdf
- AV5. Código de Defesa do Consumidor, Lei 8.078/1990: https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm
- AV6. Lei da Propriedade Industrial, Lei 9.279/1996: https://www.planalto.gov.br/ccivil_03/leis/l9279.htm
- AV7. Lei de Direitos Autorais, Lei 9.610/1998: https://www.planalto.gov.br/ccivil_03/leis/l9610.htm
- AV8. Amazon Associados (Brasil), operating agreement: https://associados.amazon.com.br/help/operating/agreement
- AV9. OutdoorGearLab about: https://www.outdoorgearlab.com/about-us ; BabyGearLab about: https://www.babygearlab.com/about-us
- AV10. America's Test Kitchen equipment reviews: https://www.americastestkitchen.com/equipment_reviews
- AV11. Serious Eats: https://www.seriouseats.com/
- AV12. Engadget buying guides: https://www.engadget.com/buying-guides/ ; The Verge: https://www.theverge.com/
- AV13. RTINGS YouTube channel: https://www.youtube.com/@rtingsdotcom
- AV15. LGPD, Lei 13.709/2018: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
