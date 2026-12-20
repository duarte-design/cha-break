# 05. Legal, compliance and tax: Brazilian affiliate product-review site

**Prepared:** 2026-12-20, as research support for a US-licensed (NY) in-house lawyer.
**Subject:** A Wirecutter-style, affiliate-funded product-recommendation site run by an individual in Curitiba (PR), with AI agents writing most content and the owner hand-testing some products.
**Status:** Research memo, not legal or tax advice. Every point marked [P] or [U] below needs a check by a Brazilian lawyer (OAB-registered) or a Brazilian accountant (contador, CRC-registered) before anyone relies on it.

## How to read this memo (verification legend)

| Tag | Meaning |
|---|---|
| **[S]** | Confirmed by a web search in this session. Mostly secondary sources (law-firm alerts, trade press, accounting sites), listed in the Sources section. |
| **[P]** | Primary text (statute, decree, regulation, self-regulatory code) as known to the author. **Not re-fetched in this session**, because live page fetching was blocked by the session's network rules. Check the current wording on the official site (planalto.gov.br, conar.org.br, gov.br/anpd, gov.br/inpi) before quoting it. |
| **[H]** | From the owners' own notes (rules last checked 2026-12-02 against Receita Federal sources). |
| **[U]** | Unknown or unverified. Do not rely on it until a Brazilian professional confirms. |

**Research limits.** The shared web-search budget ran out partway through. Direct fetching of propmark.com.br, migalhas.com.br and uai.com.br failed because those hosts are outside the session's allowed network domains. So these points could **not** be checked live: the exact text of the 2026 CONAR guide, ANPD cookie guidance details, the current Inmetro ordinance number for child seats, ANVISA sunscreen resolutions, 2026 INPI fees and wait times, Curitiba ISS rates, and any 2024 to 2026 changes to price-display rules. Each one is marked [U] or [P] where it comes up.

---

## 0. Executive summary

### 0.1 Must do before launch

1. **Disclose affiliate income everywhere, at the point of contact.** CONAR's guide for digital influencers was updated in May 2026. Per law-firm summaries, it now treats commission-based (affiliate) content as **advertising** that must be identified clearly, conspicuously and immediately [S]. CDC art. 36 says the same in statutory terms [P]. That means a disclosure at the top of every page that has affiliate links, a footer line, a "Como ganhamos dinheiro" page, and "#publi" (or "Publicidade") as the **first words** of every deal post on WhatsApp, Telegram and Instagram. The Amazon Associates sentence is also required [S].
2. **Say "testado" only when you actually tested.** Every guide gets a visible evidence label ("Testado por nós", or "Pesquisado, sem teste próprio"). Keep test records: photos, dated notes, methodology. CDC art. 36 sole paragraph requires keeping the factual basis for claims, art. 38 puts the burden of proof on the sponsor, and art. 69 makes failing to organize that basis a crime [P].
3. **No translating or close paraphrasing of Wirecutter or other reviewers.** Translation needs authorization (Lei 9.610/98 art. 29) [P]. Report facts with attribution, use short quotes only, and link to the source. Build this rule into the AI pipeline as a hard guardrail.
4. **Gate the risky categories.** Child car seats: recommend only Inmetro-certified models, check recalls, explain correct use under CTB art. 64 and Contran Resolução 819/2021, and have a human review every seat guide [P]. Leave sunscreen, cosmetics with health claims, supplements and medicines out at launch, or run ANVISA checks first [P]. For telecom gear, recommend only Anatel-homologated products [P].
5. **Set up minimal LGPD compliance.** That means a privacy policy, a data-subject contact channel, cookieless analytics backed by a one-page legitimate-interest assessment, no ad pixels without consent, a double opt-in newsletter with a consent log, vendors that offer ANPD standard contractual clauses, and a simplified record of processing [P].
6. **Follow marketplace program terms on prices, star ratings and images.** Breaching them gets the affiliate account closed, which is the main revenue risk. Show prices with the date and time checked and a "pode mudar" note [P][S].
7. **Publish an "Uso de IA" page.** Human review before publishing, no fake human personas, and no AI-generated images presented as product photos [S].
8. **Clear the brand before buying the domain or designing the logo.** Search INPI and file in classes 41 and 35, plus 42 if budget allows [P].
9. **Register for taxes before meaningful income starts.** Do not force a MEI registration with an occupation that doesn't describe the activity (see 6.2).

### 0.2 Recommended tax setup (for the accountant to confirm)

- **Don't count on MEI.** Accounting sources report that affiliate activity is normally classified under CNAE 7490-1/04 (intermediação e agenciamento de serviços e negócios em geral), which is not on the MEI list. They also say that using "promotor de vendas independente" to fit into MEI is contested and can lead to exclusion with back taxes [S][U].
- **Default target: a sociedade limitada unipessoal (SLU), taxed as a microempresa (ME) under Simples Nacional.** Intermediation and advertising services fall in Anexo V, subject to "fator r" (LC 123/2006, art. 18, §§ 5º-I and 5º-J) [P][S]. If payroll, including the owner's pró-labore, is at least 28% of trailing-12-month revenue, tax moves to Anexo III (6% nominal in the first bracket, versus 15.5% in Anexo V) [P]. The SLU also keeps the owner's CPF off the site, separates her assets, and works with programs that require a CNPJ.
- **Receiving on CPF is acceptable only for a short pilot with small amounts.** Commissions from Brazilian companies should have income tax withheld at source under the progressive table (Lei 7.713/88 art. 7º, II) [P]. Payments from foreign programs go through monthly carnê-leão (art. 8º) [P][H]. From 2026, Lei 15.270/2025 zeroes income tax on monthly taxable income up to R$5,000 [H]. INSS and ISS still apply.
- **Open questions for the accountant** are listed in 6.9.

### 0.3 Red flags

- **Affiliate content now counts as advertising under the 2026 CONAR guide** [S]. "Independent editorial" does not exempt the site from labeling.
- **AI-aggregated content presented as hands-on testing** is deceptive advertising (CDC art. 37) and can be a crime (arts. 66, 67, 69) [P].
- **Translating or summarizing Wirecutter, RTINGS, Consumer Reports or PROTESTE wholesale** is copyright infringement (art. 29) and may be unfair competition (Lei 9.279/96 arts. 195 and 209) [P].
- **Child car seats are safety-critical.** A wrong recommendation can hurt a child and carries the highest liability exposure on the site.
- **A MEI registered under the wrong occupation** risks exclusion from the regime and retroactive tax [S][U].
- **Organizing as a company (PJ) triggers Marco Civil art. 15**: access logs must be kept for 6 months. Strict "no logs" hosting would conflict with that [P].
- **Cross-border exposure.** If any owner has tax obligations in another country, the choice between MEI, an SLU or a plain CPF can have reporting consequences there. Get that reviewed by a cross-border adviser before the entity is chosen. It is not analyzed here.
- **Naming.** Avoid award labels that may belong to PROTESTE, the Brazilian consumer-testing association. "Melhor do Teste" and "Escolha Certa" are, to the author's knowledge, PROTESTE seal names [U]. Also avoid anything that echoes "Wirecutter" or NYT trade dress.

---

## 1. Advertising and disclosure

### 1.1 CDC (Lei 8.078/1990) provisions that matter [P]

| Article | Rule (summary) | Practical effect for the site |
|---|---|---|
| **Art. 29** | For the chapter on commercial practices (offers, advertising), anyone exposed to those practices is treated as a consumer, identifiable or not. | Readers are protected even though they never contract with the site. |
| **Art. 30** | Sufficiently precise information or advertising binds the supplier that runs it **or uses it**, and becomes part of the contract. | Binds the seller, not the affiliate, in the ordinary case. Still, wrong prices or specs on the site create complaint risk (see 2.6). |
| **Art. 31** | Offers must give correct, clear, precise, conspicuous information in Portuguese on characteristics, quality, quantity, composition, price, warranty, expiry, origin, and risks to health and safety. | Applies directly to sellers. It is the benchmark a court or Procon will use for "misleading by omission", especially for safety products. |
| **Art. 36** | Advertising must be run so the consumer identifies it as advertising **easily and immediately**. Sole paragraph: the supplier must keep the factual, technical and scientific data that supports the message. | Basis for the disclosure placement rules and for keeping test records. |
| **Art. 37** | Misleading (§1) or abusive (§2) advertising is prohibited. §3: omitting essential data is misleading by omission. §2 includes ads that exploit children's lack of judgment or push unsafe behavior. | Core rule against fake "tested" claims, invented scores and hidden sponsorship. |
| **Art. 38** | The burden of proving that advertising is true and correct is on whoever sponsors it. | If challenged, the site must prove its claims. |
| Art. 7º sole paragraph; art. 25 §1º | Everyone who causes harm is jointly and severally liable. | Basis for arguments that an endorser or affiliate shares liability (see 1.5). |
| Art. 51, I | Clauses that exclude or reduce supplier liability are void in consumer relations. | Disclaimers in the Terms help with expectations, but cannot remove CDC liability if the site is held to be a supplier. |
| Arts. 66, 67, 69 | Crimes: false or misleading statements about a product (66, which also reaches whoever "patrocinar a oferta"); running advertising one knows or should know is misleading (67); failing to organize the data behind advertising (69). | Low prosecution risk in practice, but real. Avoid invented claims and keep records. |
| Art. 49 | Right to withdraw from purchases made outside a store (online) within 7 days of signing or receipt. | Useful reader information for the "Como ganhamos dinheiro" page (draft 8b). |

