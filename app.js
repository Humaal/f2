const valueEl = document.getElementById("value");
const buttons = document.querySelector(".buttons");
const resetBtn = document.getElementById("reset");

let value = 0;

// Update UI
const updateUI = () => {
  valueEl.textContent = value;
};

// Handle increase/decrease (Event Delegation )
buttons.addEventListener("click", (e) => {
  const action = e.target.closest("button")?.dataset.action;

  if (!action) return;

  if (action === "increase") value++;
  if (action === "decrease" && value > 0) value--;

  updateUI();
});

// Reset
resetBtn.addEventListener("click", () => {
  value = 0;
  updateUI();
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") value++;
  if (e.key === "ArrowDown" && value > 0) value--;

  updateUI();
});