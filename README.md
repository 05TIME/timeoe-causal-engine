# TIMEŒ Causal Engine

A dependency-free, deterministic causal-model chatbot. It runs directly in a browser and is suited to GitHub Pages.

## Model

The app has explicit inputs: initial state, cause, rule, and intervention. The selected rule deterministically maps those inputs to an outcome. The chatbot uses the same fixed rule set for its answers.

## Run

Open `index.html` in a browser. No build step or API key is required.

## Extend

Add domain-specific rules to `rules` in `app.js`, then add the matching option in `index.html`.
