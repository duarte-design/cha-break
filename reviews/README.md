# Pente Fino

Independent buying guides for Brazilian families, in Portuguese. AI agents read the tests, store reviews and complaints; Melissa tests finalists at home in Curitiba. Income comes from affiliate commissions, disclosed on every page.

"Pente Fino" is a working name. Domain and trademark (INPI) checks are still to do.

## How it works

| Part | Where | What it does |
|---|---|---|
| Content | `content/` | One JSON file per guide (`guides/`), categories, the guide queue, deals, Melissa's bench, fixed pages |
| Site builder | `build/` | Zero-dependency Node script that turns content into a static site in `dist/` |
| Gate | `build/validate.mjs` | Blocks guides that break the house rules (untested "tested" claims, Amazon ratings, placeholders, em dashes) |
| Agents | `pipeline/` | New guide, refresh, deals, Melissa's test intake, weekly report. Uses the Claude API with web search |
| Automation | `../.github/workflows/pentefino-*.yml` | Runs the agents on a schedule and deploys the site |
| Research | `docs/research/` | Market, money, legal, data sources, tools, test protocols |
| Plan and manual | `docs/` | Strategy plan (English) and Melissa's manual (Portuguese) |

## Run it locally

```bash
node build/validate.mjs        # check every guide
node build/build.mjs           # build to dist/
npx serve dist                 # or: python3 -m http.server -d dist

cd pipeline && npm ci
export ANTHROPIC_API_KEY=...   # or sign in with: ant auth login
node new-guide.mjs             # next guide in the queue
node new-guide.mjs melhor-liquidificador
node refresh-guide.mjs         # stalest guide
node deals.mjs                 # price check and deal posts
node weekly-report.mjs         # Melissa's weekly checklist
```

## Schedule (GitHub Actions, Brasília time)

| When | Agent | Result |
|---|---|---|
| Tue and Fri 8h17 | New guide | Published, or a pull request when the category needs human review |
| Wed 7h43 | Refresh | Oldest guide past 45 days gets rechecked |
| Mon, Thu, Sat 9h07 | Deals | Prices logged, deals page updated, posts drafted |
| Mon 8h31 | Report | Issue with Melissa's checklist for the week |
| On a form | Test intake, guide request | Guide updated with her test, or item added to the queue |

Scheduled runs only work from the repository's default branch.

## One-time setup

1. Join the affiliate programs and put the IDs in `site.config.json > affiliates`.
2. Set `siteUrl`, the contact e-mail and social links in `site.config.json`.
3. GitHub secrets: `ANTHROPIC_API_KEY`, `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`; optional `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`. Optional variable `CLOUDFLARE_PAGES_PROJECT` (default `pentefino`).
4. Create the Cloudflare Pages project (GitHub Pages does not allow primarily commercial sites).
5. Repository settings > Actions > General: allow Actions to create pull requests.
6. Have a Brazilian lawyer review `content/pages/privacidade.html` and `termos.html` (both are drafts).

## House rules, enforced in code

- "Testado" only when Melissa tested. Everything else is "Analisado".
- No Amazon ratings, review counts or prices (not allowed without Amazon's official API).
- Affiliate disclosure at the top of every guide; "#publi" opens every post with a link.
- Sources and dates for every number. Unknown stays unknown.
- Car seats and other safety products always pass through a human.
