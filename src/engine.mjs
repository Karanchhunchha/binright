// BinRight engine — contamination-first waste sorting + hostel audit.
// Deterministic, offline, no invented certainty: unknown items refuse.

export const BINS = {
  wet:        { label: "Wet / Organic",        hi: "Geela / Jaivik",     color: "#22c55e", icon: "🌿" },
  dry:        { label: "Dry Recyclable",       hi: "Sookha / Recycle",   color: "#3b82f6", icon: "♻️" },
  reject:     { label: "Reject / Landfill",    hi: "Reject / Kachra",    color: "#64748b", icon: "🗑️" },
  hazardous:  { label: "Hazardous / E-waste",  hi: "Khatarnak / E-waste",color: "#ef4444", icon: "⚠️" },
  sanitary:   { label: "Sanitary",             hi: "Sanitary",           color: "#a855f7", icon: "🧻" },
  reuse:      { label: "Reuse / Donate",       hi: "Dobara Use / Daan",  color: "#f59e0b", icon: "🤝" },
};

// Base catalogue: item -> material, clean bin, prep steps.
export const CATALOGUE = [
  { id:"banana-peel", name:"Banana peel", aliases:["kela","fruit peel","vegetable peel","sabzi"], material:"organic", bin:"wet", prep:["No plastic bag — loose in wet bin"] },
  { id:"leftover-food", name:"Leftover cooked food", aliases:["khana","rice","roti","mess food"], material:"organic", bin:"wet", prep:["Drain excess liquid first"] },
  { id:"tea-leaves", name:"Tea leaves / coffee grounds", aliases:["chai patti","coffee"], material:"organic", bin:"wet", prep:[] },
  { id:"plastic-bottle", name:"Plastic bottle (PET)", aliases:["pet bottle","water bottle","bisleri"], material:"pet-plastic", bin:"dry", prep:["Empty it","Crush flat","Cap back on"] },
  { id:"plastic-wrapper", name:"Chips / biscuit wrapper", aliases:["chips packet","wrapper","multilayer"], material:"multilayer-plastic", bin:"reject", prep:["Multilayer film is not recyclable in most Indian MRFs"] },
  { id:"cardboard", name:"Cardboard box", aliases:["gatta","carton","amazon box"], material:"paper", bin:"dry", prep:["Flatten it","Remove tape if easy"] },
  { id:"newspaper", name:"Newspaper / notebook paper", aliases:["akhbaar","paper","raddi"], material:"paper", bin:"dry", prep:["Keep dry — wet paper loses value"] },
  { id:"glass-bottle", name:"Glass bottle / jar", aliases:["kanch","glass jar"], material:"glass", bin:"dry", prep:["Rinse quickly","Keep unbroken if possible"] },
  { id:"aluminium-can", name:"Aluminium / tin can", aliases:["cold drink can","tin"], material:"metal", bin:"dry", prep:["Empty and rinse"] },
  { id:"battery", name:"Battery (AA / phone / laptop)", aliases:["cell","lithium"], material:"hazardous", bin:"hazardous", prep:["Tape terminals","Never in wet/dry bin — fire risk in trucks"] },
  { id:"phone", name:"Old phone / charger / cable", aliases:["e-waste","charger","earphone"], material:"e-waste", bin:"hazardous", prep:["Give to e-waste collection, not kabadi mixed lot"] },
  { id:"medicine", name:"Expired medicine", aliases:["dawai","tablet","syrup"], material:"hazardous", bin:"hazardous", prep:["Return to pharmacy take-back if available","Do not flush"] },
  { id:"sanitary-pad", name:"Sanitary pad / diaper", aliases:["pad","diaper","napkin"], material:"sanitary", bin:"sanitary", prep:["Wrap in paper","Mark with red dot if your city asks"] },
  { id:"mask-gloves", name:"Used mask / gloves", aliases:["mask"], material:"sanitary", bin:"sanitary", prep:["Cut ear loops so animals don't get tangled"] },
  { id:"clothes", name:"Old clothes (wearable)", aliases:["kapde","shirt","jeans"], material:"textile", bin:"reuse", prep:["Wash before donating"] },
  { id:"torn-clothes", name:"Torn / stained clothes", aliases:["phate kapde","rag","torn clothes","stained clothes"], material:"textile", bin:"reject", prep:["Use as cleaning rag first"] },
  { id:"coconut-shell", name:"Coconut shell", aliases:["nariyal"], material:"organic-hard", bin:"wet", prep:["Hard shell — some composters reject; check local rule"] },
  { id:"egg-shell", name:"Eggshell", aliases:["anda"], material:"organic", bin:"wet", prep:[] },
  { id:"thermocol", name:"Thermocol / styrofoam", aliases:["styrofoam","foam packing"], material:"foam", bin:"reject", prep:["Reuse for packing before throwing"] },
  { id:"ceramic", name:"Broken ceramic / mug", aliases:["ceramic mug","broken mug","plate broken"], material:"ceramic", bin:"reject", prep:["Wrap sharp edges, label 'sharp'"] },
];

