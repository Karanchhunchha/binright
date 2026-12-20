# Arbiter Hacks V1 — submission draft (DO NOT SUBMIT until Karan's go)

Track: **Theme — Rethinking Waste** · Solo · Karan Chhunchha
Deadline: **Mon 21 Dec 2026, 10:30 AM IST** (Dec 20, 9:00 PM PST) — late = not judged.
Required: public repo + 2–3 min demo video (YouTube/Vimeo) + description +
theme paragraph below. Missing repo/video = ineligible.

## Project name
BinRight — contamination-first waste sorting coach

## What it does
BinRight helps hostel/campus students make the right 5-second bin decision and
gives wardens numbers to improve segregation. Its classifier takes the item
*and its condition*: food-soiled cardboard goes Wet (fibres ruined), oily PET
goes Dry only after a rinse, broken glass goes Reject with safety prep,
batteries/medicine go Hazardous, sanitary waste stays separate. It understands
Hinglish aliases (kela, akhbaar), refuses unknown items instead of guessing,
and includes a guided material wizard. The audit module turns daily per-floor
weigh-ins into diversion rate, contamination rate, an A–E grade, a floor
leaderboard, estimated CO₂e avoided and CSV export. A pickup planner marks
recyclable lots ready at 10 kg so collector trips are worthwhile.

## How I built it
Vanilla HTML/CSS/JS with ES modules, zero dependencies, fully offline.
The sorting/audit engine is a pure module (`src/engine.mjs`) covered by
20 unit tests (contamination overrides, hazard/sanitary guards, honest
refusal, audit math, leaderboard, pickup thresholds, CSV). Demo audit data
is clearly labelled; CO₂e factors are stated as estimates. No image-AI
claims — rule-based and honest about its 20-item catalogue.

## Theme paragraph (required)
The specific waste problem I targeted is contamination at the point of
segregation in Indian hostels and campuses: recyclable loads are rejected
because food-soiled, wet, hazardous or sanitary items are mixed into the
wrong bin, sending recoverable material to landfill. BinRight attacks the
decision moment (item + condition, with honest refusal for unknowns) and
makes the outcome visible through per-floor diversion and contamination
rates. I would measure success with a 4-week single-hostel pilot — one
baseline week of weigh-ins, then three weeks with BinRight at the bins —
targeting contamination down at least 30% relative and diversion up at
least 10 percentage points, sustained in the final week.

## What's next
Photo-assisted material ID (on-device), Hindi voice input, warden WhatsApp
daily summary, and an MRF rejection-feedback loop so rules learn from real
rejected loads.

## Pre-submit checklist (Karan / parent)
- [x] Public GitHub repo created: https://github.com/Karanchhunchha/binright (empty at 13 Dec check)
- [ ] Code pushed (10-file list in REPO_AND_VIDEO_PACK.md) + public verified
- [ ] Demo video recorded per DEMO_SCRIPT.md, uploaded, link: ______
- [ ] Registered on Devpost, Theme track selected, solo
- [ ] Prize/payout rail re-verified on official rules page (headline $7,800
      vs $300 cash conflict in mirrors — confirm before expecting payout)
- [ ] Submit ≥1 day early; late submissions are not judged
