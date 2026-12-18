// =========================================================
// recipes.js - recipes page
// Loads the recipes from JSON (with loading/error states)
// and creates a card for each one with createElement.
// =========================================================

const RECIPES_URL = "data/recipes.json";

const statusMessage = document.getElementById("status");
const recipeGrid = document.getElementById("recipe-grid");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const methodFilter = document.getElementById("method-filter");

// The full list from the JSON file. Filters always start from this list,
// so clearing the search brings every recipe back.
let allRecipes = [];

// ---------- Loading / error messages ----------
function showStatus(text, type) {
  statusMessage.textContent = text;
  statusMessage.classList.toggle("is-loading", type === "loading");
  statusMessage.classList.toggle("is-error", type === "error");
  statusMessage.hidden = false;
}

function hideStatus() {
  statusMessage.hidden = true;
}

// ---------- Load the data ----------
async function loadRecipes() {
  showStatus("Loading recipes...", "loading");
  try {
    allRecipes = await fetchJson(RECIPES_URL); // defined in main.js
    hideStatus();
    applyFilters();
  } catch (error) {
    console.error(error);
    showStatus("Could not load the recipes. Please try again later.", "error");
  }
}

// ---------- Recipe cards ----------
const PLACEHOLDER_IMAGE = "img/placeholder.svg";

// Small helper: creates an element, gives it a class and text.
// Text always goes in with textContent, never innerHTML.
function createElementWithText(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  element.textContent = text;
  return element;
}

// 20 g of coffee and 300 g of water -> "1:15"
function formatRatio(dose, water) {
  const ratio = water / dose;
  return `1:${Math.round(ratio * 10) / 10}`;
}

function createRecipeImage(recipe) {
  const image = document.createElement("img");
  image.className = "card-image";
  image.src = recipe.image;
  image.alt = recipe.alt;
  image.width = 400;
  image.height = 300;
  image.loading = "lazy";

  // If the photo is missing, show a placeholder instead of a broken image.
  image.addEventListener("error", () => {
    if (!image.src.endsWith(PLACEHOLDER_IMAGE)) {
      image.src = PLACEHOLDER_IMAGE;
    }
  }, { once: true });

  return image;
}

// A list of label/value pairs: Ratio 1:15, Grind Coarse, ...
function createFactList(recipe) {
  const facts = [
    ["Ratio", formatRatio(recipe.dose, recipe.water)],
    ["Coffee", `${recipe.dose} g`],
    ["Water", `${recipe.water} g at ${recipe.temperature} °C`],
    ["Grind", recipe.grind],
    ["Time", recipe.totalTime],
    ["Level", recipe.difficulty],
  ];

  const list = document.createElement("dl");
  list.className = "card-facts";

  facts.forEach(([label, value]) => {
    const item = document.createElement("div");
    item.append(
      createElementWithText("dt", "", label),
      createElementWithText("dd", "", value)
    );
    list.append(item);
  });

  return list;
}

// The steps are hidden inside <details> until the user opens them.
function createStepList(recipe) {
  const details = document.createElement("details");
  details.className = "card-steps";
  details.append(createElementWithText("summary", "", "Show steps"));

  const list = document.createElement("ol");
  recipe.steps.forEach((step) => {
    const item = document.createElement("li");
    item.append(
      createElementWithText("span", "step-time", step.time),
      createElementWithText("span", "", step.action)
    );
    list.append(item);
  });

  details.append(list);
  return details;
}

function createRecipeCard(recipe) {
  const card = document.createElement("article");
  card.className = "card";

  const body = document.createElement("div");
  body.className = "card-body";

  const methodLabel = recipe.iced ? `${recipe.method} · Iced` : recipe.method;

  body.append(
    createElementWithText("p", "card-method", methodLabel),
    createElementWithText("h2", "card-title", recipe.name),
    createElementWithText("p", "card-author", `Source: ${recipe.author}`),
    createElementWithText("p", "card-description", recipe.description),
    createFactList(recipe),
    createStepList(recipe)
  );

  card.append(createRecipeImage(recipe), body);
  return card;
}

function renderRecipes(recipes) {
  recipeGrid.replaceChildren();

  if (recipes.length === 0) {
    showStatus("No recipes found. Try another search or method.", "empty");
    return;
  }

  hideStatus();
  recipes.forEach((recipe) => {
    recipeGrid.append(createRecipeCard(recipe));
  });
}

// ---------- Search and filter ----------

// All the text a search can match, in lowercase:
// name, method, source, description, grind and tags.
function getSearchableText(recipe) {
  return [
    recipe.name,
    recipe.method,
    recipe.author,
    recipe.description,
    recipe.grind,
    ...recipe.tags,
  ].join(" ").toLowerCase();
}

function matchesFilters(recipe, searchText, method) {
  const matchesMethod = method === "all" || recipe.method === method;
  const matchesSearch = getSearchableText(recipe).includes(searchText);
  return matchesMethod && matchesSearch;
}

// Reads the controls, filters the full list and redraws the cards.
function applyFilters() {
  const searchText = searchInput.value.trim().toLowerCase();
  const method = methodFilter.value;

  const visibleRecipes = allRecipes.filter((recipe) =>
    matchesFilters(recipe, searchText, method)
  );

  resultCount.textContent = `Showing ${visibleRecipes.length} of ${allRecipes.length} recipes`;
  renderRecipes(visibleRecipes);
}

// "input" runs on every key press; "change" runs when a new method is chosen.
searchInput.addEventListener("input", applyFilters);
methodFilter.addEventListener("change", applyFilters);

// TODO 3: favorites
//   - Store favorite recipe ids in localStorage as JSON:
//       localStorage.setItem("howtocoffee-favorites", JSON.stringify(ids))
//   - Toggle a class on the favorite button with classList.
//   - Use #favorites-only to show only favorites.

loadRecipes();