const HAZARD_WORDS = ["battery","cell","lithium","medicine","dawai","chemical","paint","acid","syringe","needle","bulb","tube light","cfl","mercury"];
const SANITARY_WORDS = ["pad","diaper","sanitary","mask","bandage","tissue with blood"];

/**
 * Classify an item. Condition overrides base bin — contamination is the
 * #1 reason recyclable loads get rejected at MRFs, so it wins over material.
 * condition: clean | food-soiled | wet | oily | broken-glass | mixed
 */
const phraseIn = (phrase, text) =>
  new RegExp(`(^|[^a-z0-9])${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`).test(text);

export function classify(query, condition = "clean") {
  let q = String(query || "").trim().toLowerCase();
  if (!q) return refusal("Tell me the item name first.");

  // Condition words typed in the query itself ("broken glass",
  // "food-soiled cardboard") must not be ignored just because the
  // condition selector still says Clean.
  if (condition === "clean") {
    if (/\bbroken\b|\bsharp\b/.test(q)) condition = "broken-glass";
    else if (/food-soiled|greasy|soiled/.test(q)) condition = "food-soiled";
    else if (/\boily\b/.test(q)) condition = "oily";
    else if (/^wet\b|\bsoaked\b/.test(q)) condition = "wet";
    q = q.replace(/\b(broken|sharp|food-soiled|greasy|soiled|oily|wet|soaked)\b/g, " ").replace(/\s+/g, " ").trim();
    if (!q) return refusal("Tell me the item name first.");
  }

  // Hazard / sanitary keyword guard runs before catalogue match.
  // Whole-phrase matching only: "ipad" is not a sanitary pad and
  // "cellulose" is not a battery cell.
  if (HAZARD_WORDS.some(w => phraseIn(w, q)))
    return verdict("hazardous", 0.95, "Hazardous keyword detected — safety beats sorting.",
      ["Keep separate", "Hand to hazardous / e-waste collection"]);
  if (SANITARY_WORDS.some(w => phraseIn(w, q)))
    return verdict("sanitary", 0.95, "Sanitary waste must never mix with wet/dry.",
      ["Wrap in paper", "Sanitary bin only"]);

  // Exact name/id first, then longest whole-phrase alias, then a whole
  // word of the item name (min 3 chars — "a" must refuse, not match banana).
  let item = CATALOGUE.find(i => i.name.toLowerCase() === q || i.id === q);
  if (!item) {
    let best = null;
    for (const i of CATALOGUE) for (const a of i.aliases)
      if (phraseIn(a, q) && (!best || a.length > best.len)) best = { item: i, len: a.length };
    item = best?.item;
  }
  if (!item && q.length >= 3)
    item = CATALOGUE.find(i => phraseIn(q, i.name.toLowerCase()));
  if (!item) return refusal(`I don't know "${query}" yet — I won't guess a bin. Use the guided wizard or ask your hostel warden / local collector.`);

  // Contamination overrides.
  if (condition === "food-soiled" || condition === "oily") {
    if (item.material === "paper")
      return verdict("wet", 0.9, `${item.name} with food/oil on it can't be recycled — fibres are ruined. It composts instead.`,
        ["Tear into small pieces for faster composting"], item);
    if (["pet-plastic","glass","metal"].includes(item.material))
      return verdict("dry", 0.85, `${item.name} is recyclable only after a quick rinse — food residue contaminates the whole bale.`,
        ["Rinse once", ...item.prep], item);
  }
  if (condition === "wet" && item.material === "paper")
    return verdict("wet", 0.8, "Wet paper has near-zero recycling value and jams sorting lines.",
      ["If only damp, dry it and it goes back to Dry"], item);
  if (condition === "broken-glass")
    return verdict("reject", 0.95, "Broken glass is a safety hazard for waste workers — never loose in Dry.",
      ["Wrap in thick paper/cardboard", "Label 'BROKEN GLASS / SHARP'", "Reject bin"], item);
  if (condition === "mixed")
    return verdict("reject", 0.7, "Mixed-material items can't be separated at the MRF — they get rejected as a load.",
      ["Separate parts if you can, then re-check each part"], item);

  return verdict(item.bin, 0.92, `${item.name} (${item.material}) goes to ${BINS[item.bin].label} when clean.`,
    item.prep, item);
}

function verdict(bin, confidence, why, prep, item = null) {
  return { ok: true, bin, binLabel: BINS[bin].label, confidence, why, prep, item: item?.name ?? null };
}
function refusal(why) {
  return { ok: false, bin: null, confidence: 0, why, prep: [] };
}

