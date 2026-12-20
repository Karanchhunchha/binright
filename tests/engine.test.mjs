import { test } from "node:test";
import assert from "node:assert/strict";
import { classify, wizard, auditSummary, floorLeaderboard, pickupPlan, toCSV, DEMO_LOG, DEMO_LOTS } from "../src/engine.mjs";

test("clean PET bottle -> dry with prep", () => {
  const r = classify("plastic bottle");
  assert.equal(r.bin, "dry"); assert.ok(r.prep.length >= 2);
});
test("food-soiled cardboard -> wet, not dry (contamination wins)", () => {
  assert.equal(classify("cardboard", "food-soiled").bin, "wet");
});
test("oily plastic bottle stays dry but demands rinse", () => {
  const r = classify("plastic bottle", "oily");
  assert.equal(r.bin, "dry"); assert.match(r.prep[0], /rinse/i);
});
test("wet newspaper -> wet; dry newspaper -> dry", () => {
  assert.equal(classify("newspaper", "wet").bin, "wet");
  assert.equal(classify("newspaper").bin, "dry");
});
test("broken glass -> reject with safety prep", () => {
  const r = classify("glass bottle", "broken-glass");
  assert.equal(r.bin, "reject"); assert.match(r.prep.join(" "), /SHARP/);
});
test("battery keyword -> hazardous even via alias", () => {
  assert.equal(classify("AA cell").bin, "hazardous");
  assert.equal(classify("expired medicine").bin, "hazardous");
});
test("sanitary pad -> sanitary, never wet", () => {
  assert.equal(classify("sanitary pad").bin, "sanitary");
});
test("chips wrapper (multilayer) -> reject, honest non-recyclable", () => {
  assert.equal(classify("chips packet").bin, "reject");
});
test("unknown item refuses instead of guessing", () => {
  const r = classify("quantum flux capacitor");
  assert.equal(r.ok, false); assert.equal(r.bin, null);
});
test("empty query refuses", () => assert.equal(classify("").ok, false));
test("hindi alias works: kela -> wet, akhbaar -> dry", () => {
  assert.equal(classify("kela").bin, "wet");
  assert.equal(classify("akhbaar").bin, "dry");
});
test("wizard unknown material refuses", () => {
  assert.equal(wizard({ material: "unknown" }).ok, false);
  assert.equal(wizard({ material: "paper", contamination: "food-soiled" }).bin, "wet");
});
test("audit summary math on demo log", () => {
  const s = auditSummary(DEMO_LOG);
  assert.ok(s.total > 0);
  assert.ok(s.diversionRate > 70 && s.diversionRate < 90);
  assert.ok(s.contaminationRate > 0 && s.contaminationRate < 10);
  assert.ok(s.co2eAvoidedKg > 0);
  assert.match(s.grade, /^[A-E]$/);
});
test("empty audit is zeros, grade E, no NaN", () => {
  const s = auditSummary([]);
  assert.equal(s.total, 0); assert.equal(s.diversionRate, 0); assert.equal(s.grade, "E");
});
test("floor leaderboard ranks cleaner floor first", () => {
  const lb = floorLeaderboard(DEMO_LOG);
  assert.equal(lb[0].floor, "Floor 2");
});
test("pickup plan: only lots >=10kg ready, waiting shows shortfall", () => {
  const p = pickupPlan(DEMO_LOTS, 10);
  assert.equal(p.ready.length, 3);
  assert.equal(p.waiting.find(l => l.material === "Glass").needMoreKg, 4);
  assert.equal(p.totalReadyKg, 52.5);
});
test("CSV export has header + one row per entry", () => {
  const csv = toCSV(DEMO_LOG);
  assert.equal(csv.split("\n").length, DEMO_LOG.length + 1);
  assert.match(csv, /^date,floor,wetKg/);
});

test("keyword guards are whole-phrase: ipad/cellulose do not false-trigger", () => {
  assert.equal(classify("ipad").ok, false);
  assert.equal(classify("cellulose").ok, false);
  assert.equal(classify("a").ok, false);
});
test("condition words in the query are honoured", () => {
  assert.equal(classify("broken glass").bin, "reject");
  assert.equal(classify("food-soiled cardboard").bin, "wet");
  assert.equal(classify("torn clothes").bin, "reject");
  assert.equal(classify("ceramic mug").bin, "reject");
});
test("audit clamps negative/NaN weights and CSV quotes hostile floors", () => {
  const s = auditSummary([{ floor: "F", wetKg: -5, dryKg: 10, rejectKg: 0, hazardousKg: 0, contaminatedKg: 99 }]);
  assert.equal(s.wet, 0); assert.ok(s.contaminationRate <= 100);
  const csv = toCSV([{ date: "2026-01-01", floor: "=cmd,Floor\n2", wetKg: 1, dryKg: 2, rejectKg: 3, hazardousKg: 0, contaminatedKg: 0 }]);
  assert.match(csv, /"'=cmd,Floor\n2"/);
});
