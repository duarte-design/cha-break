---
name: pentefino-ofertas
description: Find real deals on products Pente Fino already recommends and draft the channel posts. Use for deal hunts, Black Friday prep and WhatsApp or Telegram posts.
---
# Pente Fino: deals

- Only products that are a `top`, `budget` or `upgrade` pick in a published guide.
- A deal is a price at least 12% under the median of our own 90-day history in `reviews/content/prices.jsonl`, or under the guide's usual range when history is short. Never trust a store's "de/por".
- Never use or quote Amazon prices. Reputable sellers only, new products, right voltage.
- Log every confirmed price to `prices.jsonl`; write deals to `reviews/content/deals.json`; draft posts in `reviews/content/posts/<date>.md`.
- Every post starts with "#publi", names the store, gives the price with the date seen, and links to the guide.
- WhatsApp Channels have no posting API: Melissa pastes the post herself. Telegram posts go out automatically when the bot secrets are set.

Unattended version: `reviews/pipeline/deals.mjs` (prompt in `reviews/pipeline/prompts/ofertas.md`).