// Guided wizard: material + form + contamination -> same engine, no guessing.
export function wizard({ material, contamination }) {
  const map = {
    organic: "banana-peel", paper: "newspaper", "pet-plastic": "plastic-bottle",
    glass: "glass-bottle", metal: "aluminium-can", textile: "clothes",
    "e-waste": "phone", sanitary: "sanitary-pad", unknown: null,
  };
  const id = map[material];
  if (!id) return refusal("Material unknown — a wrong bin is worse than asking. Check with your collector.");
  return classify(id, contamination || "clean");
}

// ---- Hostel audit -------------------------------------------------------
// log entry: { date, floor, wetKg, dryKg, rejectKg, hazardousKg, contaminatedKg }
export function auditSummary(log) {
  const t = { wet:0, dry:0, reject:0, hazardous:0, contaminated:0, total:0 };
  const kg = v => { const n = +v; return Number.isFinite(n) && n > 0 ? n : 0; };
  for (const e of log || []) {
    t.wet += kg(e.wetKg); t.dry += kg(e.dryKg); t.reject += kg(e.rejectKg);
    t.hazardous += kg(e.hazardousKg); t.contaminated += kg(e.contaminatedKg);
  }
  t.total = t.wet + t.dry + t.reject + t.hazardous;
  const pct = n => t.total ? Math.min(100, +(100*n/t.total).toFixed(1)) : 0;
  return {
    ...t,
    diversionRate: pct(t.wet + t.dry),          // kept out of landfill
    contaminationRate: pct(t.contaminated),     // share wrongly binned
    rejectRate: pct(t.reject),
    // Estimate only — factors labelled in UI. Wet->compost avoids landfill
    // methane; dry recycling avoids virgin production. kg CO2e per kg.
    co2eAvoidedKg: +(t.wet*0.5 + t.dry*1.2).toFixed(1),
    grade: grade(pct(t.wet+t.dry), pct(t.contaminated)),
  };
}
function grade(diversion, contamination) {
  if (diversion >= 80 && contamination <= 5) return "A";
  if (diversion >= 65 && contamination <= 10) return "B";
  if (diversion >= 50 && contamination <= 20) return "C";
  if (diversion >= 35) return "D";
  return "E";
}

export function floorLeaderboard(log) {
  const by = {};
  for (const e of log) (by[e.floor] ??= []).push(e);
  return Object.entries(by)
    .map(([floor, entries]) => ({ floor, ...auditSummary(entries) }))
    .sort((a,b) => b.diversionRate - a.diversionRate || a.contaminationRate - b.contaminationRate);
}

// Recyclable lots: pickup only when a lot is worth a collector's trip.
export function pickupPlan(lots, minKg = 10) {
  const valid = (lots || []).filter(l => Number.isFinite(+l.kg) && +l.kg >= 0);
  const ready = valid.filter(l => l.kg >= minKg).sort((a,b) => b.kg - a.kg);
  const waiting = valid.filter(l => l.kg < minKg)
    .map(l => ({ ...l, needMoreKg: +(minKg - l.kg).toFixed(1) }));
  return { ready, waiting, totalReadyKg: +ready.reduce((s,l)=>s+l.kg,0).toFixed(1) };
}

export function toCSV(log) {
  const head = "date,floor,wetKg,dryKg,rejectKg,hazardousKg,contaminatedKg";
  const cell = v => {
    let s = String(v ?? "");
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // spreadsheet formula-injection guard
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const rows = (log || []).map(e =>
    [e.date,e.floor,e.wetKg,e.dryKg,e.rejectKg,e.hazardousKg,e.contaminatedKg].map(cell).join(","));
  return [head, ...rows].join("\n");
}

// Demo seed — clearly labelled demo data in UI, not real measurements.
export const DEMO_LOG = [
  { date:"2026-12-08", floor:"Floor 1", wetKg:18, dryKg:9,  rejectKg:6, hazardousKg:0.5, contaminatedKg:3.2 },
  { date:"2026-12-08", floor:"Floor 2", wetKg:15, dryKg:12, rejectKg:4, hazardousKg:0,   contaminatedKg:1.4 },
  { date:"2026-12-09", floor:"Floor 1", wetKg:20, dryKg:10, rejectKg:5, hazardousKg:0,   contaminatedKg:2.6 },
  { date:"2026-12-09", floor:"Floor 2", wetKg:16, dryKg:14, rejectKg:3, hazardousKg:1,   contaminatedKg:1.1 },
  { date:"2026-12-10", floor:"Floor 1", wetKg:19, dryKg:11, rejectKg:4, hazardousKg:0,   contaminatedKg:1.8 },
  { date:"2026-12-10", floor:"Floor 2", wetKg:17, dryKg:15, rejectKg:3, hazardousKg:0.5, contaminatedKg:0.9 },
];
export const DEMO_LOTS = [
  { material:"PET bottles", kg:12.5 }, { material:"Cardboard", kg:18 },
  { material:"Glass", kg:6 }, { material:"Aluminium cans", kg:3.5 },
  { material:"Newspaper (raddi)", kg:22 },
];
