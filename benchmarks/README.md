# Public benchmark: deterministic rule regression

## Purpose

This small benchmark checks whether the public TIMEŒ developer prototype returns the exact expected path for a set of authored rule examples.

It is a **software regression benchmark**, not a scientific or predictive benchmark. The examples are illustrative and their expected outputs are authored from the prototype's current rules. A perfect score does not establish that the rules describe the real world, identify causal effects from data, or predict unseen events.

## Run

Requires Node.js 22 or later. From the repository root:

```bash
node benchmarks/run.mjs
```

## Metric

- **Exact path match rate** = cases whose returned path exactly matches the authored expected path / total cases.
- A failed case exits with status 1 so CI can detect regressions.

## Dataset

See [cases.json](./cases.json). Each case includes an ID, an explanation, model inputs and an expected ordered path. The dataset is intentionally small and transparent.

## Limits and next steps

- Cases are hand-authored, not sampled from a representative real-world population.
- There is no held-out test set, uncertainty estimate, calibration analysis or comparison against an empirical baseline.
- The current rules are deterministic mappings, not learned structural causal models.
- Future benchmark versions should be preregistered where appropriate, include independently sourced datasets, define task-specific baselines and metrics, and report failures as well as successes.