### 1.2 CONAR: the self-regulatory code and the influencer guide

**What CONAR is.** CONAR is the private advertising self-regulator. Its decisions are not court judgments, but platforms and media outlets usually comply. Courts and Procons cite the Code as the industry standard. Sanctions under CBAP art. 50 [P] are a warning, a recommendation to change or correct the ad, a recommendation to media to suspend it, and public disclosure of CONAR's position.

**CBAP (Código Brasileiro de Autorregulamentação Publicitária) provisions** [P, verify wording at conar.org.br]:
- **Art. 17:** the main test is the likely overall impression the ad makes on its audience.
- **Art. 23:** ads must not abuse consumers' trust or exploit their lack of experience.
- **Art. 27 (truthful presentation):**
  - §1: descriptions, claims and comparisons about objective facts must be substantiated.
  - §2: no direct or indirect misleading by implication, omission, exaggeration or ambiguity.
  - §7: no reference to research or statistics without an identifiable source.
  - §8: scientific information must be relevant and defensible.
  - §9: testimonials must be personal, genuine and tied to real experience. CBAP Anexo Q (testimonials and endorsements) adds detail.
- **Arts. 28 and 30 (identification):** an ad must be clearly distinguishable as an ad. Paid content formatted as editorial must be identified so it is not confused with editorial.
- **Art. 32:** conditions for comparative advertising (see 2.4).

**Influencer guide, 2021 edition** ("Guia de Publicidade por Influenciadores Digitais") [P]. The test was cumulative: (i) promotion of a product, service or brand; (ii) compensation or a commercial relationship, even non-cash; (iii) control by the advertiser or agency over the content. When all three were met, the content had to be labeled ("publicidade", "publi", "publipost"). Posts about gifts received without any control by the brand (the "recebidos") were not strictly advertising, but the guide recommended mentioning the gift.

**May 2026 edition** ("Guia de Marketing e Publicidade por Influenciadores Digitais"). Everything in this paragraph is [S], drawn from law-firm and trade-press summaries; the official text was not retrieved.
- **Dates.** Reported as published 12 or 13 May 2026, with effects from 1 June 2026. Sources differ slightly on the exact dates.
- **Affiliates.** Performance-based pay, including affiliate programs, commission links and commission coupons, is advertising and must be identified as such.
- **How to identify.** Identification must be "clara, ostensiva e imediata". The suggested labels are "publicidade", "publipost" and "publi".
- **Three categories of content:**
  - (i) advertising;
  - (ii) "mensagem ativada" (activated message): gifts, invitations, trips, experiences, incentivized engagement. This is not advertising in the strict sense, but the creator must state the relationship behind the mention;
  - (iii) spontaneous content.
- **Brand mentions.** Not every brand mention is advertising.
- **AI.** The guide brings virtual influencers and avatars under the definition of influencer. It applies the whole CBAP whatever the technology used. A footnote reportedly says the guide creates **no new duty to label AI-generated content**.
- **Liability.** Advertisers, agencies and influencers are jointly responsible for the truth of AI-assisted content. Where the influencer acts on their own, with no link to an advertiser or agency, responsibility for irregular content falls **exclusively on the influencer** and their agents.
- **Children.** The guide refers to the ECA Digital (Lei 15.211/2025) for children's participation in influencer advertising.

**Application to this site.** The site's buying guides, newsletter, Instagram, WhatsApp channel and Telegram channel all earn commission per sale. Under the 2026 guide they are advertising for CONAR purposes, even though the editorial choices are independent. Since the site mostly acts "on its own" without brand contracts, CONAR would look to the site alone. **Ask Brazilian counsel to read the official 2026 PDF** for the exact affiliate examples and any carve-outs for editorial or journalistic content.

### 1.3 How to disclose, channel by channel

The principle under CDC art. 36 and CONAR: the reader must understand **before clicking** that the link can earn the site money. A footer alone is not enough.

| Channel | Minimum | Better |
|---|---|---|
| **Website guide or review** | A short disclosure at the top of the article, above the first affiliate link. A footer line on every page. A dedicated "Como ganhamos dinheiro" page linked from both. | Small "link de afiliado" text near buy buttons ("Ver preço na Amazon"). An evidence label near the byline ("Testado por nós" / "Pesquisado"). |
| **Deal posts (WhatsApp Channels, Telegram)** | "#publi" or "Publicidade" plus "link de afiliado" as the **first line of every post**, before the link (draft 8c). A note in the channel description alone is not enough. | The price with the date and time it was checked, and "pode mudar". |
| **Instagram feed and Reels** | "#publi" or "Publicidade: link de afiliado" in the first line of the caption, visible without tapping "mais", plus an on-screen text overlay in the first seconds of a Reel. | Use Instagram's "Parceria paga" tool when there is a brand deal. With only affiliate links, use the caption and overlay labels. |
| **Instagram Stories with link sticker** | "#publi" or "link de afiliado" text on the same frame as the link sticker. | Repeat it on each frame that has a link. |
| **Link-in-bio pages** | A disclosure line at the top of the page. | Same text as the site footer. |
| **Newsletter** | A disclosure near the top of each email that has affiliate links. | A footer line too, plus a link to the policy page. |
| **YouTube or TikTok (future)** | Platform "paid promotion" toggle when there is a brand deal, a spoken or on-screen disclosure, and a description line. | Same wording as the site. |

**Amazon Associates.** A compliance guide quoting the Brazilian Operating Agreement (section 5) says associates must clearly state "**Como um Associado Amazon, ganho com compras qualificadas**" or a substantially similar statement the agreement allows, in an easy-to-find place, preferably on the same page as the link [S]. Confirm the current wording in the Operating Agreement at associados.amazon.com.br. Other programs (Mercado Livre, Magalu, Shopee, affiliate networks) have their own terms. Read each one for disclosure, coupon, brand-bidding and image rules [U].

### 1.4 Gifted, loaned and press products

- If a brand sends a product, lends one, or invites the site on a trip, say so in the review ("Recebemos este produto da marca para teste"). That is a "mensagem ativada" under the 2026 guide [S].
- Policy suggestions, in Wirecutter's spirit: no pre-publication review by brands; no guarantee of coverage; samples returned, donated, or kept for long-term testing; never money for placement. If a brand ever pays, label the content "Publicidade" and keep it out of the ranked recommendations.
- **Tax note [U]:** products kept in exchange for content may be taxable income in kind. Ask the accountant.

### 1.5 Liability of the recommender or affiliate for misleading information

- **Statute.** The CDC defines "fornecedor" in art. 3º. Joint liability (art. 7º sole paragraph; art. 25 §1º) reaches everyone who "caused" the harm [P]. Brazilian commentators increasingly treat paid influencers as a "fornecedor equiparado" (deemed supplier) when they advertise [S, doctrine]. Several academic works say the STJ treats whoever runs advertising and whoever profits from it as jointly liable. That is a secondary citation; the underlying judgments were not identified in this session [S].
- **STJ case law found or known.** No STJ judgment squarely holding a digital influencer or affiliate liable for a recommended product was identified in this session [S]. The closest lines:
  - **REsp 1.444.008/RS** (Rel. Min. Nancy Andrighi, 3ª Turma, decided 25 October 2016). A product search or price-comparison site (Buscapé) that does not intermediate the sale is not liable for product defects or the seller's failure to perform. The court distinguished sites that run the whole transaction from sites that only list offers [S]. This is the most useful precedent for an affiliate review site.
  - **REsp 2.067.181/PR** (Rel. Min. Nancy Andrighi, 2023, as reported by a secondary source). A classifieds platform's liability depends on how the platform was used in the transaction [S]. Read the 2016 precedent together with this one.
  - **REsp 604.172/SP** (2007) [P, from memory: verify]. Media companies are not liable for misleading ads; the advertiser who sponsors them is.
  - **REsp 1.157.228/RS** (2011, "publicidade de palco") [P, from memory: verify]. A TV broadcaster was not liable for the quality of a product its presenter advertised.
  - Lower courts (TJs) have reached mixed results on influencer liability [U].
- **CONAR 2026.** An influencer acting without an advertiser link is solely responsible, before CONAR, for irregular content [S].
- **Practical risk ranking:**
  - **Low:** honest editorial with clear disclosure, accurate facts, dated prices.
  - **Medium:** errors in specs or prices, outdated recommendations, unlabeled gifts.
  - **High:** invented testing; sponsored rankings presented as editorial; safety products recommended wrongly; health claims; group-buy or "golpe" deals from unreliable sellers (scam-shop links copied into deal channels).
- **Mitigation:**
  - Link only to reputable sellers or official stores.
  - Never promise delivery or warranty.
  - Keep a public corrections log.
  - Pull deals quickly when a seller looks fraudulent.
  - Act fast on reader complaints.

---

## 2. Claims

### 2.1 "Testado", "testamos", "nós usamos"

