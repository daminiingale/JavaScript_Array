const marks = [];
const form = document.getElementById("marksForm");
const input = document.getElementById("markInput");
const message = document.getElementById("marksMessage");
const arrayView = document.getElementById("marksArray");

function renderMarks() {
  arrayView.innerHTML = "";
  if (!marks.length) {
    arrayView.innerHTML = '<span class="note">No marks added yet.</span>';
  } else {
    marks.forEach(mark => {
      const chip = document.createElement("span");
      chip.className = "item-chip";
      chip.textContent = mark;
      arrayView.appendChild(chip);
    });
  }
}
function calculate() {
  if (!marks.length) { message.textContent = "Please add at least one mark before calculating."; return; }
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  document.getElementById("total").textContent = Number(total.toFixed(2));
  document.getElementById("average").textContent = (total / marks.length).toFixed(2);
  document.getElementById("highest").textContent = Math.max(...marks);
  document.getElementById("lowest").textContent = Math.min(...marks);
  message.textContent = `Calculated results for ${marks.length} mark(s).`;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const value = input.value.trim();
  const mark = Number(value);
  if (value === "" || !Number.isFinite(mark) || mark < 0 || mark > 100) {
    message.textContent = "Enter a valid mark between 0 and 100."; return;
  }
  marks.push(mark);
  input.value = "";
  message.textContent = "";
  renderMarks();
  calculate();
  input.focus();
});
document.getElementById("calculateMarks").addEventListener("click", calculate);
document.getElementById("resetMarks").addEventListener("click", () => {
  marks.length = 0;
  ["total", "average", "highest", "lowest"].forEach(id => document.getElementById(id).textContent = "—");
  message.textContent = "Marks and results have been reset.";
  renderMarks();
});
renderMarks();
