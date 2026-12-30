export const rules = Object.freeze({
  strain: Object.freeze({ effect: "capacity decreases", recovery: "capacity is restored" }),
  focus: Object.freeze({ effect: "output improves", recovery: "output returns to baseline" }),
  friction: Object.freeze({ effect: "progress slows", recovery: "progress accelerates" })
});

export function runStructuralModel({ state, cause, intervention, rule }) {
  const values = [state, cause, intervention];
  if (values.some((value) => typeof value !== "string" || !value.trim())) {
    throw new TypeError("state, cause, and intervention must be non-empty strings");
  }
  const relation = rules[rule];
  if (!relation) throw new RangeError(`Unknown rule: ${rule}`);
  return {
    outcome: `${cause.trim()} causes ${relation.effect}; ${intervention.trim()} causes ${relation.recovery}.`,
    path: [state.trim(), cause.trim(), relation.effect, intervention.trim(), relation.recovery]
  };
}

export function respond(text) {
  const value = String(text).toLowerCase();
  if (value.includes("friction")) return "Rule: increased friction delays progress. Reduce friction and progress accelerates.";
  if (value.includes("focus")) return "Rule: sustained focus improves output. Removing focus returns output to baseline.";
  if (value.includes("strain") || value.includes("sleep") || value.includes("stress")) return "Rule: strain reduces capacity. Removing strain enables recovery toward baseline.";
  if (value.includes("predict") || value.includes("future")) return "Provide an initial state, cause, and rule. The outcome follows deterministically.";
  if (value.includes("past") || value.includes("cause")) return "Trace backward: identify the observed state, then test which defined cause produces it.";
  return "No defined rule matched. Add a cause to the structural model, select its rule, and run the model.";
}
