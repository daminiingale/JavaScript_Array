const names = ["Gaurav", "Kajal", "Maithili", "Anushka", "Vishwas"];
const form = document.getElementById("nameForm");
const input = document.getElementById("nameInput");
const message = document.getElementById("nameMessage");
const view = document.getElementById("namesArray");

function renderNames() {
  view.innerHTML = "";
  if (!names.length) { view.innerHTML = '<span class="note">No names added yet.</span>'; return; }
  names.forEach(name => {
    const chip = document.createElement("span");
    chip.className = "item-chip";
    chip.textContent = name;
    view.appendChild(chip);
  });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) { message.textContent = "Please enter a name."; return; }
  names.push(name);
  input.value = "";
  message.textContent = `${name} added.`;
  renderNames();
  input.focus();
});
document.getElementById("sortNames").addEventListener("click", () => {
  names.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  message.textContent = "Names sorted alphabetically.";
  renderNames();
});
document.getElementById("resetNames").addEventListener("click", () => {
  names.length = 0;
  message.textContent = "The names list has been reset.";
  renderNames();
});
renderNames();
