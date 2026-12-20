# BinRight — video pack (Arbiter Hacks V1)

By **Karan Chhunchha** · Theme Track: Rethinking Waste · Solo
Deadline: **Mon 21 Dec 2026, 10:30 IST**. Target cut **2:30**, hard cap **3:00**.
Companion files: `docs/binright-demo.en.srt` (main cut captions),
`docs/binright-demo-90s.en.srt` (fallback cut captions). Spoken lines below
match the SRT cues word for word.

Every "expected visible result" in this pack was verified on 13 Dec 2026 by
running `src/engine.mjs` under Node and cross-checking the rendering code in
`index.html`. `npm test` on the same day: **20 tests, 20 pass, 0 fail**.
No number in the script is a measured real-world result: audit/pickup figures
are the app's labelled demo data, CO₂e is an in-app estimate, and the pilot
figures are targets, not outcomes.

---

## 1. Pre-record setup (exact state before 0:00)

1. Serve the folder, do not double-click the file (ES modules are blocked on
   `file://` in most browsers): from the project folder run `npm start`
   (runs `python3 -m http.server 8080`), then open `http://localhost:8080`.
2. Scroll to card **3 · Hostel waste audit** and click **Reset demo**. This
   restores the 6-entry demo log. (The log persists in `localStorage`, so a
   previous rehearsal weigh-in would otherwise still be there.)
3. Scroll back to the top. Know this quirk: on page load the app pre-fills
   the query box with `cardboard`, sets condition to **Food-soiled / greasy**,
   and already shows the Wet verdict. **Reset demo does not clear that.**
   So frame shot 1 on the header (badge, title, intro paragraph) with the
   verdict card below the fold; shot 2 then re-types over the pre-filled box.
   Do not click **Check bin** with an empty box to "clear" it — that shows
   the "I won't guess" refusal card instead.
4. Browser zoom 110–125%, notifications / Do Not Disturb on, other tabs and
   bookmarks bar hidden, mouse cursor visible. Record at 1080p if possible;
   keep the verdict card fully in frame for shots 2–7.
5. Rehearse the two UI behaviours that differ:
   - Changing the **condition dropdown does not re-check by itself** — you
     must click **Check bin →** again (shots 3 and 4).
   - Clicking a **chip checks immediately** with whatever condition is
     currently selected — no Check click needed (shots 4, 5, 7). That is why
     shot 4 first sets the condition back to **Clean & dry**.

## 2. Shot-by-shot — main cut (2:30)