- Use these words only for real, hands-on tests by the site. Describe what was tested, how, for how long, and by whom (methodology box). Keep the evidence: dated photos and notes, receipts or loan records. CDC art. 36 sole paragraph and art. 38; CBAP art. 27 §1 [P].
- For AI-aggregated guides, say "pesquisamos" or "reunimos X avaliações de especialistas e compradores". Never write "testamos". A reader who thinks a product was tested in person is misled about a key fact under art. 37 §1 [P].
- Testimonials by the owner must reflect her genuine experience (CBAP art. 27 §9; Anexo Q) [P].
- Suggested labels on every guide: **"Testado por nós"**, **"Testado por nós + pesquisa"**, **"Pesquisado (sem teste próprio)"**.

### 2.2 "O melhor", superlatives and puffery

- A claim framed as an editorial opinion with stated criteria ("nossa escolha", "melhor para a maioria das pessoas", "melhor custo-benefício para quem...") is defensible, especially when the methodology is published.
- An absolute claim of objective fact ("o mais seguro do Brasil", "o mais durável", "o melhor do mercado" with no qualifier) needs proof (CBAP art. 27 §1; CDC art. 38) [P]. Avoid these for safety and health products altogether.
- Date every recommendation ("Atualizado em ...") and refresh it, because "best" claims go stale.

### 2.3 Scores and ratings

- Publish how scores are built: criteria, weights, data sources, test conditions, date.
- Keep the site's own scores separate from third-party data. Never present an aggregate of others' ratings as the site's test result.
- Don't cite research or statistics without an identifiable source (CBAP art. 27 §7) [P].
- Never fabricate reviews or ratings, and never let AI "imagine" user experiences (CDC art. 37).

### 2.4 Comparative advertising

CBAP art. 32 [P] allows comparisons when:
- (a) the main aim is to inform or protect the consumer;
- (b) the comparison is objective, since subjective or emotional data is not a valid basis;
- (c) it can be proven;
- (d) for consumer goods, it compares models of the same year, unless the point is to show evolution, which must be stated;
- (e) it creates no confusion between products or brands;
- (f) it involves no unfair competition or denigration;
- (g) it makes no unjustified use of others' image or prestige;
- (h) price-level differences are stated.

Courts also look at Lei 9.279/96 arts. 195 and 209 (unfair competition) [P]. These are aimed mainly at competitors, but manufacturers can sue for damages over false negative claims (Civil Code arts. 186 and 927) [P]. Keep the evidence behind every negative finding, and phrase findings as observations from the test ("no nosso teste, a tampa vazou duas vezes").

### 2.5 Marketplace star ratings and customer reviews

