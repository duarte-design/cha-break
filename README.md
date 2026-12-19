# Lume

Learn anything, a few minutes a day. Lume is a Claude artifact app: you name a topic, Dona Marocas (the in-app tutor) designs a short course, writes each chapter as you reach it, quizzes you, grades your explanations and schedules review cards with FSRS.

Live app (private to the owner): https://claude.ai/artifact/1WZsWVAfkuoPNpBK6v9ZuL

## Files
- `app/index.html` page shell, nav, player
- `app/lume.css` styles (light and dark)
- `app/app.js` the whole app, plain JS, no build step

Publish by uploading the three files to the artifact. Capabilities declared: `db` (owner writes), `sample` (with web search), `tts`, `dictation`.

## Data model (artifact db)
Backward compatible with the old Learning Library, so the weekly Dona Marocas agent can keep writing curated lessons.

| Collection | Id | Fields |
|---|---|---|
| `tracks` | short id, `^[a-z][a-z0-9]{1,23}$` | `name, short, order, stops[{n,title,objective?}]`; new: `kind` (`generated` = written in-app, else curated), `status` (`active`/`paused`/`archived`), `goal, level, why, lang, speak` (BCP-47 for language topics), `cite`, `material`, `color` |
| `lessons` | `{track}-{n}` | `track, n, title, stand, minutes, body[]` (`{t}` paragraph, `{check,a}` recall check, `{ex,read,tr,mn}` example, legacy `{jp,r,tr,mn}`), `q`, `deeper`, `sources[{label,url?,asOf}]`; new: `pre`, `recall{prompt,keys[]}`, `cards[]`, `nowYouCan`, `gen` |
| `cards` | `{track}-{hash}` (legacy `jp-romaji`) | `front, back, kana?, ro?, track, due, interval`; new: `src` (lesson id), `fs{s,d,reps,lapses,state,last}` |
| `progress` | lesson id | `status, scroll, note, answer, answeredRight, deeperDone, doneAt`; new: `pre, recall{text,score,got,missed,fix}, cardsMade` |
| `days` | `YYYY-MM-DD` | `lessons[], reviews, at` |
| `reviews` | auto | `card, track, at, rating 1-4, s, ivl` (log for stats and future FSRS tuning) |
| `meta` | `rotation`, `state`, `settings`, `someday` | settings: `minutes, weekGoal, retention, voice, rate, lang, profile, newCards` |
| `plan` | `week` | `by, note, updated` |

**For the weekly agent:** skip tracks with `kind: "generated"`; keep writing `due` and `interval` on cards.

Roadmap: see `docs/`.
