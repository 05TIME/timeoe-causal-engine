const $ = (id) => document.getElementById(id);

const rules = {
  strain: { effect: "capacity decreases", recovery: "capacity is restored" },
  focus: { effect: "output improves", recovery: "output returns to baseline" },
  friction: { effect: "progress slows", recovery: "progress accelerates" }
};

function runModel() {
  const state = $("state").value.trim();
  const cause = $("cause").value.trim();
  const intervention = $("intervention").value.trim();
  const relation = rules[$("rule").value];
  $("outcome").textContent = `${cause} causes ${relation.effect}; ${intervention} causes ${relation.recovery}.`;
  $("causal-path").innerHTML = [state, cause, relation.effect, intervention, relation.recovery]
    .map((part, index) => `${index ? "<b>→</b>" : ""}<span>${escapeHtml(part)}</span>`).join("");
}

function escapeHtml(value) { const node = document.createElement("div"); node.textContent = value; return node.innerHTML; }
function respond(text) {
  const value = text.toLowerCase();
  if (value.includes("friction")) return "Rule: increased friction delays progress. Reduce friction and progress accelerates.";
  if (value.includes("focus")) return "Rule: sustained focus improves output. Removing focus returns output to baseline.";
  if (value.includes("strain") || value.includes("sleep") || value.includes("stress")) return "Rule: strain reduces capacity. Removing strain enables recovery toward baseline.";
  if (value.includes("predict") || value.includes("future")) return "Provide an initial state, cause, and rule. The outcome follows deterministically.";
  if (value.includes("past") || value.includes("cause")) return "Trace backward: identify the observed state, then test which defined cause produces it.";
  return "No defined rule matched. Add a cause to the structural model, select its rule, and run the model.";
}

$("model-form").addEventListener("submit", (event) => { event.preventDefault(); runModel(); });
$("chat-form").addEventListener("submit", (event) => {
  event.preventDefault(); const input = $("chat-input"); const messages = $("messages");
  messages.insertAdjacentHTML("beforeend", `<p class="user">${escapeHtml(input.value)}</p><p class="bot">${escapeHtml(respond(input.value))}</p>`);
  input.value = ""; messages.scrollTop = messages.scrollHeight;
});
