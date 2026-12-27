// Predefined array used for this assignment.
const items = ["BMW", "Audi", "Mercedes", "Toyota", "Honda", "Hyundai"];
const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const arrayView = document.getElementById("searchArray");
const message = document.getElementById("searchMessage");
let matchedItem = "";

function renderArray() {
  arrayView.innerHTML = "";
  items.forEach(item => {
    const chip = document.createElement("span");
    chip.className = "item-chip" + (item.toLowerCase() === matchedItem ? " match" : "");
    chip.textContent = item;
    arrayView.appendChild(chip);
  });
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const query = input.value.trim().toLowerCase();
  if (!query) { message.textContent = "Please enter a value to search."; matchedItem = ""; renderArray(); return; }
  const found = items.find(item => item.toLowerCase() === query);
  matchedItem = found ? found.toLowerCase() : "";
  message.textContent = found ? `“${found}” was found in the array.` : "No matches found.";
  renderArray();
});
renderArray();
