# Model scope and evaluation

## Current model

The browser prototype is a deterministic rule demonstration. It uses a fixed mapping:

- strain → capacity decreases; recovery → capacity is restored
- focus → output improves; recovery → output returns to baseline
- friction → progress slows; recovery → progress accelerates

The selected rule determines the displayed textual relation. The initial-state field is descriptive input; it is not used to estimate or update a measured state. The chatbot uses keyword matching and fixed responses.

## Interpretation

The application illustrates how an explicitly authored rule can map inputs to a described outcome. It should not be described as discovering causes, proving causal relationships, or predicting real-world outcomes.

## Limitations

- No data ingestion or statistical estimation.
- No learned parameters or fitted model.
- No uncertainty estimates or confidence intervals.
- No temporal state-transition model.
- No validated counterfactual identification.
- No comparison against scientific or machine-learning baselines.
- Chat responses are keyword-triggered templates, not a general language model.

## Evaluation roadmap

Before making stronger claims, future work should:

1. Specify a formal model and target estimands.
2. Define benchmark tasks and public datasets.
3. Establish simple, relevant baselines.
4. Predefine metrics and train/test or temporal splits.
5. Report uncertainty, sensitivity, ablations, and failure cases.
6. Make experiments reproducible and independently reviewable.

A simulated intervention is not, by itself, evidence that the same intervention would cause the stated outcome in the real world.
