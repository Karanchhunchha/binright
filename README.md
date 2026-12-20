# BinRight — contamination-first waste sorting coach

**Arbiter Hacks V1 · Theme Track: Rethinking Waste** · by Karan Chhunchha
Deadline: Mon 21 Dec 2026, 10:30 AM IST (Dec 20, 9:00 PM PST).

## The problem
Hostels and campuses in India segregate into wet/dry/reject, but loads still get
rejected at material recovery facilities because of **contamination**: food-soiled
cardboard in Dry, batteries in Wet, sanitary waste mixed in. People don't fail
because they don't care — they fail at the 5-second decision at the bin, and
wardens have no numbers to see which floor is improving.

## What BinRight does
1. **Which bin?** — item + *condition* classifier. Condition overrides material:
   food-soiled cardboard → Wet (fibres ruined), oily PET → Dry only after rinse,
   broken glass → Reject with safety prep, battery/medicine keywords → Hazardous,
   sanitary → Sanitary. English + Hinglish aliases (kela, akhbaar, chips packet).
2. **Honest refusal** — unknown items get "I won't guess" + where to ask, never a
   fabricated bin. Rule-based catalogue, no fake image-AI claims.
3. **Guided wizard** — material + contamination decision path for unknown items.
4. **Hostel audit** — daily per-floor weigh-ins → diversion rate, contamination
   rate, grade (A–E), floor leaderboard, estimated CO₂e avoided (factors labelled
   as estimates), CSV export, localStorage persistence. Seed data is labelled demo.
5. **Collector pickup plan** — recyclable lots become pickup-ready at 10 kg so a
   kabadiwala trip is worth it; waiting lots show exact shortfall.

## Run
```bash
python3 -m http.server 8080 --directory .
# open http://localhost:8080
npm test   # node:test, zero dependencies
```

## How I'd measure whether it worked
Pilot one hostel for 4 weeks: baseline week vs. weeks 2–4 with BinRight posters
(QR to the checker) at bins + daily weigh-ins. Success = contamination rate down
≥30% relative and diversion rate up ≥10 points, sustained in week 4. Secondary:
number of checker queries per floor vs. that floor's contamination change.

## Honest limits
20-item catalogue + hazard/sanitary guards; city rules vary (flagged in-app);
CO₂e factors are estimates; demo audit data is not real measurement.
Next: photo-assisted material ID with on-device model, Hindi voice input,
warden WhatsApp daily summary, MRF rejection feedback loop.

## Stack
Vanilla HTML/CSS/JS + ES modules, zero dependencies, fully offline.
Engine (`src/engine.mjs`) is pure and unit-tested (`tests/engine.test.mjs`).
