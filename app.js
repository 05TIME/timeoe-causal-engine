import { runStructuralModel, respond } from "./model.js";

const $ = (id) => document.getElementById(id);

function escapeHtml(value) {
  const node = document.createElement("div");
  node.textContent = value;
  return node.innerHTML;
}

function runModel() {
  const result = runStructuralModel({
    state: $("state").value,
    cause: $("cause").value,
    intervention: $("intervention").value,
    rule: $("rule").value
  });
  $("outcome").textContent = result.outcome;
  $("causal-path").innerHTML = result.path
    .map((part, index) => `${index ? "<b>→</b>" : ""}<span>${escapeHtml(part)}</span>`).join("");
}

$("model-form").addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    runModel();
  } catch (error) {
    $("outcome").textContent = error.message;
  }
});

$("chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("chat-input");
  const messages = $("messages");
  messages.insertAdjacentHTML("beforeend", `<p class="user">${escapeHtml(input.value)}</p><p class="bot">${escapeHtml(respond(input.value))}</p>`);
  input.value = "";
  messages.scrollTop = messages.scrollHeight;
});
