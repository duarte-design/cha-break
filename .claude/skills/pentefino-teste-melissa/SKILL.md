---
name: pentefino-teste-melissa
description: Turn Melissa's home-test notes, voice-note transcripts and photos into a Pente Fino guide update. Use when she reports a product test.
---
# Pente Fino: Melissa's test

1. Find the guide in `reviews/content/guides/` and the pick the product matches.
2. Follow `reviews/pipeline/prompts/teste-melissa.md`: organize, never invent. Only her words and her measurements. Quotes are literal.
3. Fill the pick's `melissa` block (`tested`, `since`, `days`, `score`, `verdict`, `measurements`, `photos`), set guide `status` to `testado`, bump `updated`, prepend a `changelog` line.
4. Photos go to `reviews/content/fotos/<slug>/`, max 1600 px wide, re-encoded to drop EXIF and location. No children's faces.
5. If her result contradicts the ranking, do not reorder: tell her and let her decide.
6. Update `reviews/content/bench.json` (move the product to `done`), validate and build.

The same flow runs unattended from the GitHub form "Teste da Melissa" (`reviews/pipeline/melissa-test.mjs`). Protocols per category: `reviews/docs/research/07-melissa-testing-protocols.md`.
