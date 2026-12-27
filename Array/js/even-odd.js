const numbers = [];
const form = document.getElementById("numberForm");
const input = document.getElementById("numberInput");
const message = document.getElementById("numberMessage");
const original = document.getElementById("originalArray");
const evenView = document.getElementById("evenNumbers");
const oddView = document.getElementById("oddNumbers");

function showValues(container, values) {
  container.innerHTML = "";
  values.forEach(value => {
    const chip = document.createElement("span");
    chip.className = "item-chip";
    chip.textContent = value;
    container.appendChild(chip);
  });
}
function renderOriginal() {
  original.innerHTML = "";
  if (!numbers.length) { original.innerHTML = '<span class="note">No numbers added yet.</span>'; return; }
  showValues(original, numbers);
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const raw = input.value.trim();
  const value = Number(raw);
  if (raw === "" || !Number.isSafeInteger(value)) {
    message.textContent = "Please enter a valid whole number."; return;
  }
  numbers.push(value);
  input.value = "";
  message.textContent = "";
  renderOriginal();
  input.focus();
});
document.getElementById("showEven").addEventListener("click", () => {
  showValues(evenView, numbers.filter(number => number % 2 === 0));
});
document.getElementById("showOdd").addEventListener("click", () => {
  showValues(oddView, numbers.filter(number => number % 2 !== 0));
});
document.getElementById("clearNumbers").addEventListener("click", () => {
  numbers.length = 0;
  evenView.innerHTML = "";
  oddView.innerHTML = "";
  message.textContent = "Array cleared.";
  renderOriginal();
});
renderOriginal();
