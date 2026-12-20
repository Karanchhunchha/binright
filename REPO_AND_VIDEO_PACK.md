# BinRight — repo + video pack (Arbiter Hacks V1)
Prepared 12 Dec 2026. Deadline Mon 21 Dec 2026 10:30 IST. Registered solo.
Required: public repo + 2–3 min video + description/theme paragraph (SUBMISSION.md). Missing repo/video = ineligible.

## Verified (12 Dec; re-run + fixes 13 Dec 2026)
- 13 Dec fixes: whole-phrase hazard/sanitary guards ("ipad" no longer
  sanitary, "cellulose" no longer hazardous, "a" refuses); condition words
  in query honoured ("broken glass"→Reject, "food-soiled cardboard"→Wet);
  "torn clothes"/"ceramic mug" aliases; audit clamps negative/NaN weights
  and caps rates at 100%; CSV quoting + formula-injection guard;
  localStorage corruption no longer crashes the page; weigh-in validation
  (wrong-bin ≤ wet+dry+reject).
- `npm test` 20/20 (re-run 13 Dec 2026; was 17/17 on 12 Dec). Demo-script claims cross-checked vs engine/UI:
  cardboard clean→Dry, food-soiled→Wet ✓ · battery→Hazardous ✓ ·
  chips packet→Reject ✓ · unknown→"I won't guess" ✓ · kela→Wet ✓ ·
  Floor 2 leads Floor 1 ✓ · pickup ready Cardboard 18/PET 12.5/raddi 22,
  Glass 6kg needs 4 more ✓ (script line accurate).
- Fixes this pass: HTML-escape verdict/wizard/floor rendering (XSS via floor
  name/query), removed stray `check.__proto__`, added .gitignore + LICENSE (MIT).

## Repo (created empty 12–13 Dec; push still pending)
1. DONE: empty PUBLIC repo https://github.com/Karanchhunchha/binright exists.
   Code not pushed yet — GitHub App repo selection may be needed first.
2. Push exactly these files (nothing else in folder): index.html, README.md,
   DEMO_SCRIPT.md, SUBMISSION.md, REPO_AND_VIDEO_PACK.md, package.json,
   LICENSE, .gitignore, src/engine.mjs, tests/engine.test.mjs.
3. Commit message: `BinRight: contamination-first waste sorting coach — Arbiter Hacks V1 (20/20 tests)`
4. Verify on GitHub: README renders, `npm test` claim 20/20, no secrets
   (zero deps, no keys — confirm no .env), repo public before Devpost link.
5. Optional live demo: GitHub Pages from main root (index.html at root, ES
   module import ./src/engine.mjs works on Pages). Add Pages URL to Devpost
   only after it loads and classifier responds.

## Video (script: DEMO_SCRIPT.md, target 2:30, hard cap 3:00)
- Pre-record: open index.html via local server, Reset demo, zoom 110–125%,
  notifications off, condition selector back to Clean, query box empty
  (page preloads cardboard/food-soiled verdict — clear before 0:00 or the
  hook shot shows a verdict early).
- Teleprompter order: hook → cardboard clean/food-soiled flip → battery →
  chips packet → unknown refusal → kela → audit + live Floor 3 weigh-in
  (14/9/5/2) → CSV → pickup → 4-week pilot measurement → close.
- Say name + Rethinking Waste track in first 10s; disclose AI assistance
  if rules ask (check rules page at submit); upload YouTube/Vimeo, link Devpost.

## Still open before submit
- [x] Repo created (empty): https://github.com/Karanchhunchha/binright
- [ ] Code pushed + public verified
- [ ] Video uploaded (link into SUBMISSION.md)
- [ ] Payout rail re-verified on official rules ($100/$50 cash per summary;
      mirrors conflicted — confirm, never assume)
- [ ] Full pre-submit review of Devpost page, submit ≥1 day early (by 20 Dec)
