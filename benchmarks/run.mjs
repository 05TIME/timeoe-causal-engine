import { readFile } from "node:fs/promises";
import { runStructuralModel } from "../model.js";

const dataset = JSON.parse(await readFile(new URL("./cases.json", import.meta.url), "utf8"));
let passed = 0;
const failures = [];

for (const item of dataset.cases) {
  try {
    const actual = runStructuralModel(item.input);
    const match = JSON.stringify(actual.path) === JSON.stringify(item.expected_path);
    if (match) passed += 1;
    else failures.push({ id: item.id, expected: item.expected_path, actual: actual.path });
  } catch (error) {
    failures.push({ id: item.id, error: error.message });
  }
}

const total = dataset.cases.length;
const score = total === 0 ? 0 : passed / total;
console.log(JSON.stringify({
  benchmark: "TIMEOE-public-rule-regression",
  schema_version: dataset.schema_version,
  cases: total,
  passed,
  failed: total - passed,
  exact_path_match_rate: score,
  interpretation: "Regression consistency against authored expected outputs only; not predictive accuracy or empirical causal validity.",
  failures
}, null, 2));

if (failures.length > 0 || total === 0) process.exitCode = 1;
