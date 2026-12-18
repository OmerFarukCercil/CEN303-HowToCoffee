// =========================================================
// home.js - home page
// Ratio calculator: coffee grams x ratio = water grams.
// It updates on every "input" event, so there is no button to press.
// =========================================================

const calculatorForm = document.getElementById("ratio-calculator");
const coffeeInput = document.getElementById("coffee-grams");
const ratioInput = document.getElementById("ratio");
const ratioValue = document.getElementById("ratio-value");
const calculatorResult = document.getElementById("calculator-result");

// Paper and grounds hold back about 2 g of water for each gram of coffee.
const WATER_KEPT_PER_GRAM = 2;

function updateCalculator() {
  const coffeeGrams = Number(coffeeInput.value);
  const ratio = Number(ratioInput.value);

  ratioValue.textContent = `1:${ratio}`;

  // An empty box gives 0, letters give NaN: both are not valid amounts.
  const isValid = coffeeGrams > 0 && coffeeGrams <= 200;
  calculatorResult.classList.toggle("is-error", !isValid);

  if (!isValid) {
    calculatorResult.textContent = "Enter an amount of coffee between 1 and 200 g.";
    return;
  }

  const waterGrams = Math.round(coffeeGrams * ratio);
  const cupSize = Math.round(waterGrams - coffeeGrams * WATER_KEPT_PER_GRAM);
  calculatorResult.textContent =
    `Use ${waterGrams} g of water. You will get about ${cupSize} ml of coffee.`;
}

coffeeInput.addEventListener("input", updateCalculator);
ratioInput.addEventListener("input", updateCalculator);

// Pressing Enter in the box would reload the page; there is nothing to send.
calculatorForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

updateCalculator();
