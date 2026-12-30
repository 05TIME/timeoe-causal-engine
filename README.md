# TIMEŒ Causal Engine — Developer Edition

TIMEŒ Causal Engine is a small, dependency-free browser demonstration of explicit, deterministic rule evaluation.

## What it currently does

The prototype accepts an initial-state description, a cause, a selected rule, and an intervention. It applies one of three predefined rule descriptions (strain, focus, or friction) and displays a textual outcome. Its chatbot returns fixed explanatory responses based on keyword matching.

## What it does not do

This release does **not** perform statistical causal discovery, estimate causal effects from data, learn structural causal models, forecast future events, or validate counterfactuals against observations. Its outputs are demonstrations of authored rules, not empirical findings or scientific evidence.

## Run locally

Open `index.html` in a modern browser. No build step, package installation, network request, or API key is required.

## Project map

- `index.html` — interface and input controls.
- `styles.css` — presentation.
- `app.js` — predefined rules, deterministic output, and keyword-based chatbot.
- `docs/MODEL_SCOPE.md` — model assumptions, limitations, and evaluation roadmap.
- `CONTRIBUTING.md` — contribution expectations.

## Development principles

1. Make assumptions and rule definitions explicit.
2. Distinguish authored rules from evidence-derived causal claims.
3. Prefer deterministic, reproducible examples.
4. Document limitations and negative results.
5. Never commit credentials, private datasets, unpublished research, or environment files.

## Research boundary

The private [TIMEŒ Scientific Research](https://github.com/05TIME/TIMEOE-Scientific-Research) repository remains the authoritative location for unpublished hypotheses, preregistration, physics research, experimental protocols, and internal evidence records. Only approved, self-contained software and public documentation belong here.

## License

MIT. See [LICENSE](LICENSE).