| # | Time | On-screen action (exact input) | Spoken line | Expected visible result (verified) |
|---|------|--------------------------------|-------------|-------------------------------------|
| 1 | 0:00–0:16 | Header in frame: badge "Arbiter Hacks V1 · Theme Track: Rethinking Waste", title, intro. No clicking. | "I'm Karan Chhunchha. This is BinRight, for Arbiter Hacks V1, Rethinking Waste. In Indian hostels, one food-soiled pizza box in the dry bin can spoil a recyclable load. BinRight helps with that five-second decision at the bin." | Static header; name + track spoken inside the first 10 seconds. |
| 2 | 0:16–0:28 | Scroll to card **1 · Which bin?** Click the query box, select all, type `cardboard`. Set condition dropdown to **Clean & dry**. Click **Check bin →**. | "Clean cardboard goes to Dry Recyclable — flatten it, remove tape if easy." | Blue-bordered verdict: **♻️ Dry Recyclable (Sookha / Recycle) · 92% sure**; why-line "Cardboard box (paper) goes to Dry Recyclable when clean."; prep bullets "Flatten it", "Remove tape if easy". |
| 3 | 0:28–0:43 | Leave `cardboard` in the box. Change condition dropdown to **Food-soiled / greasy**, then click **Check bin →** again (dropdown alone does nothing). | "Same box, food-soiled: Wet / Organic. The fibres are ruined, so it composts instead. Condition beats material — that's the whole idea." | Verdict flips to green-bordered **🌿 Wet / Organic (Geela / Jaivik) · 90% sure**; why-line "Cardboard box with food/oil on it can't be recycled — fibres are ruined. It composts instead."; prep "Tear into small pieces for faster composting". |
| 4 | 0:43–0:54 | Set condition dropdown back to **Clean & dry** (no Check click yet), then click the **`battery`** chip. Chip auto-checks. | "Batteries go to Hazardous / E-waste — never in wet or dry; they're a fire risk. Keep them separate for e-waste collection." | Red-bordered verdict: **⚠️ Hazardous / E-waste (Khatarnak / E-waste) · 95% sure**; why-line "Hazardous keyword detected — safety beats sorting."; prep "Keep separate", "Hand to hazardous / e-waste collection". (Fire-risk wording is from the battery catalogue entry's prep note in `src/engine.mjs`; the hazard guard shows the two prep lines above instead.) |
| 5 | 0:54–1:05 | Condition still **Clean & dry**. Click the **`chips packet`** chip. | "A chips packet is Reject. Multilayer film is not recyclable in most Indian MRFs, and BinRight says so instead of greenwashing." | Grey-bordered verdict: **🗑️ Reject / Landfill (Reject / Kachra) · 92% sure**; why-line "Chips / biscuit wrapper (multilayer-plastic) goes to Reject / Landfill when clean."; prep "Multilayer film is not recyclable in most Indian MRFs". |
| 6 | 1:05–1:18 | Click query box, select all, type `quantum flux capacitor`. Condition stays **Clean & dry**. Click **Check bin →** (or press Enter in the box). | "Unknown item? It won't guess. It tells you to use the wizard, or ask your warden or local collector. A wrong bin is worse than asking." | Red-bordered refusal card: **🤔 I won't guess**; text `I don't know "quantum flux capacitor" yet — I won't guess a bin. Use the guided wizard or ask your hostel warden / local collector.` No bin, no percentage. |
| 7 | 1:18–1:27 | Click the **`kela`** chip (condition still Clean & dry). | "And it understands Hinglish students actually use — kela is Wet, and akhbaar is Dry." | Green-bordered verdict: **🌿 Wet / Organic (Geela / Jaivik) · 92% sure**; why-line "Banana peel (organic) goes to Wet / Organic when clean."; prep "No plastic bag — loose in wet bin". (`akhbaar` → Dry Recyclable, 92%, is engine-verified but only spoken here, not shown.) |
| 8 | 1:27–1:44 | Scroll to card **3 · Hostel waste audit** (badge: "demo data — labelled, replace with real weigh-ins"). Point at the stat cards, then the floor table. No typing yet. | "For wardens, daily per-floor weigh-ins become diversion and contamination rates, a grade, and a leaderboard. In this labelled demo data: 86.7% diversion, 5.4% contamination, grade B — and Floor 2 leads Floor 1." | Stat cards: **Diversion rate 86.7% · Contamination 5.4% · Total logged 203.0 kg · CO₂e avoided (est.) 137.7 kg · Overall grade B**. Floor table: **Floor 2 — 88.6% diversion, 3.4% contamination, grade A** (first row); **Floor 1 — 84.9%, 7.4%, grade B**. |
| 9 | 1:44–2:03 | In the weigh-in form type exactly: Floor field `Floor 3`, Wet kg `14`, Dry kg `9`, Reject kg `5`, Wrong-bin kg `2`. Click **Add today's weigh-in**. Then click **Export CSV** (let the download start; do not open the file on camera). | "Add a weigh-in, and everything updates instantly — now 231 kilos logged, with Floor 3 on the board. One click exports the CSV." | Form clears; stat cards update to **Diversion rate 86.1% · Contamination 5.6% · Total logged 231.0 kg · CO₂e avoided (est.) 155.5 kg · Overall grade B** (diversion dips slightly — that is the honest math, do not claim it improved). Floor table gains a third row: **Floor 3 — 82.1%, 7.1%, grade B**; Floor 2 still leads. CSV downloads as `binright-audit.csv` with header `date,floor,wetKg,dryKg,rejectKg,hazardousKg,contaminatedKg` plus 7 rows (6 demo + the new Floor 3 row, dated the recording day). |
| 10 | 2:03–2:17 | Scroll to card **4 · Collector pickup plan**. Point at the two lines. | "Pickup lots turn ready at ten kilos: raddi, cardboard and PET are ready — 52.5 kilos total. Glass needs four kilos more, aluminium six point five." | Line 1: "✅ Ready for pickup (52.5 kg): **Newspaper (raddi) 22kg · Cardboard 18kg · PET bottles 12.5kg**" (sorted heaviest first). Line 2: "⏳ Still collecting: **Glass 6kg (need 4kg more) · Aluminium cans 3.5kg (need 6.5kg more)**". |
| 11 | 2:17–2:30 | Scroll back to the header/footer so "BinRight · Karan Chhunchha · Arbiter Hacks V1, Rethinking Waste track" is visible. Hold still for the last line. | "Measure it in one hostel over four weeks: one baseline week, three with BinRight. Target: contamination down 30%, diversion up 10 points. Sort by condition, not just by item. Thank you." | Static closing frame. The 30% / 10-point figures are stated as a **target** for the proposed pilot — not a result. End card / fade after "Thank you." Total runtime ≈ 2:30, inside the 3:00 cap. |

Delivery notes: speak at a steady pace and let each verdict land for a beat
before the next click — the pauses for typing/scrolling are already budgeted
in the timings above. If a take runs long, trim pauses first; never speed up
the close.

## 3. Captions

- `docs/binright-demo.en.srt` — timed to the shot table above (cue times sit
  inside each shot, leaving the typing/scrolling gaps uncaptioned). Upload it
  as the English subtitle track on YouTube/Vimeo rather than relying on
  auto-captions, which will mangle "kela", "akhbaar" and "kabadiwala"-style
  words. If your recorded pace drifts, nudge the whole track; the cue order
  and wording already match the script.
- `docs/binright-demo-90s.en.srt` — same, for the fallback cut below.

## 4. Thumbnail, title, description

**Thumbnail copy** (1280×720; text only — build it in any editor):
- Big text, two lines: `ONE GREASY BOX` / `RUINS THE LOAD?`
- Smaller line under it: `BinRight — sort by CONDITION, not just by item`
- Visual: left half a cardboard box with a green "Wet / Organic" tag, right
  half the same clean box with a blue "Dry Recyclable" tag (the app's actual
  bin colours: wet `#22c55e`, dry `#3b82f6`), on the app's dark background
  (`#0b1220`). No statistics on the thumbnail — there are no measured results
  to quote yet.
- Alt big text if the question form feels too strong: `CLEAN = DRY.` /
  `GREASY = WET.`

**Title** (pick the first unless the platform needs shorter):
1. `BinRight — Sort by Condition, Not Just by Item | Arbiter Hacks V1 (Rethinking Waste)`
2. `BinRight: a contamination-first waste sorting coach for hostels`
3. `Why a greasy pizza box ruins recycling — BinRight demo`

**Description** (paste-ready; chapters match the main cut):

```
BinRight is a contamination-first waste sorting coach for hostels and
campuses in India, built for Arbiter Hacks V1 — Theme Track: Rethinking
Waste, by Karan Chhunchha (solo).

Most recycling fails before it starts: one food-soiled box can contaminate a
whole bale. BinRight checks the item AND its condition — clean cardboard is
Dry Recyclable, the same box food-soiled is Wet / Organic — understands
Hinglish aliases (kela, akhbaar, chips packet), and refuses unknown items
instead of guessing. Wardens log daily per-floor bin weights and get
diversion rate, contamination rate, an A–E grade, a floor leaderboard, CSV
export, and a collector pickup plan (lots turn ready at 10 kg).

Honest limits: rule-based catalogue of 20 items plus hazard/sanitary guards,
not image recognition. Audit figures in the video are labelled demo data;
CO2e avoided is an estimate with stated factors. The sorting/audit engine is
covered by 20 unit tests (20/20 passing).

Chapters:
0:00 The problem at the bin
0:16 Clean cardboard vs food-soiled cardboard
0:43 Battery and chips packet
1:05 Honest refusal + Hinglish
1:27 Hostel waste audit
1:44 Live weigh-in + CSV export
2:03 Collector pickup plan
2:17 How I would measure it

Repo: https://github.com/Karanchhunchha/binright
BinRight · Karan Chhunchha · Arbiter Hacks V1, Rethinking Waste track.
```

⚠️ Before publishing the description: the repo link above is the created
repo, but code push was still pending when this pack was written — only keep
the link once the code is pushed and the repo is verified public. If the
video goes up first, drop the Repo line and add it after the push.

## 5. Fallback 90-second cut

Use only if the 2:30 take keeps overrunning or a shorter limit appears.
Same pre-record setup. It keeps the flip, the refusal, Hinglish, audit and
pickup; it drops the battery/chips shots, the live weigh-in and the CSV click.

| # | Time | On-screen action (exact input) | Spoken line | Expected visible result (verified) |
|---|------|--------------------------------|-------------|-------------------------------------|
| 1 | 0:00–0:12 | Header in frame, no clicking. | "I'm Karan Chhunchha. This is BinRight, for Arbiter Hacks V1, Rethinking Waste. One food-soiled pizza box can spoil a hostel's recyclable load — BinRight helps with that five-second decision." | Static header; name + track in first 10 seconds. |
| 2 | 0:12–0:24 | Card 1: select query box, type `cardboard`, condition **Clean & dry**, click **Check bin →**. | "Clean cardboard: Dry Recyclable." | **♻️ Dry Recyclable (Sookha / Recycle) · 92% sure**, prep "Flatten it / Remove tape if easy". |
| 3 | 0:24–0:38 | Condition → **Food-soiled / greasy**, click **Check bin →** again. | "Same box, food-soiled: Wet / Organic. The fibres are ruined, so it composts instead. Condition beats material." | Flips to **🌿 Wet / Organic (Geela / Jaivik) · 90% sure** with the fibres-ruined why-line. |
| 4 | 0:38–0:53 | Condition back to **Clean & dry**; type `quantum flux capacitor`; click **Check bin →**. | "Unknown item? It won't guess — it tells you to ask your warden or collector. A wrong bin is worse than asking." | **🤔 I won't guess** refusal card with the full refusal sentence; no bin shown. |
| 5 | 0:53–0:58 | Click the **`kela`** chip. | "And it speaks Hinglish — kela is Wet, akhbaar is Dry." | **🌿 Wet / Organic · 92% sure**, "Banana peel (organic)…" why-line. (`akhbaar` → Dry is engine-verified, spoken only.) |
| 6 | 0:58–1:14 | Scroll to card 3 audit; point at stat cards and floor table. | "Wardens log daily per-floor weigh-ins and get diversion, contamination, a grade and a leaderboard. In this labelled demo data, Floor 2 leads Floor 1." | **86.7% diversion · 5.4% contamination · 203.0 kg · CO₂e avoided (est.) 137.7 kg · grade B**; Floor 2 (88.6%, 3.4%, A) above Floor 1 (84.9%, 7.4%, B). |
| 7 | 1:14–1:30 | Scroll to card 4 pickup, then back to header for the last sentence. | "Pickup lots turn ready at ten kilos — raddi, cardboard and PET are ready, glass needs four more. BinRight: sort by condition, not just by item. Thank you." | "✅ Ready for pickup (52.5 kg): Newspaper (raddi) 22kg · Cardboard 18kg · PET bottles 12.5kg"; "⏳ Still collecting: Glass 6kg (need 4kg more) · Aluminium cans 3.5kg (need 6.5kg more)"; closing header frame. |

## 6. Recording troubleshooting

- **Blank page / nothing responds when opening the file directly.** The app
  is an ES module (`import … from "./src/engine.mjs"`); browsers block module
  imports from `file://`. Run `npm start` in the project folder and record
  `http://localhost:8080` instead.
- **A Wet verdict is already on screen at 0:00.** Expected — the page
  pre-loads `cardboard` + Food-soiled and checks it. Frame shot 1 on the
  header, or reload and start recording before scrolling down. Clearing the
  box and clicking Check makes it worse (refusal card).
- **Changing the condition dropdown "does nothing".** Correct behaviour — it
  only takes effect on the next **Check bin →** click. Chips, by contrast,
  check instantly using the currently selected condition, so set the
  dropdown back to **Clean & dry** before the battery/kela chips.
- **Audit numbers don't match the script (not 203.0 kg / 86.7%).** A
  rehearsal weigh-in is saved in `localStorage`. Click **Reset demo** in
  card 3, then re-check the stat cards before recording. Reset does not
  touch the query box or condition dropdown.
- **Alert: "wrong-bin kg cannot exceed wet+dry+reject kg".** A form field
  was mistyped. The scripted entry (Floor 3, 14 / 9 / 5 / wrong-bin 2) is
  valid because 2 ≤ 28. Fix the field and re-submit; the failed entry was
  not added.
- **CSV download blocked or a save dialog appears.** Allow downloads for
  `localhost` in the browser, or set downloads to save automatically to one
  folder before recording. The file is `binright-audit.csv`; you never need
  to open it on camera.
- **Text too small / verdict cut off.** Zoom 110–125% and scroll so the whole
  verdict card (bin line + why + prep bullets) is in frame before clicking
  Check. Record the full browser window, not a cropped region you have to
  chase while scrolling.
- **Audio echo, fan noise, or levels clipping.** Headphones in, mic close,
  record 10 seconds of silence first and listen back. If voice and screen
  fight each other, record the screen silently following the shot table,
  then voice over it — timings and SRT cues still line up.
- **Take runs over 3:00.** Cut pauses and scroll time first, then drop shot
  5 (chips packet) or shot 7's `akhbaar` half-line. If it still overruns,
  switch to the 90-second cut in §5 rather than speaking faster.
- **Auto-captions garble Hinglish words.** Upload
  `docs/binright-demo.en.srt` as the subtitle track and turn auto-captions
  off for the video.
- **Before uploading:** watch the full take once checking (a) name + track in
  first 10 s, (b) every verdict matches the "expected visible result"
  column, (c) runtime under 3:00, (d) no notifications, personal tabs or
  file paths visible. Then link the video in the Devpost submission and in
  `SUBMISSION.md`.

## 7. Verification appendix (13 Dec 2026, Node, `src/engine.mjs`)

- `classify("cardboard","clean")` → dry, "Dry Recyclable", 0.92
- `classify("cardboard","food-soiled")` → wet, "Wet / Organic", 0.90
- `classify("battery","clean")` → hazardous, "Hazardous / E-waste", 0.95
- `classify("chips packet","clean")` → reject, "Reject / Landfill", 0.92
- `classify("quantum flux capacitor","clean")` → refusal, "I won't guess…"
- `classify("kela","clean")` → wet, 0.92 · `classify("akhbaar","clean")` → dry, 0.92
- `auditSummary(DEMO_LOG)` → total 203 kg, diversion 86.7%, contamination
  5.4%, CO₂e avoided (est.) 137.7 kg, grade B
- After adding Floor 3 (14/9/5, wrong-bin 2): total 231 kg, diversion 86.1%,
  contamination 5.6%, CO₂e avoided (est.) 155.5 kg, grade B; leaderboard
  Floor 2 (88.6/3.4/A) > Floor 1 (84.9/7.4/B) > Floor 3 (82.1/7.1/B)
- `pickupPlan(DEMO_LOTS, 10)` → ready Newspaper (raddi) 22 + Cardboard 18 +
  PET bottles 12.5 = 52.5 kg; waiting Glass 6 (need 4), Aluminium cans 3.5
  (need 6.5)
- Catalogue size: 20 items. `npm test`: **20 pass, 0 fail**.

— Karan Chhunchha
