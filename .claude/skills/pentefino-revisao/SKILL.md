---
name: pentefino-revisao
description: Honesty and compliance gate for Pente Fino content. Use before publishing any guide, deal post or social post from reviews/.
---
# Pente Fino: honesty gate

Run `node reviews/build/validate.mjs`, then read the text as a skeptical editor and check:

- **Evidence**: every factual claim traces to an entry in `sources`. Remove or soften what does not.
- **Testing**: "testamos", "medimos", "na nossa bancada" only where `melissa.tested` is true.
- **Amazon**: no star rating, review count or price from Amazon anywhere. Buy links are fine.
- **Proteste and Consumer Reports**: own-words summary only, no scores.
- **Disclosure**: affiliate line at the top of the page; "#publi" as the first line of any social or deal post; "Como participante do Programa de Associados da Amazon, sou remunerado pelas compras qualificadas efetuadas." present on the site.
- **Copyright**: no quotes over a short phrase, no translated or closely paraphrased passages, no competitor labels or seals.
- **Safety**: car seats cite Inmetro certification and recalls only; no medical or safety promises; sunscreen, repellent, supplements and medicines stay on hold.
- **Style**: Portuguese, direct, no em dashes, no superlatives without a source.

Report findings most serious first with file and field, then fix them if asked. Legal background: `reviews/docs/research/05-legal-compliance-tax.md`.
