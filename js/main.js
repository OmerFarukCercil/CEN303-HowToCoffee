// =========================================================
// main.js - shared code loaded on every page
// 1. Mobile menu (open/close with classList)
// 2. Dark mode (classList + saved in localStorage)
// 3. fetchJson helper (used by recipes.js)
// =========================================================

const THEME_STORAGE_KEY = "howtocoffee-theme";

// ---------- 1. Mobile menu ----------
function setupMobileMenu() {
  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!menuButton || !nav) return;

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the menu with the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
      menuButton.focus();
    }
  });
}

// ---------- 2. Dark mode ----------
// localStorage can throw in private windows, so every access is wrapped in try/catch.
function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Saving failed: the theme still works for this visit.
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);

  const themeButton = document.getElementById("theme-toggle");
  if (themeButton) {
    themeButton.textContent = isDark ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", String(isDark));
  }
}

function setupThemeToggle() {
  // Use the saved choice; otherwise follow the operating system setting.
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = getSavedTheme() || (prefersDark ? "dark" : "light");
  applyTheme(initialTheme);

  const themeButton = document.getElementById("theme-toggle");
  if (!themeButton) return;

  themeButton.addEventListener("click", () => {
    const isDarkNow = document.documentElement.classList.contains("dark");
    const newTheme = isDarkNow ? "light" : "dark";
    applyTheme(newTheme);
    saveTheme(newTheme);
  });
}

// ---------- 3. fetch helper ----------
// Fetches a JSON file and returns the parsed data.
// Throws an error if the request fails, so the caller can show an error message.
async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

setupMobileMenu();
setupThemeToggle();
