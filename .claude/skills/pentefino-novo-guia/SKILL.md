---
name: pentefino-novo-guia
description: Write or refresh a Pente Fino buying guide (Brazilian Wirecutter-style site in reviews/). Use when asked for a new guide, to update a guide, or to work the guide queue.
---
# Pente Fino: new or refreshed guide

1. Read `reviews/schema/guide.md` (the JSON spec) and `reviews/pipeline/prompts/regras-editoriais.md` (house rules). They are binding.
2. New guide: take the slug the user names, or the highest-priority `queued` item in `reviews/content/queue.json`. Follow `reviews/pipeline/prompts/novo-guia.md`. Refresh: follow `prompts/atualizar-guia.md` and never touch a pick's `melissa` block.
3. Research on the web: Brazilian lab and press tests, store ratings (Mercado Livre, Magalu, Shopee and others, never Amazon), Reclame Aqui brand reputation, Inmetro and recalls for regulated products. Every number needs a source URL and date. Unknown stays `null`.
4. Write `reviews/content/guides/<slug>.json`, then run `node reviews/build/validate.mjs` and fix every error. Run `node reviews/build/build.mjs` and look at the page.
5. Slugs listed in `site.config.json > agents.humanReview` (car seats and other safety or regulated products) go to a pull request for a human, never straight to the default branch.

Hard rules: no testing claims unless Melissa tested; no Amazon ratings, counts or prices; no translation or close paraphrase of other outlets; no em dashes; `{{marca}}` for the site name.
