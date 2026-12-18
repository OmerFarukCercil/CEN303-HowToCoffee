// =========================================================
// recipes.js - recipes page
// Boilerplate: loading the JSON with loading/error states.
// YOUR PART: rendering cards, search/filter, favorites (see TODOs below).
// =========================================================

const RECIPES_URL = "data/recipes.json";

const statusMessage = document.getElementById("status");
const recipeGrid = document.getElementById("recipe-grid");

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
    const recipes = await fetchJson(RECIPES_URL); // defined in main.js
    hideStatus();
    renderRecipes(recipes);
  } catch (error) {
    console.error(error);
    showStatus("Could not load the recipes. Please try again later.", "error");
  }
}

// =========================================================
// YOUR PART
// =========================================================

// TODO 1: renderRecipes(recipes)
//   - Clear the grid first: recipeGrid.replaceChildren();
//   - For each recipe, build a card with document.createElement:
//       <article class="card"> with an <img> (src + alt), <h3> name,
//       method, ratio, time, and a favorite button.
//   - Put text in with .textContent (never innerHTML).
//   - Add the card with recipeGrid.append(card).
//   - If the list is empty, show a "No recipes found" message.
function renderRecipes(recipes) {
  // write your code here
}

// TODO 2: search and filter
//   - Keep the full list in a variable (e.g. allRecipes) after loading.
//   - Listen to "input" on #search-input and "change" on #method-filter.
//   - Filter with allRecipes.filter(...) and call renderRecipes(filtered).
//   - Tip: compare in lowercase: name.toLowerCase().includes(query.toLowerCase())

// TODO 3: favorites
//   - Store favorite recipe ids in localStorage as JSON:
//       localStorage.setItem("howtocoffee-favorites", JSON.stringify(ids))
//   - Toggle a class on the favorite button with classList.
//   - Use #favorites-only to show only favorites.

loadRecipes();
