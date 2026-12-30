import test from "node:test";
import assert from "node:assert/strict";
import { runStructuralModel, respond, rules } from "../model.js";

test("all declared rules have effect and recovery outputs", () => {
  assert.deepEqual(Object.keys(rules).sort(), ["focus", "friction", "strain"]);
  for (const relation of Object.values(rules)) {
    assert.equal(typeof relation.effect, "string");
    assert.equal(typeof relation.recovery, "string");
  }
});

test("strain model returns deterministic outcome and ordered path", () => {
  const input = { state: "stable", cause: "missed sleep", intervention: "restore sleep", rule: "strain" };
  const expected = {
    outcome: "missed sleep causes capacity decreases; restore sleep causes capacity is restored.",
    path: ["stable", "missed sleep", "capacity decreases", "restore sleep", "capacity is restored"]
  };
  assert.deepEqual(runStructuralModel(input), expected);
  assert.deepEqual(runStructuralModel(input), expected);
});

test("focus and friction rules resolve", () => {
  assert.match(runStructuralModel({state:"ready",cause:"focus",intervention:"pause",rule:"focus"}).outcome, /output improves/);
  assert.match(runStructuralModel({state:"moving",cause:"friction",intervention:"remove friction",rule:"friction"}).outcome, /progress slows/);
});

test("rejects empty model inputs and unknown rules", () => {
  assert.throws(() => runStructuralModel({state:"",cause:"x",intervention:"y",rule:"strain"}), TypeError);
  assert.throws(() => runStructuralModel({state:"x",cause:"y",intervention:"z",rule:"unknown"}), RangeError);
});

test("chat responses map to declared keyword rules", () => {
  assert.match(respond("What if friction rises?"), /friction delays progress/);
  assert.match(respond("How does focus work?"), /focus improves output/);
  assert.match(respond("I missed sleep"), /strain reduces capacity/);
  assert.match(respond("unmapped topic"), /No defined rule matched/);
});
