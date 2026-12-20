# Lume: what the agents proposed, what shipped, what's next

Five specialist agents reviewed the Learning Library (learning science, AI features, UX and habit design, competitors and naming, architecture). This is the merged result.

## Name
**Lume** ("light" in Portuguese, reads the same in English). Dona Marocas stays as the tutor inside it. Runners-up: Marocas, Quindim, Candeia. No trademark search done yet; run clearance before any public launch.

## Shipped in v1
**Learn anything**
- Add any topic in about 30 seconds: type it, tap Why / Level / Length / Language, and Dona Marocas designs a path you can trim.
- Optional: paste your own material (statute, contract, docs) and lessons stick to it.
- Optional: "use current sources" turns on web search with real links (law, tech).
- Chapters are written just in time and shaped by what you got wrong, your notes and the cards you keep forgetting. The next chapter is pre-written in the background when you finish one. No more "written on Sunday" dead end.
- Pause, archive, rename, extend ("add more chapters"), delete topics. Someday list for ideas.

**Learning science**
- FSRS-5 spaced repetition (Again / Hard / Good / Easy, with next-interval preview) replaces fixed 3/10/30 steps. Cards no longer auto-retire. Memory target setting: 85 / 90 / 95%.
- Every chapter now produces review cards, for every topic, not only Japanese. You keep or drop each one.
- Pretest question before reading (pretesting effect).
- Recall checks between chunks (retrieval practice).
- "Explain it back": write or dictate 2-3 sentences, Claude grades against key ideas (0-3), shows what you covered and what's missing.
- Interleaved reviews across topics. Again-rated cards come back once more in the same session.
- Mastery states per chapter: Read, Practising, Mastered (all its cards stable 21+ days).

**Daily flow**
- One "Your N minutes" session (2 / 5 / 10): reviews first, then the chapter. 2 minutes counts as a full day.
- Listen instead: a hands-free audio session in the Claude voice (reviews asked aloud with the answer after, then the chapter). Device voice is the fallback.
- Weekly rhythm goal (2-7 days) instead of streaks. Nothing resets, nothing says "missed".

**AI tutor**
- Tap any paragraph: Simpler, an analogy from your world, a worked example, or translate (PT, ES, FR, IT, DE, JA).
- Ask Dona Marocas: Socratic chat inside the lesson, with "Just tell me" when you're stuck.
- "About you" profile so examples fit your life (prefilled from what I know of you; edit it in You).
- Dictation on notes, explanations and questions where the browser supports it.

**Under the hood**
- Fixed from the architecture review: deleted docs now disappear, the page no longer re-renders while you type or read, state writes are debounced, missing/paused tracks no longer crash Today, voices load properly, escaping covers single quotes, old `#/l/...` links still open.
- Export: copy all your data as JSON.

## Next, ranked (impact / effort)
1. **5-question diagnostic when adding a topic** to skip what you already know. H / M
2. **Language mode**: four card directions (read, produce, listen-only, speak), shadowing, and short role-play conversations at your level. H / L
3. **Daily audio brief written by Claude** (yesterday's key point, 3 due cards with pauses, today's preview). H / S
4. **Confidence before reveal** (Sure / Unsure / Guess) plus a weekly calibration line. M / S
5. **Transfer cards**: "your client does X, does the rule apply?" with a fresh fact pattern each time the card returns. M-H / S
6. **Sunday cumulative quiz** on the last 4 weeks, weighted to weak items. M / M
7. **Teach-back mode**: explain to a confused junior; Claude asks two follow-ups and rates accuracy and clarity. M-H / M
8. **Monthly letter** of what you can now do, and finished topics bound as books. M / S
9. **Install as a desktop app** with a gentle once-a-day reminder at a time you choose. M / M
10. **Parent + kid mode**: same topic at two levels with conversation starters. M / M
11. **FSRS weight tuning** from your own review log after about 1,000 reviews. M / M

## Open decisions for Rafael
- Done Dec 20: the weekly Dona Marocas agent now writes curated chapters into Lume (with pretests, recall checks, graded explain-backs and cards). The old Learning Library is a read-only archive.
- Decided Dec 20: keep Rafael's weekday rotation (meta/rotation).

## v1.1 review round (Dec 20, 2026)

Five reviewers (learning science, prompts, bugs, design, accessibility). Shipped:

- **Learning:** confidence check before each card reveal (Sure / Think so / Guess), with hypercorrection when you were sure but wrong. Calibration line on You. A placement check after the outline lets you skip chapters you know. New cards capped at 8 a day and spread out.
- **Prompts:** stricter grading rubric with sanity checks, too-short answers get a nudge with no AI call, tutor answers directly after two tries, better rephrase styles, outline dedupes titles.
- **Bugs fixed:** failed chapter generation looped forever (quota burn); tracks without chapters crashed Today; Listen while playing killed audio; settings changes reverted your last lesson; double-submits during outline/extend; dictation lost words after a save; undefined fields on Undo; unescaped db fields; FSRS stability used the new difficulty; review counter drift; one-letter topic ids; grade landing on the wrong page; finishing any lesson ended the session.
- **Design:** lamp art in its own column, quieter length picker, Listen button, Dona Marocas note under the hero, shelf capped at 2 with a link, "Chapter N, lit." finish moment, gold Good button with no red Again, card swap animation, starter topics on an empty library, desktop sidebar layout, richer dark mode, pill toasts.
- **Accessibility:** focus trap and Escape in sheets, keyboard access to paragraphs, focus management after rating and answering, page titles and h1 focus on route change, `main` landmark, visible focus ring in light mode, stronger field borders, live regions for AI output, longer toasts with Undo, no single-key shortcuts, non-color quiz feedback.

Still on deck from the reviews: audio pauses for spoken recall, scenario cards with fresh variants, language card directions (read / produce / listen), rest-day cumulative quiz, delayed explain-back.