- **Legal side.** Reporting a rating as a fact ("4,6 estrelas na Amazon em 10/12/2026, 3.200 avaliações") is lawful if accurate, sourced and dated.
- **Contract side, the bigger risk.** Affiliate program terms commonly limit showing star ratings, reviews, prices and images to official APIs or widgets, with freshness rules. Breaking them can close the account [U: read the Brazilian Amazon Operating Agreement, PA-API license and each program's policy]. Scraping usually breaches the marketplaces' terms of use.
- Remember fake-review risk. Treat marketplace stars as weak evidence and say so.
- Quoting customer reviews raises copyright and LGPD points (see 4.3).

### 2.6 Showing prices

- **Primary rules** [P]:
  - Lei 10.962/2004 art. 2º, III (added by Lei 13.543/2017). E-commerce must show the cash price ("preço à vista") prominently next to the product image or description, in font size of at least 12.
  - Decreto 5.903/2006. Art. 2º: prices must be correct, clear, precise, conspicuous and legible. Art. 3º: show the total cash price, and for installment offers the total installment price, number and value of installments, interest and charges. Art. 5º: if prices conflict, the consumer pays the lower one. Art. 9º lists violations, such as non-uniform or hard-to-read characters and similar-colored text and background.
  - Decreto 7.962/2013 (e-commerce). Requires seller identification and clear offer information on sites that offer or close consumer contracts.
- **Do these apply to an affiliate?** They are addressed to suppliers that offer products. A review site that only links to the seller is arguably not the "fornecedor" [U]. But a wrong price on the site can still be framed as misleading advertising about "preço" (CDC art. 37 §1). Program terms add their own rules.
- **Safe practice:**
  - Pull prices automatically from official APIs.
  - Show "Preço visto em [loja] em [data], [hora]. Pode mudar."
  - Never show only the installment value. If you mention "12x sem juros", also show the total and say the terms are the store's.
  - Don't show "de/por" discounts unless the "de" price is verifiable (inflated "de" prices are a classic Procon target).
  - Take expired deals down quickly.
- **2024 to 2026 changes:** unknown. The search budget ran out before this could be checked [U]. Ask counsel to check Planalto for amendments to Decreto 5.903/2006 and Lei 10.962/2004, and for Senacon guidance on online price display.

### 2.7 Child safety products: car seats (cadeirinhas) and similar

- **Rules** [P]:
  - **CTB art. 64** (as amended by Lei 14.071/2020): children under 10 who have not reached 1.45 m must ride in the back seat in an appropriate restraint device.
  - **CTB art. 168:** breaking the child-transport rules is a "gravíssima" infraction.
  - **Contran Resolução 819/2021** sets the detailed rules: device types by age, weight and height; exceptions; and the requirement that devices meet Inmetro rules.
  - Child restraint devices are subject to **compulsory Inmetro conformity assessment**. The current ordinance number (Portaria/RAC) was not verified; Inmetro consolidated many ordinances in 2021 and 2022 [U].
- **How to recommend:**
  1. Only models with the Inmetro seal and registration. Check Inmetro's registration lookup for the specific model.
  2. Check recalls (Senacon's recall portal) before publishing and at every update.
  3. Give weight and height ranges from the label and manual, not just age. Cover installation (ISOFIX or belt), vehicle compatibility and expiry.
  4. Never recommend second-hand seats, imports without Inmetro certification, or marketplace listings that might be counterfeit. Link to official stores.
  5. Hand testing can cover ease of installation, fabric, cleaning and fit in common Brazilian cars. It cannot cover crash safety. For safety, cite certification and published third-party crash tests (for example European consumer tests) with attribution, and never say "a mais segura".
  6. Human review, ideally by the owner, of every child-safety guide. Consider a reviewed-by note from a certified child passenger safety technician.
  7. CDC arts. 8º to 10 (safety; no placing on the market products known to be dangerous) bind suppliers. Linking to unsafe products undermines the site's defense that it is "only a listing" [P].

### 2.8 Cosmetics and sunscreen (ANVISA), if reviewed

- **Regulators and rules** [P, verify resolution numbers]:
  - Cosmetics are regulated under Lei 6.360/1976. Art. 59 bars labeling and advertising that give a product purposes or characteristics it does not have.
  - ANVISA's cosmetics framework was consolidated in **RDC 752/2022** (definitions, classification, labeling, regularization).
  - Sunscreens are governed by **RDC 629/2022**.
  - Sunscreens are higher-risk ("grau 2") products that must be regularized with ANVISA.
- **How to review:**
  - Check that each product is regularized (ANVISA product lookup).
  - Repeat only label-approved claims (SPF, PPD/UVA).
  - Make no therapeutic or medical claims.
  - Don't publish "real SPF" from home tests. If citing a lab test (for example PROTESTE), attribute it.
  - Avoid skin-type medical advice.
- **Recommendation:** skip sunscreen, supplements (ANVISA RDC 243/2018 [P]) and medicines at launch.

### 2.9 Other categories to gate [P]

- **Telecom and radio products** (phones, routers, Bluetooth gear, smartwatches): recommend only Anatel-homologated products (Lei 9.472/1997; Anatel Resolução 715/2019).
- **Products under compulsory Inmetro certification** (toys, many electrical products, pressure cookers, helmets and others): check for the seal.
- **Never recommend** betting, financial products, health services or anything age-restricted without specific advice.

---

## 3. LGPD (Lei 13.709/2018)

### 3.1 Role and small-agent regime [P]

- The site operator is the **controller** of reader data: newsletter emails, contact messages, analytics, logs.
- ANPD **Resolução CD/ANPD 2/2022** (small processing agents) covers individuals and microcompanies.
  - Art. 11: no duty to appoint a DPO ("encarregado"), but the operator **must provide a communication channel** for data subjects.
  - Art. 9: simplified record of processing.
  - Simplified security policy.
  - Doubled deadlines.
- The regime is lost if processing is "high risk". That means a general criterion (large scale, or significant impact on rights) combined with a specific one (emerging technologies, automated decisions, sensitive data, or children's data). Keep AI tools away from reader personal data to stay out of that category.
- Appointing an encarregado voluntarily counts as good governance (LGPD art. 52 §1º, IX).
- **Sanctions** (LGPD art. 52): from a warning up to 2% of revenue, capped at R$50 million per infraction.

### 3.2 Privacy notice content (LGPD art. 9) [P]

The notice must cover: purpose; form and duration of processing; controller identity and contact; sharing and its purpose; responsibilities; and data-subject rights under art. 18 (confirmation, access, correction, anonymization or deletion, portability, information on sharing, withdrawal of consent, petition to the ANPD). See draft 8d.

### 3.3 Cookies: ANPD guidance (October 2022) [P, details to verify]

The ANPD "Guia Orientativo: Cookies e Proteção de Dados Pessoais" (2022):
- classifies cookies by origin (first- or third-party), purpose (strictly necessary, analytics, functionality, advertising) and duration;
- accepts that strictly necessary cookies do not rely on consent;
- treats consent as the usual basis for non-essential cookies, especially advertising and third-party tracking, while allowing legitimate interest in some low-risk cases after a balancing test;
- recommends banner practices: a first layer with a "reject" option as easy as "accept", no pre-ticked boxes, granular choices, a cookie policy (categories, purposes, duration, third parties), and easy withdrawal.

**Bottom line for a static site.** With no cookies or local storage beyond what is strictly necessary, and no third-party trackers, no consent banner is needed. A clear privacy notice is still needed. Brazil has no separate ePrivacy-style cookie statute; the duty comes from LGPD when cookies involve personal data. If Meta or Google pixels, AdSense, or script-based affiliate tools that set cookies are ever added, a consent banner with a reject button is needed first.

### 3.4 Newsletter consent [P]

- **Basis:** consent (art. 7º, I). It must be free, informed and unambiguous (art. 5º, XII). It must cover specific purposes, since generic authorizations are void (art. 8º §4º). It can be withdrawn at any time (art. 8º §5º). The controller must prove it (art. 8º §2º).
- **Practice:**
  - Double opt-in.
  - Log date, time, form and text shown.
  - No pre-ticked boxes.
  - No bundling with other actions.
  - An unsubscribe link in every email.
  - Disable open and click tracking, or disclose it.
- **Industry self-regulation:** the CAPEM email-marketing code (2009) points the same way [P].

### 3.5 International transfers [P]

Most hosting, analytics and email vendors process data outside Brazil (LGPD art. 33). **Resolução CD/ANPD 19/2024** adopted standard contractual clauses (SCCs) and gave controllers about 12 months, to around August 2025, to bring existing contracts in line. Choose vendors that offer the ANPD SCCs in their data processing agreement, or self-host.

### 3.6 Marco Civil da Internet (Lei 12.965/2014) [P]

- **Art. 15:** an application provider organized as a legal entity (pessoa jurídica) that operates professionally for profit must keep access logs (IP, date and time) for **6 months**, confidentially and securely. If the site is run through an SLU, it falls under this rule; confirm that the host keeps these logs and that they can be retrieved. For a CPF or MEI the position is less clear [U].
- **Art. 7º:** user rights to clear information and no disclosure to third parties without consent.
- **Art. 19:** liability for third-party content. In June 2025 the STF declared it partially unconstitutional, widening provider liability after notice [P, verify scope]. This matters only if the site later hosts comments or user reviews.

### 3.7 ECA Digital (Lei 15.211/2025) [H]

In force since 17 March 2026. It applies to digital services aimed at, or likely to be accessed by, children and adolescents. Self-declared age is not valid age assurance; the ANPD enforces. A product-review site written for adults is probably outside it, but:
- don't target minors;
- keep the newsletter 18+;
- never profile or advertise to minors;
- in toy and kids' guides, write for parents.

Brazilian counsel should confirm that the law does not apply.

### 3.8 Minimum compliant setup for a static site

1. **Hosting.** A provider with a data processing agreement and ANPD SCCs. Access logs kept 6 months if run as a company.
2. **Analytics.** Cookieless and privacy-friendly (for example self-hosted Umami or GoatCounter, Plausible, or Cloudflare Web Analytics), configured so IPs are not stored and there is no cross-site tracking.
   - Legal basis: legitimate interest (arts. 7º, IX and 10), with a one-page legitimate-interest assessment on file.
   - No banner needed.
3. **No third-party embeds that set cookies.** Self-host fonts. Use YouTube's privacy-enhanced mode with click-to-load. Use plain affiliate links instead of link-rewriting scripts.
4. **Newsletter.** Double opt-in, consent log, unsubscribe link, a vendor with a data processing agreement.
5. **Contact channel.** An email address for data-subject requests, shown in the privacy policy (Res. 2/2022 art. 11 §1º). Answer within the legal deadlines (doubled for small agents).
6. **Records.** Simplified record of processing; retention schedule; incident-response note. Resolução CD/ANPD 15/2024 sets incident reporting to the ANPD and data subjects at 3 business days when there is relevant risk, doubled for small agents [P, verify].
7. **WhatsApp and Telegram.** Use one-way **Channels** that people choose to follow. Never add numbers to groups without opt-in, and never export member lists. State in the privacy policy that the messaging app processes users' data under its own policy.
8. **AI tools.** Don't feed reader emails or personal data into AI tools unless the vendor's terms allow it, a data processing agreement is in place, and the privacy policy discloses it.

---

## 4. Copyright and reuse (Lei 9.610/1998)

### 4.1 Framework [P]

- **Art. 7º:** protects texts, photographs (VII), illustrations and charts, and compilations and databases that are original in selection or arrangement (XIII).
- **Art. 8º:** ideas, methods, procedures and the commercial use of the ideas in a work are **not** protected. So facts and test results as such are free; their expression (text, tables, charts, photos) is not.
- **Art. 29:** any use needs prior express authorization: reproduction, adaptation, **translation** (IV), inclusion in a database.
- **Art. 46 (exceptions):**
  - **III:** quoting passages of any work in any medium "para fins de estudo, crítica ou polêmica, na medida justificada para o fim a atingir", naming the author and the source.
  - **VIII:** reproducing small excerpts (or an entire work of visual art) when reproduction is not the main purpose of the new work and does not harm normal exploitation of the work or the author's legitimate interests.
  - Brazil has no open US-style fair use. The STJ has read art. 46 as non-exhaustive in at least one case (REsp 964.404/ES, 2011) [P, verify], but don't build a business on that.
- **Art. 47:** paraphrase and parody are free if they are not true reproductions and do not discredit the work.
- **Art. 79 §1º:** a photograph used by third parties must legibly name its author.
- **Art. 87:** database owners control reproduction and distribution of the database.
- **Sanctions:** arts. 102 to 110. Art. 103 has a harsh damages rule; art. 108 covers missing attribution. Código Penal art. 184 makes infringement a crime.
- **Authorship:** art. 11 says the author is the natural person who creates the work (see 4.7).

### 4.2 Summarizing other people's reviews and lab tests

**Allowed:**
- Reporting what a source found, in your own words and with attribution and a link ("Nos testes do [veículo], o modelo X teve a melhor sucção em carpete").
- A short quotation for criticism or comparison (art. 46, III).

**Not allowed without a license:**
- Translating or closely paraphrasing articles (art. 29, IV), which is exactly what an unguarded AI pipeline will do.
- Copying tables, charts, scores or photos.
- Building guides that mostly re-package one competitor's picks. That is copyright risk plus parasitic unfair competition (LPI arts. 195 III and 209) [P], and it also breaches most publishers' terms of use.
- Implying the site did a test that someone else did (CDC art. 37).

**AI pipeline guardrails:**
- Read many sources and record facts with source and date. Write in the site's own structure and voice.
- Quotes no longer than 1 or 2 sentences, always attributed.
- Automated similarity checks against source texts before publishing.
- Never ingest paywalled content.

### 4.3 Quoting customer reviews

- Customer reviews can be protected texts. A short quote with attribution to the platform for commentary fits art. 46 III and VIII.
- Reviewer names and profile data are personal data under the LGPD. Omit names ("um comprador na Amazon relatou...").
- Prefer summarizing themes ("muitos compradores relatam que a bateria dura menos que o anunciado"), with the count and date.
- Don't scrape against platform terms. Use official APIs where program terms allow.

### 4.4 Product images

- **Best:** the site's own photos from hand testing. They are also a quality signal and a protectable asset.
- **Manufacturer press kits:** use only within the kit's license (usually editorial use with credit). Ask in writing.
- **Marketplace photos** usually belong to sellers or manufacturers, not the marketplace. Use them only through the affiliate program's API or widget license and under its rules (often served from the program's servers, unmodified, linked to the product) [U: confirm per program].
- Never use photos from other review sites or Google Images.
- Never present AI-generated images as real product photos. Label illustrations.

### 4.5 Third-party trademarks in reviews (Lei 9.279/1996) [P]

- Naming brands to identify products being reviewed or compared is normal practice and is accepted under CBAP art. 32.
- The statutory exception in art. 132, IV (citing a mark in a publication) requires "sem conotação comercial". An affiliate site is commercial, so rely on nominative, descriptive use instead:
  - brand names in plain text;
  - no logos or stylized marks unless they appear incidentally in the site's own product photos;
  - nothing suggesting endorsement or partnership;
  - no third-party marks in the site's name, domain or handles.
- Art. 132, I (merchants and distributors may use their own signs alongside the product's mark in promotion) offers some support [U as applied to affiliates].

### 4.6 "Mirroring" Wirecutter and US competitors without infringing

**Safe to adopt.** Ideas and business methods are free (art. 8º):
- the business model;
- article structures ("Por que confiar em nós", "Para quem é", "Como testamos", "A concorrência", "Cuidados e manutenção");
- transparent methodology;
- update logs;
- long-term testing notes;
- deals newsletters;
- "nossa escolha / opção econômica / vale o investimento" style labels in Portuguese. These are descriptive, but run each label through an INPI search.

**Do not copy:**
- text, photos, test data or charts;
- the Wirecutter name, logo, badge designs, taglines or distinctive trade dress (the combination of layout, colors and badges);
- any phrasing that suggests affiliation with the NYT.

Wirecutter's picks are also often wrong for Brazil (availability, 127/220 V, Anatel and Inmetro certification, local warranty). That is the commercial reason to do original local work anyway.

### 4.7 Who owns AI-assisted content

Under art. 11, the author is a natural person. Purely machine-generated text may have weak or no copyright protection in Brazil, so competitors could copy it [P; the point is unsettled]. Meaningful human selection, editing, original photos and the owner's own testing notes strengthen protection. Keep editorial records showing the human contribution.

---

## 5. AI-generated content

### 5.1 Law in force today

- **No Brazilian statute currently requires a general "made with AI" label** on editorial or commercial web content [S/P].
- **CDC arts. 36 to 38** apply in full. AI output that invents tests, experiences, specs or reviews is misleading advertising, whoever "wrote" it [P].
- **CONAR's May 2026 guide** applies the CBAP regardless of technology. It treats virtual influencers and avatars as influencers and makes the human actors jointly responsible for the truth of AI-assisted content. A footnote reportedly says the guide creates no new AI-labeling duty [S]. AI avatars or synthetic voices that promote products must be labeled as advertising like anything else [S].
- **Electoral AI rules** (TSE resolutions on synthetic content in campaigns) apply only to electoral propaganda [P]. Stay away from political content.
- **LGPD** applies if AI tools process personal data (see 3.8).

### 5.2 PL 2338/2023 (AI framework bill): status as of mid-December 2026 [S]

- Approved by the Senate in December 2024. Sent to the Câmara dos Deputados, where a special committee was formed. The rapporteur is Dep. Aguinaldo Ribeiro (PP-PB) and the chair is Dep. Luisa Canziani.
- Several scheduled votes have reportedly slipped since November 2025.
- A report dated 16 December 2026 said the bill was on the Câmara agenda for 15 or 16 December, but **no rapporteur's report had been presented and no vote had happened**. Urgency depended on a deal between parties.
- If the Câmara amends the text, it goes back to the Senate before presidential sanction.
- **It is not law.** Check the Câmara's official tracking page (idProposicao=2487262) for any vote after 16 December 2026.
- **Substance** of the Senate text [P, summary]: a risk-based regime with duties for developers and deployers of AI, transparency duties, and copyright provisions on training data. Using AI to draft content is unlikely to be "high risk", but transparency duties could reach publishers depending on the final text. Monitor.

### 5.3 Best practice (recommended policy)

1. Publish an **"Uso de IA"** page (draft 8f) and link it from every guide's byline area.
2. Give each guide an **evidence label** ("Testado por nós" / "Pesquisado, sem teste próprio") and a **human reviewer line** ("Revisado por [nome] em [data]").
3. **No invented personas.** Bylines are real people, or "Equipe [Nome]". An AI system writing under a fake human name is deceptive.
4. **No AI images as product photos.** Label illustrations as illustrations.
5. **Human sign-off** before publishing, mandatory for safety, health and money topics.
6. **Source log** for every factual claim: URL, date and quote, kept for at least the life of the article. This doubles as the CDC art. 36 evidence file.
7. **Corrections policy** with a visible log.
8. **Business risk outside the law:** search engines penalize mass-produced, low-value pages. Original testing, photos and local data are the moat.

---

## 6. Business and tax setup

### 6.1 Options compared

| | **CPF (individual)** | **MEI** | **ME (SLU) in Simples Nacional** |
|---|---|---|---|
| Can affiliate work fit? | Yes | **Doubtful.** See 6.2 | Yes |
| Revenue cap | None | R$81,000 per year in 2026. LC 238/2026 reportedly raises it to R$110,000 (2027) and R$140,000 (2028); one source says later steps depend on the budget [S] | R$360,000 per year as ME; R$4.8 million per year as EPP (LC 123 art. 3º) [P] |
| Income tax | Progressive table up to 27.5%. Lei 15.270/2025 zeroes tax on monthly taxable income up to R$5,000, phasing out above that [H] | Fixed monthly DAS-MEI: INSS of 5% of the minimum wage, plus R$5 ISS and/or R$1 ICMS (LC 123 art. 18-A) [P] | DAS on revenue: Anexo III (6% nominal, 1st bracket) if fator r ≥ 28%, otherwise Anexo V (15.5% nominal, 1st bracket) [P]. Plus INSS and income tax on pró-labore. Dividends currently exempt (Lei 9.249/95 art. 10), subject to Lei 15.270/2025 rules for high amounts [P, verify] |
| INSS | 20% as contribuinte individual (Lei 8.212/91 art. 21), or the 11% simplified plan with reduced benefits. A paying company withholds 11% (Lei 10.666/2003 art. 4º) [P] | Included in DAS | 11% on pró-labore, withheld by the SLU; the employer share is included in the DAS for Anexos III and V [P] |
| ISS (Curitiba) | Autônomo registration and ISS: rules and amounts unknown [U] | R$5 per month inside DAS [P] | Inside DAS. The share depends on the annex and bracket; the municipal rate is 2% to 5% by law (LC 116/2003 arts. 8º, II and 8-A) [P] |
| Paperwork | Carnê-leão (for foreign or individual payers), DIRPF | Annual DASN-SIMEI; NFS-e to companies [P] | Accountant needed: PGDAS-D monthly, DEFIS, NFS-e, bookkeeping |
| Liability separation | None | None (the MEI is the individual) | Yes (limited liability) |
| Privacy | CPF may need to appear on invoices and contracts | CNPJ | CNPJ: owner's CPF off the site |
| Marco Civil art. 15 logs | Probably not [U] | Unclear [U] | Yes (6 months) |

### 6.2 Is affiliate marketing an allowed MEI activity?

- The allowed occupations are listed in **Resolução CGSN 140/2018, Anexo XI** [P].
- Accounting sources consistently say **"afiliado" is not on the MEI list**. They say CONCLA/IBGE classifies internet affiliate promotion under **CNAE 7490-1/04** ("intermediação e agenciamento de serviços e negócios em geral, exceto imobiliários"), which is not MEI-eligible. They also say the code's notes exclude promotion by content providers, which complicates things for a content site [S, secondary; confirm at concla.ibge.gov.br].
- The common workaround is the MEI occupation **"promotor(a) de vendas independente"** (linked to CNAE 7319-0/02). Sources differ on whether it is still usable. Several warn that an occupation that doesn't describe the real activity risks **exclusion from MEI with retroactive taxation** [S].
- Whether that occupation is still on Anexo XI in 2026 could not be verified [U].
- **2024 to 2026 changes found:**
  - Resolução CGSN 183/2025 reportedly counts CPF income from the same activity toward the MEI limit [S].
  - LC 238/2026 raises the limit from 2027 and reportedly allows up to two employees and debt remission [S].
- **Conclusion:** don't plan around MEI unless the accountant confirms in writing an occupation that genuinely fits.

### 6.3 Simples Nacional: annex and fator r

- **Rule** [P][S]: LC 123/2006 art. 18 §5º-I sends certain service activities to Anexo V. §5º-J moves them to Anexo III when the ratio of payroll (salaries, pró-labore and charges over the prior 12 months) to gross revenue (same 12 months) is at least 28%. The list includes "jornalismo e publicidade" and, to the author's knowledge, "representação comercial e demais atividades de intermediação de negócios e serviços de terceiros" [P; that item was not confirmed in this session].
- **LC 227/2026** reorganized parts of art. 18, with some effects from 2027. The accountant must apply the text in force on each assessment date [S].
- **Planning lever:** set pró-labore at about 28% of trailing revenue so the business stays in Anexo III. Total cost is roughly 6% DAS (1st bracket) plus 11% INSS on the pró-labore, which is about 3.1% of revenue, plus any income tax on the pró-labore. That income tax is likely zero at small amounts after Lei 15.270/2025. Compare with 15.5% in Anexo V. The accountant must model this, including the 12-month lookback for new companies.
- **CNAE candidates for the accountant:**
  - 7490-1/04 (intermediação);
  - 7319-0/02 (promoção de vendas);
  - 7319-0/99 (other advertising activities);
  - 6319-4/00 (portais, provedores de conteúdo e outros serviços de informação na internet), for display ads or sponsorships;
  - 5812/5819 (publishing).

  The annex and fator-r treatment of each must be confirmed [U].

### 6.4 ISS in Curitiba

- ISS is due where the provider is established for these services (LC 116/2003 art. 3º). The rate is 2% to 5% [P].
- **Possible items on the service list:**
  - 10.05 (intermediação de bens móveis);
  - 10.09 (representação de qualquer natureza);
  - 17.06 (propaganda e publicidade, inclusive promoção de vendas);
  - 17.25 (inserção de materiais de propaganda e publicidade em qualquer meio).

  The right item depends on how the commission is characterized [P][U].
- **Curitiba's rate** for the chosen item, and the autônomo ISS regime, are **unknown**. Check the municipal tax code and ISS-Curitiba [U].
- **NFS-e:** the national NFS-e standard became the general rule from 2026 under the tax reform (LC 214/2025) [P, verify]. MEIs have used it since 2023.

### 6.5 Income tax: Brazilian vs foreign payers

- **Paid by a Brazilian company to a CPF** (for example Brazilian affiliate programs): the payer should withhold under the progressive table (Lei 7.713/88 art. 7º, II), and the income goes into the annual DIRPF. If nothing is withheld, the tax is still due at the annual adjustment [P].
- **Paid by a foreign source or an individual to a CPF:** monthly **carnê-leão** (Lei 7.713/88 art. 8º), due by the last business day of the month after receipt. Convert at the BCB **buying** rate for the last business day of the first half of the month before receipt [H].
- **Lei 15.270/2025:** monthly reduction of up to R$312.89, zeroing tax for monthly taxable income up to R$5,000 and phasing out above that (reported to end around R$7,350). It applies to carnê-leão as well [H; phase-out formula unverified].
- **Does Amazon pay from Brazil?** The Brazilian program (associados.amazon.com.br) is understood to be run by Amazon's Brazilian entity and to pay in BRL to Brazilian accounts [U]. Registration with a CPF or CNPJ is reported [S]. **Whether Amazon withholds income tax on commissions paid to CPFs is unknown.** For KDP royalties (a different program), Amazon says Brazilian-resident individuals are subject to income tax withholding at progressive rates above a minimum [S]. Confirm on the first payment and the year-end income statement (informe de rendimentos) [U].
- **Amazon.com (US) Associates and other foreign networks** pay from abroad:
  - On a CPF, this is carnê-leão.
  - In an SLU, it may be export revenue (possible PIS, COFINS and ISS relief). That is contested for services consumed in Brazil [U].
- **Company receipts:** payments between companies for intermediation can attract 1.5% income tax withholding, but Simples companies are generally exempt from that withholding on receipts if they give the payer a declaration (IN SRF 765/2007) [P, verify].
- **Dividends:** Lei 15.270/2025 reportedly adds 10% withholding on dividends above R$50,000 per month from one company to one individual, and a minimum tax on annual income above R$600,000 [P, verify]. This only matters at scale.
- **Tax residence** [U]: if the owner is not a Brazilian national, confirm her Brazilian tax residence and that her immigration status allows her to own and manage a company.

### 6.6 IBS/CBS (tax reform)

- LC 214/2025 starts the CBS and IBS transition: a test year in 2026, gradual phase-in from 2027.
- Simples and MEI stay in their regimes. From 2027, Simples companies can opt to pay IBS and CBS under the regular method so their business customers get credits.
- LC 214/2025 also reportedly created the **"nanoempreendedor"**: an individual with revenue below 50% of the MEI limit who is not an IBS/CBS taxpayer.
- All of this is [P, verify]. Ask the accountant whether CPF affiliate income above that level could make an individual an IBS/CBS taxpayer from 2027.

### 6.7 Recommendation

1. **Now (pre-launch to first months):** if commissions are small and mostly from Brazilian programs, a short CPF pilot is workable. Track every payment and withholding, and pay carnê-leão on any foreign receipts.
2. **Before monthly commissions become material,** or before any program that requires a CNPJ, open an **SLU in Simples Nacional** in Curitiba:
   - CNAEs chosen with the accountant;
   - pró-labore set to target fator r ≥ 28% (Anexo III);
   - a business bank account;
   - affiliate programs moved to the CNPJ;
   - trademark assigned to the SLU, or filed in its name.
3. **MEI only** if the accountant confirms in writing a fitting occupation. Even then, weigh the lack of liability separation.
4. **Before choosing any entity,** get the US adviser's sign-off (see 6.10).

### 6.8 Records to keep from day one

Program statements; bank receipts; informes de rendimentos; carnê-leão receipts; expense receipts (equipment bought for testing; on a CPF, livro-caixa deductions may be possible if registered as autônomo [P, verify]); samples received and what happened to them.

### 6.9 Questions for the accountant

1. Which CNAE(s) fit affiliate commissions, display ads and sponsorships? Which Simples annex and fator-r treatment applies to each after LC 227/2026?
2. Is any MEI occupation lawfully usable for this site? What is the effect of Resolução CGSN 183/2025 on CPF income counting toward the MEI limit?
3. Which LC 116 item applies (10.05, 10.09, 17.06 or 17.25), and what is Curitiba's ISS rate? What are the NFS-e obligations (national standard) for each regime?
4. On a CPF: do Amazon, Mercado Livre, Magalu and Shopee withhold income tax and INSS? Is ISS registration as an autônomo in Curitiba required?
5. How are foreign-program commissions (Amazon.com, networks paying from abroad) treated: carnê-leão on a CPF; export-revenue treatment in an SLU; exchange-rate timing?
6. What is the break-even point between CPF and SLU, given Lei 15.270/2025, INSS, ISS and accounting fees?
7. What pró-labore level, how to handle the fator-r lookback in the first year, and how will the Lei 15.270/2025 dividend rules apply?
8. From 2027, should the business stay in Simples "puro" or opt for regular IBS/CBS?
9. Are products received for review taxable income in kind? How should samples be documented?
10. If the owner is a foreign national: what tax-residence and immigration checks apply before she becomes an empresária or administradora?

### 6.10 Cross-border side (flag only)

If any owner has tax obligations outside Brazil, the structure choice (CPF, MEI or SLU), payments from foreign affiliate programs, and Brazilian business bank accounts can all have consequences in that other country. They need a separate review by a cross-border tax adviser **before** the entity is chosen. They are not analyzed here.

---

## 7. Trademark (INPI)

### 7.1 Clearance search before launch

- Brazil is first-to-file: ownership comes from registration (Lei 9.279/96 art. 129). A prior user in good faith has only a limited defense (art. 129 §1º) [P].
- **Signs that cannot be registered** (art. 124) [P] include:
  - generic or merely descriptive terms (VI): "Melhores Produtos", "Review Brasil" and similar are weak or unregistrable;
  - reproduction of others' company names (V);
  - marks confusingly similar to registered marks for similar services (XIX).
- **Well-known marks** (art. 126) and high-renown marks (art. 125) get broader protection.
- **Search checklist:**
  - INPI database (pePI: exact, phonetic and radical searches) in classes 35, 41, 42, 9 and 38;
  - Junta Comercial do Paraná and Receita CNPJ names;
  - registro.br domains;
  - Instagram, TikTok, YouTube and WhatsApp handles;
  - app stores;
  - Google.
- **Avoid** anything close to "Wirecutter", NYT marks, Brazilian players (Buscapé, Zoom, Reclame Aqui, PROTESTE, Pelando, Promobit and others), and PROTESTE's test-seal names ("Melhor do Teste", "Escolha Certa") [U: confirm at INPI].
- Run the badge labels the site plans to use ("Nossa escolha", etc.) through the same search.

### 7.2 Classes (Nice) [P]

- **Class 41 (priority):** online publication of non-downloadable texts and content; electronic publishing; providing information online about products (editorial); production of videos and podcasts.
- **Class 35 (priority):** consumer advice and information on choosing products and services; price comparison services; advertising and sales promotion for third parties; affiliate marketing services. Check the exact pre-approved terms in INPI's specification list.
- **Class 42 (recommended if budget allows):** product testing and quality testing; any future online platform or software. It also matters if the site later licenses a "recommended by" badge to manufacturers. For a true seal program, consider a certification mark (art. 123, II) with separate rules.
- **Class 9 (later):** downloadable app or publications.

### 7.3 Steps, timeline and cost [P unless marked]

1. **Clearance** (7.1). Ideally done by an INPI agent (agente da propriedade industrial) or IP lawyer.
2. **Applicant.** A natural person may apply but must declare that she lawfully carries out the activity (art. 128 §1º). If the SLU will run the site, file in its name, or file personally and record an assignment later (arts. 134 and 136).
3. **File** through e-Marcas. Pay the federal fee (GRU) per class; pre-approved specifications cost less. Prefer a **word mark** first for broader protection, then the logo as a mixed mark.
4. **Publication** in the RPI, followed by a **60-day opposition** period (art. 158).
5. **Substantive examination** and decision.
6. **If granted:** pay the grant fee (first 10 years) within 60 days, or within an extra 30 days with a surcharge (art. 162).
7. **After grant:** the term is 10 years, renewable (art. 133). The mark can lapse for non-use after 5 years (art. 143).

- **Fees for 2026: unknown** (not verified). Structure: a filing fee and a grant fee per class, with a discount (historically 60%) for natural persons, MEI and ME/EPP. Unverified recollection of earlier tables: under about R$1,000 per class in official fees with the discount, plus agent fees if used. Check INPI's current "Tabela de Retribuições" [U].
- **Timeline: unknown for 2026.** Historically more than a year from filing to decision without opposition. Check INPI's published backlog data [U].
- **International:** Brazil is in the Madrid Protocol, so filings abroad can extend from the Brazilian application later.

---

## 8. Drafts (Portuguese)

Placeholders in [colchetes]. Plain language, no em dashes. Have Brazilian counsel review before publishing.

### 8a. Aviso curto para o rodapé

> O [Nome do site] é independente e se mantém com comissões de afiliados. Quando você compra por um link do site, a loja pode nos pagar uma pequena comissão, sem nenhum custo extra para você. Isso nunca decide o que recomendamos. Como Associado Amazon, ganhamos com compras qualificadas. [Saiba como ganhamos dinheiro]

**Aviso para o topo de cada guia** (colocar acima do primeiro link):

> Este guia tem links de afiliado. Se você comprar por eles, podemos ganhar uma comissão, sem custo extra para você. Nossas escolhas não dependem disso. [Entenda]

**Selo de evidência** (perto do nome do autor):

> Testado por nós | Testado por nós + pesquisa | Pesquisado (sem teste próprio). Revisado por [nome] em [data].

### 8b. Página "Como ganhamos dinheiro"

> # Como ganhamos dinheiro
>
> **Em poucas palavras:** o [Nome do site] é gratuito para você e se mantém com comissões de afiliados. Quando você compra algo por um link nosso, a loja pode nos pagar uma parte da venda. O preço para você é o mesmo. Nenhuma marca paga para aparecer aqui.
>
> ## De onde vem o dinheiro
> Participamos de programas de afiliados de lojas como [Amazon, Mercado Livre, Magalu, Shopee]. Funciona assim: você clica em um link do site, vai para a loja e, se fizer uma compra, a loja nos paga uma comissão. Como Associado Amazon, ganhamos com compras qualificadas.
>
> [Se houver anúncios no futuro: Também podemos mostrar anúncios. Eles aparecem com a palavra "Publicidade" e ficam separados das nossas recomendações.]
>
> ## O que nunca fazemos
> - Não aceitamos dinheiro, produtos ou favores para recomendar um produto ou melhorar a posição dele.
> - Não deixamos marcas lerem ou aprovarem nossos textos antes da publicação.
> - Não escolhemos um produto porque ele paga uma comissão maior. Primeiro decidimos o que é melhor para você. Só depois procuramos onde comprar. Se a melhor opção não tiver link de afiliado, ela continua sendo a nossa recomendação.
> - Não cobramos nada de você.
>
> ## Quando recebemos produtos
> Às vezes uma marca nos envia ou empresta um produto para teste. Quando isso acontece, avisamos no próprio texto. Receber um produto não garante uma avaliação boa. Depois do teste, [devolvemos o produto, doamos ou seguimos usando em testes de longa duração].
>
> ## Quem decide o que recomendamos
> As recomendações são decididas por [Melissa / nome da responsável] e pela equipe editorial. Usamos ferramentas de inteligência artificial para pesquisar e organizar informações, mas a decisão final é sempre de uma pessoa. Cada guia mostra se o produto foi testado por nós ou se a recomendação vem de pesquisa. Veja como usamos IA em [Uso de IA].
>
> ## Ofertas no WhatsApp, Telegram e Instagram
> Nos nossos canais de ofertas, todo post com link de afiliado começa com #publi. Preços mudam rápido, então sempre dizemos quando conferimos o preço.
>
> ## Preços e compras
> Nós não vendemos nada. Quem vende, entrega e dá garantia é a loja. Os preços que mostramos foram conferidos na data e hora indicadas e podem mudar. Se algo der errado com a sua compra, fale com a loja: você tem todos os direitos do Código de Defesa do Consumidor, inclusive o de desistir de uma compra online em até 7 dias depois de receber o produto. Se puder, conte para a gente também. Isso nos ajuda a rever nossas recomendações.
>
> ## Fale com a gente
> Dúvidas, críticas ou sugestões: [e-mail]. Lemos tudo.

### 8c. Aviso de uma linha para posts de ofertas

Sempre na **primeira linha**, antes do link:

> #publi | Link de afiliado: se você comprar, ganhamos uma comissão sem custo extra para você. Preço visto em [loja] em [dd/mm, hh:mm] e pode mudar.

Versão curta (Stories, legendas curtas):

> #publi | Link de afiliado. Preço de [dd/mm, hh:mm], pode mudar.

### 8d. Política de privacidade (esqueleto)

> # Política de privacidade
> *Última atualização: [data]*
>
> ## 1. Quem somos
> O [Nome do site] é mantido por [nome completo ou razão social], [CNPJ, se houver], com sede em Curitiba, PR. Somos o controlador dos dados pessoais tratados neste site. Para qualquer assunto sobre seus dados, escreva para [e-mail de privacidade]. [Se houver encarregado: Nosso encarregado é [nome], no mesmo e-mail.]
>
> ## 2. O resumo
> Coletamos o mínimo possível. Não vendemos seus dados. Não usamos cookies de publicidade. Medimos a audiência sem cookies e sem identificar você.
>
> ## 3. Que dados tratamos, para quê e com qual base legal
>
> | Para quê | Quais dados | Base legal (LGPD) | Por quanto tempo |
> |---|---|---|---|
> | Medir a audiência do site de forma agregada | Página visitada, site de origem, tipo de aparelho e navegador, país ou estado aproximado. Sem cookies e sem guardar seu IP | Legítimo interesse (art. 7º, IX) | [prazo] em formato agregado |
> | Enviar a newsletter | E-mail, nome (opcional), data, hora e página da inscrição | Consentimento (art. 7º, I) | Até você cancelar. Guardamos o registro do consentimento por [prazo] para comprovação |
> | Responder mensagens | Nome, e-mail e o conteúdo da mensagem | Legítimo interesse (art. 7º, IX) | [prazo] |
> | Segurança e registros de acesso | Endereço IP, data e hora de acesso | Cumprimento de obrigação legal (art. 7º, II; Marco Civil da Internet, art. 15) [se pessoa jurídica] ou legítimo interesse | 6 meses |
> | Cumprir obrigações legais e defender direitos | Dados necessários para cada caso | Obrigação legal e exercício regular de direitos (art. 7º, II e VI) | Pelo prazo legal |
>
> ## 4. Cookies
> Este site usa apenas [nenhum cookie / cookies estritamente necessários para funcionar]. Não usamos cookies de publicidade nem de rastreamento de terceiros. [Se isso mudar, vamos pedir sua permissão antes, com opção de recusar tão fácil quanto aceitar.]
>
> ## 5. Links de afiliados e sites de terceiros
> Quando você clica em um link para uma loja, você sai do nosso site. A loja pode usar cookies e outros dados conforme a política de privacidade dela. A loja nos informa vendas e comissões de forma agregada, sem nos dizer quem comprou.
>
> ## 6. WhatsApp, Telegram e Instagram
> Se você segue nossos canais nesses aplicativos, eles tratam seus dados conforme as políticas deles. Nos canais, não vemos seu número de telefone. Não adicionamos ninguém a grupos sem pedido.
>
> ## 7. Com quem compartilhamos
> Só com fornecedores que nos ajudam a operar o site, como hospedagem ([empresa]), envio de e-mails ([empresa]) e estatísticas ([empresa]). Eles só podem usar os dados para prestar esse serviço. Também podemos compartilhar dados com autoridades, quando a lei exigir.
>
> ## 8. Transferência internacional
> Alguns desses fornecedores guardam dados fora do Brasil. Nesses casos, usamos as garantias previstas na LGPD (art. 33), como as cláusulas-padrão contratuais aprovadas pela ANPD.
>
> ## 9. Inteligência artificial
> Usamos ferramentas de IA para pesquisar e escrever conteúdo sobre produtos. [Não colocamos seus dados pessoais nessas ferramentas.] [Se colocar: descreva aqui o que, para quê e com qual fornecedor.]
>
> ## 10. Seus direitos
> Você pode pedir, a qualquer momento: confirmação de que tratamos seus dados; acesso; correção; anonimização, bloqueio ou eliminação de dados desnecessários; portabilidade; eliminação dos dados tratados com seu consentimento; informação sobre com quem compartilhamos; e revogação do consentimento (LGPD, art. 18). Basta escrever para [e-mail]. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
>
> ## 11. Segurança
> Adotamos medidas razoáveis para proteger seus dados. Se houver um incidente que possa trazer risco ou dano relevante, avisaremos você e a ANPD conforme a lei.
>
> ## 12. Crianças e adolescentes
> O site é feito para adultos. A newsletter é só para maiores de 18 anos. Não coletamos dados de crianças de propósito.
>
> ## 13. Mudanças
> Se mudarmos esta política, atualizaremos a data no topo. Mudanças importantes serão avisadas no site [e na newsletter].

### 8e. Termos de uso (esqueleto)

> # Termos de uso
> *Última atualização: [data]*
>
> ## 1. Sobre estes termos
> Ao usar o [Nome do site], você concorda com estes termos. Se não concordar, por favor não use o site.
>
> ## 2. Quem somos
> [Nome completo ou razão social], [CNPJ], Curitiba, PR. Contato: [e-mail].
>
> ## 3. O que oferecemos
> Guias, avaliações e ofertas de produtos para ajudar você a escolher melhor. É informação geral, não é aconselhamento profissional (médico, jurídico, financeiro ou técnico). Para produtos de segurança, como cadeirinhas para carro, siga sempre o manual, as regras de trânsito e as orientações do fabricante.
>
> ## 4. Independência e links de afiliados
> Podemos ganhar comissões quando você compra por links do site. Isso não muda nossas recomendações. Veja [Como ganhamos dinheiro].
>
> ## 5. Preços, disponibilidade e compras
> Não vendemos produtos. A compra é feita diretamente com a loja, que é responsável pela venda, entrega, troca e garantia. Preços e estoque são definidos pelas lojas e podem mudar a qualquer momento. Indicamos quando conferimos cada preço. Seus direitos como consumidor perante a loja e o fabricante continuam valendo.
>
> ## 6. Precisão das informações
> Fazemos o possível para manter tudo correto e atualizado, e corrigimos erros assim que os descobrimos. Veja nosso [registro de correções]. Se encontrar um erro, avise em [e-mail].
>
> ## 7. Uso de inteligência artificial
> Parte do conteúdo é pesquisada e redigida com ajuda de IA e sempre revisada por uma pessoa. Cada guia informa se o produto foi testado por nós. Veja [Uso de IA].
>
> ## 8. Propriedade intelectual
> Textos, fotos, vídeos, tabelas e a marca [Nome do site] são nossos ou usados com autorização. Você pode compartilhar links e citar pequenos trechos com crédito e link para a página. Não é permitido copiar, traduzir ou republicar o conteúdo, nem coletá-lo de forma automatizada, sem autorização por escrito. Marcas de produtos citadas pertencem aos seus donos e aparecem só para identificar os produtos.
>
> ## 9. Conteúdo e links de terceiros
> Podemos citar ou indicar conteúdo de outros sites. Não controlamos esses sites e não respondemos pelo conteúdo deles.
>
> ## 10. Conduta
> [Se houver comentários ou envio de conteúdo: regras de convivência, proibição de conteúdo ilegal, direito de moderar e remover.]
>
> ## 11. Responsabilidade
> Na medida permitida pela lei, não respondemos por decisões de compra tomadas com base no site, nem por falhas de lojas e fabricantes. Nada nestes termos limita os direitos que você tem pelo Código de Defesa do Consumidor.
>
> ## 12. Privacidade
> Veja nossa [Política de privacidade].
>
> ## 13. Mudanças nestes termos
> Podemos atualizar estes termos. A data no topo mostra a versão em vigor.
>
> ## 14. Lei aplicável e foro
> Estes termos seguem a lei brasileira. Se você for consumidor, pode recorrer ao foro do seu domicílio.

### 8f. Nota "Uso de IA"

> # Como usamos inteligência artificial
>
> Somos um site pequeno e usamos ferramentas de inteligência artificial para trabalhar melhor e mais rápido. Queremos que você saiba exatamente como.
>
> **O que a IA faz aqui**
> - Ajuda a encontrar e organizar informações: fichas técnicas, testes publicados por outros veículos, avaliações de compradores e preços.
> - Ajuda a escrever rascunhos, resumos e tabelas de comparação.
> - Ajuda a acompanhar preços e avisar quando um guia precisa de atualização.
>
> **O que só pessoas fazem**
> - Decidir o que recomendamos.
> - Testar produtos. Quando dizemos "testamos", foi [Melissa / nome] ou alguém da equipe que usou o produto de verdade.
> - Revisar cada texto antes de publicar. Guias sobre segurança, como cadeirinhas para carro, recebem revisão extra.
>
> **Como você sabe o que foi testado**
> Todo guia mostra um selo: "Testado por nós", "Testado por nós + pesquisa" ou "Pesquisado (sem teste próprio)". Quando a recomendação vem de pesquisa, dizemos de onde vêm as informações e damos crédito às fontes.
>
> **O que nunca fazemos**
> - Não inventamos testes, opiniões ou avaliações.
> - Não criamos autores fictícios.
> - Não usamos imagens geradas por IA como se fossem fotos reais de produtos. Se usarmos ilustrações, elas vêm identificadas.
> - Não copiamos nem traduzimos o trabalho de outros sites.
>
> **Errou? Conte para a gente**
> IA e pessoas erram. Se você encontrar um erro, escreva para [e-mail]. Corrigimos e registramos a correção na página.

---

## Sources

**Confirmed via search in this session [S]** (secondary unless noted):
- CONAR 2026 influencer guide:
  - KLA Advogados, "Conar atualiza guia de publicidade com influenciadores": https://www.klalaw.com.br/conar-atualiza-guia-de-publicidade-com-influenciadores/
  - TozziniFreire, "Conar's new guide": https://www.tozzinifreire.com.br/en/boletins/novo-guia-do-conar-o-que-muda-para-campanhas-com-influenciadores-digitais
  - Cescon Barrieu: https://cesconbarrieu.com.br/marketing-de-influencia-conar/
  - Legal500: https://www.legal500.com/intelligence/brazil/media-telecoms-it-entertainment/conar-atualiza-guia-de-publicidade-com-influenciadores
  - Mondaq: https://www.mondaq.com/brazil/social-media/1796358/conar-updates-guidelines-on-advertising-with-influencers
  - Meio & Mensagem: https://www.meioemensagem.com.br/midia/conar-atualiza-guia-para-influenciadores-digitais
  - Migalhas: https://www.migalhas.com.br/depeso/456129/guia-do-conar-de-publicidade-de-influenciadores-o-que-precisam-saber and https://www.migalhas.com.br/depeso/456124/guia-conar-2026-o-que-todo-influenciador-precisa-saber-agora
  - Contábeis: https://www.contabeis.com.br/artigos/77061/conar-novas-regras-para-influenciadores-e-ia-a-partir-de-1o-de-junho/
  - UAI: https://www.uai.com.br/networking-e-negocios/2026/09/23/ganha-comissao-com-link-de-afiliado-para-o-conar-isso-ja-e-publicidade/
  - PDKA: https://www.pdka.com.br/novo-guia-do-conar-atualiza-publicidade-com-influenciadores-afiliados-e-inteligencia-artificial/
- REsp 1.444.008/RS and REsp 2.067.181/PR:
  - https://www.migalhas.com.br/quentes/281104/buscape-nao-e-responsavel-por-problema-em-compra-de-produto-que-indicou
  - https://www.migalhas.com.br/depeso/408695/falha-nos-produtos-ou-servicos-adquiridos-por-meio-de-terceiros
  - STJ Panorama: https://stj.jus.br/publicacaoinstitucional/index.php/panoramastj/article/download/11622/11746
- Influencer liability doctrine:
  - https://www.conjur.com.br/?p=646976
  - https://meusitejuridico.editorajuspodivm.com.br/2026/09/22/influenciadores-digitais-podem-ser-responsabilizados-pelos-produtos-e-servicos-que-anunciam/
- PL 2338/2023 status:
  - Câmara (official): https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262
  - https://antihype.com.br/c/ia/pl-2338-marco-legal-ia-camara-votacao-dezembro-2026/
  - https://radiocorredor.com.br/posts/marco-legal-da-ia-pl-2338-camara
- LC 238/2026 (MEI limits):
  - https://www.jettax.com.br/blog/novo-limite-do-mei-o-que-muda-com-a-lei-complementar-238-2026/
  - https://www.consensuscontabilidade.com/blog/mei-lei-complementar-238-2026-e-publicada-com-teto-de-r-110-mil-em-2027-r-140
  - https://www.cnpl.org.br/lei-muda-regras-do-mei-amplia-faturamento-e-preve-remissao-de-dividas/
- Affiliate CNAE and MEI:
  - https://www.contaagil.com/contabilidade-digital/cnae-7490-1-04/
  - https://tactus.com.br/afiliado-pode-ser-mei/
  - https://transparenciacontabil.com.br/cnpj-para-afiliado-digital/
- Simples fator r and LC 123 text:
  - https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm
  - https://www2.camara.leg.br/legin/fed/leicom/2016/leicomplementar-155-27-outubro-2016-783850-normaatualizada-pl.html
- Amazon Associates Brazil disclosure (quoting the Operating Agreement): https://www.iubenda.com/pt-br/help/44172-programa-de-associados-da-amazon-adicoes-a-politica-de-privacidade/
- Amazon KDP Brazil withholding (analogy only): https://kdp.amazon.com/pt_BR/help/topic/G202072320

**Primary texts relied on but not re-fetched [P]** (check current wording):
- CDC: https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm
- LGPD: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- Lei 9.610/98: https://www.planalto.gov.br/ccivil_03/leis/l9610.htm
- Lei 9.279/96: https://www.planalto.gov.br/ccivil_03/leis/l9279.htm
- Marco Civil: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm
- Decreto 5.903/2006: https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/decreto/d5903.htm
- Lei 10.962/2004: https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.962.htm
- Decreto 7.962/2013: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm
- CTB: https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm
- Lei 7.713/88: https://www.planalto.gov.br/ccivil_03/leis/l7713.htm
- LC 116/2003: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm
- Others: CONAR Code (conar.org.br); ANPD Res. CD/ANPD 2/2022, 15/2024, 18/2024, 19/2024 and the 2022 cookie guide (gov.br/anpd); Contran Res. 819/2021; ANVISA RDC 752/2022 and 629/2022; Resolução CGSN 140/2018 Anexo XI; Lei 15.211/2025; LC 214/2025; LC 227/2026; Lei 15.270/2025.

**Owners' notes [H]:** carnê-leão due date and exchange-rate rule; Lei 15.270/2025 monthly reduction; ECA Digital in-force date (last checked 2026-12-02 against Receita Federal and law-firm sources).
