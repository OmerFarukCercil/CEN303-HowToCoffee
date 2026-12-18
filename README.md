# HowToCoffee

**Live site:** TODO (GitHub Pages link)
**GitHub repository:** TODO (repo link)

## Purpose

TODO: A beginner-friendly guide to brewing specialty coffee at home...

## Pages

| Page | Description |
|---|---|
| `index.html` | TODO |
| `recipes.html` | TODO |
| `submit.html` | TODO |

## Where each requirement is met

> Fill in the line numbers at the very end, when the code is final.

| Requirement | File and line |
|---|---|
| 3+ pages with shared navigation | `index.html`, `recipes.html`, `submit.html` |
| Semantic tags (header, nav, main, section, article, footer) | TODO |
| Meta viewport | TODO |
| Form with validation attributes | `submit.html`, line TODO |
| Meaningful alt text | TODO |
| Single external stylesheet | `css/style.css` |
| Flexbox | `css/style.css`, line TODO |
| CSS Grid | `css/style.css`, line TODO |
| Media queries (600px, 900px) | `css/style.css`, line TODO |
| Mobile menu that opens/closes | `css/style.css` line TODO, `js/main.js` line TODO |
| CSS variables (`:root`) | `css/style.css`, line TODO |
| Transition / animation | `css/style.css`, line TODO |
| `:hover` and `:focus` states | `css/style.css`, line TODO |
| External JS, no inline events | `js/` |
| 3+ event types with addEventListener | TODO |
| Elements created with createElement from JSON | `js/recipes.js`, line TODO |
| Search / filter | `js/recipes.js`, line TODO |
| classList (dark mode, menu) | `js/main.js`, line TODO |
| fetch + async/await | `js/main.js` line TODO, `js/recipes.js` line TODO |
| Loading and error states | `js/recipes.js`, line TODO |
| localStorage | `js/main.js` (theme), `js/recipes.js` (favorites) |
| Form validation with preventDefault | `js/form.js`, line TODO |
| Error messages next to fields | `js/form.js`, line TODO |
| Success feedback | `js/form.js`, line TODO |
| User input written with textContent | `js/form.js`, line TODO |

## Data source

Recipes are loaded from a local `data/recipes.json` file with `fetch`. No API key is used.

## Screenshots

TODO: phone and desktop screenshots of every page.

## Use of AI tools

AI (Claude) was used to generate the initial boilerplate: HTML page skeletons, the base stylesheet
(variables, reset, header/menu, media queries, form styles), the mobile menu and dark mode code,
the fetch helper with loading/error states, and the form validation script. I reviewed, adapted and
can explain this code. TODO: describe what you wrote yourself (recipe cards, search/filter,
favorites, ratio calculator, page content) and any other AI help you used.

## Running locally

`fetch` does not work when opening `index.html` directly from disk. Use VS Code Live Server or:

```bash
python3 -m http.server
```

Then open http://localhost:8000.
