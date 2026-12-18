# HowToCoffee

**Live site:** https://omerfarukcercil.github.io/CEN303-HowToCoffee/
**GitHub repository:** https://github.com/OmerFarukCercil/CEN303-HowToCoffee

## Purpose

HowToCoffee is a beginner-friendly guide to brewing specialty coffee at home. It explains the four
basics of brewing, calculates how much water to use, and collects well-known recipes for popular
brewers that visitors can search, filter and save as favorites.

The site uses only HTML, CSS and JavaScript, with no frameworks or libraries.

## Pages

| Page | Description |
|---|---|
| `index.html` | Home page: introduction, the four brewing basics (ratio, grind, temperature, fresh beans) and a ratio calculator that updates as you type. |
| `recipes.html` | Recipe list loaded from `data/recipes.json`. Search by text, filter by brewing method, save favorites and show only favorites. Each card can show its step-by-step instructions. |
| `submit.html` | "Share a Recipe" form with JavaScript validation, error messages beside each field and a success message. There is no server, so the recipe is not stored. |

## Where each requirement is met

### HTML

| Requirement | File and line |
|---|---|
| 3+ pages with shared navigation | `index.html` line 25, `recipes.html` line 25, `submit.html` line 25 |
| Semantic tags | `index.html`: `header` line 18, `nav` line 25, `main` line 36, `section` line 45, `article` line 50, `footer` line 92. Recipe cards are `article` elements: `js/recipes.js` line 190 |
| Meta viewport | Line 5 of every HTML page |
| Form with validation attributes | `submit.html` line 47 (`required`, `minlength` line 50, `type="email"` line 57) |
| Meaningful alt text | Every recipe has an `alt` in `data/recipes.json` (first at line 16), applied in `js/recipes.js` line 128 |

### CSS (`css/style.css`)

| Requirement | Line |
|---|---|
| Single external stylesheet | Linked on line 11 of every HTML page |
| CSS variables (`:root`) | Line 8 (dark theme values: line 32) |
| Flexbox | Header line 168, also cards, forms and footer |
| CSS Grid | Recipe grid line 355, basics grid line 301, card facts line 422 |
| Media queries (two breakpoints) | Tablet (600px) line 618, desktop (900px) line 645 |
| Mobile menu that opens/closes | Lines 231-250 (with `js/main.js` line 16) |
| Transition / animation | Menu transition line 243, card hover line 374, loading spinner `@keyframes` line 519 |
| `:hover` and `:focus` states | `:focus-visible` line 87, button `:hover`/`:focus-visible` line 140 |

### JavaScript

| Requirement | File and line |
|---|---|
| External JS, no inline events | `js/main.js`, `js/recipes.js`, `js/form.js`, `js/home.js`; no `onclick` in any HTML file |
| 3+ event types with `addEventListener` | `click` (`js/main.js` line 16), `keydown` (`js/main.js` line 23), `input` (`js/recipes.js` line 268), `change` (`js/recipes.js` line 269), `submit` (`js/form.js` line 43), `error` (`js/recipes.js` line 134) |
| Elements created with `createElement` from JSON | `js/recipes.js` line 189 (`createRecipeCard`) and line 212 (`renderRecipes`) |
| Search / filter | `js/recipes.js` line 249 (`applyFilters`) |
| `classList` changes | Menu `js/main.js` line 17, dark mode `js/main.js` line 53, favorites `js/recipes.js` line 73 |
| `fetch` + `async/await` | `js/main.js` line 82 (`fetchJson`), used in `js/recipes.js` line 62 |
| Loading and error states | `js/recipes.js` line 60 (loading) and line 67 (error) |
| `localStorage` | Theme: `js/main.js` line 45. Favorites: `js/recipes.js` lines 25 and 38 |
| Form validation with `preventDefault` | `js/form.js` line 44 |
| Error messages next to fields | `js/form.js` line 28 (`showFieldError`) |
| Success feedback | `js/form.js` line 62 |
| User input written with `textContent` | `js/form.js` line 62. All card text uses `textContent`: `js/recipes.js` line 109 |
| No API key | The data is a local JSON file |

## Data source

Recipes are loaded from the local file `data/recipes.json` with `fetch`. No external API and no
API key are used.

Recipe sources: Tetsu Kasuya's 4:6 method, and James Hoffmann's V60, AeroPress and French Press
techniques from his YouTube videos. The other recipes are common versions of classic methods.

Photos from [Pexels](https://www.pexels.com), free to use under the
[Pexels license](https://www.pexels.com/license/). I resized and cropped them for the site.

| Photo | Photographer |
|---|---|
| `img/photos/v60.jpg` | [userpascal](https://www.pexels.com/photo/32391648/) |
| `img/photos/aeropress.jpg` | [Marta Dzedyshko](https://www.pexels.com/photo/7451858/) |
| `img/photos/chemex.jpg` | [Khadijah Karaca](https://www.pexels.com/photo/17470883/) |
| `img/photos/kalita.jpg` | [Diana Reyes](https://www.pexels.com/photo/34508594/) |
| `img/photos/french-press.jpg` | [Rodrigo Pereira](https://www.pexels.com/photo/12247242/) |
| `img/photos/moka-pot.jpg` | [Jonathan Borba](https://www.pexels.com/photo/28613082/) |
| `img/photos/iced-coffee.jpg` | [Esra Nur Kalay](https://www.pexels.com/photo/13302014/) |

If a photo cannot load, the card shows `img/placeholder.svg`.

## Screenshots

Desktop screenshots use the light theme. Phone screenshots use the dark theme, and the phone
form shows the validation errors after pressing "Send recipe" with empty fields.

### Home

| Desktop | Phone |
|---|---|
| ![Home page on desktop](screenshots/home-desktop.jpg) | ![Home page on a phone](screenshots/home-phone.jpg) |

### Recipes

| Desktop | Phone |
|---|---|
| ![Recipes page on desktop](screenshots/recipes-desktop.jpg) | ![Recipes page on a phone](screenshots/recipes-phone.jpg) |

### Share a Recipe

| Desktop | Phone |
|---|---|
| ![Share a Recipe form on desktop](screenshots/submit-desktop.jpg) | ![Share a Recipe form on a phone, showing errors](screenshots/submit-phone.jpg) |

## Use of AI tools

TODO: check every sentence below and change anything that is not accurate.

I used Claude (Anthropic), an AI assistant, in Claude Code:

- **Code:** Claude wrote the HTML pages, the stylesheet and all JavaScript files, including the
  recipe cards, search and filter, favorites, ratio calculator and form validation.
- **Content:** Claude drafted the home page text and the recipe data, based on well-known recipes.
- **Images:** Claude resized and cropped the photos I chose from Pexels.
- **Testing:** Claude tested the pages in an automated browser while writing them, and took the
  screenshots.
- **Guides:** Claude wrote study guides explaining each file, which I used to learn the code.

My part: TODO: describe honestly what you did, for example choosing the topic, reviewing and
testing every page on your own phone and computer, adding photos, editing the recipes and text,
committing and publishing the site.

## Running locally

`fetch` does not work when opening `index.html` directly from disk. Use VS Code Live Server or:

```bash
python3 -m http.server
```

Then open http://localhost:8000.
