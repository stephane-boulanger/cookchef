# Cookchef

[![CI](https://github.com/stephane-boulanger/cookchef/actions/workflows/ci.yml/badge.svg)](https://github.com/stephane-boulanger/cookchef/actions/workflows/ci.yml)

A small recipe gallery built with React: a responsive grid of recipe cards that can be searched by title and
saved as favorites.
Learning project started in October 2022 while training as a web developer, kept here as it was and brought
up to date in December 2026.

**Live demo: https://stephane-boulanger.github.io/cookchef/**

![Cookchef home page](docs/screenshot.png)

## Quick start

Requires Node.js 22.x (22.12.0 or later), 24.x, or 26.0.0 and above.

```bash
npm install && npm start
```

The site opens on http://localhost:3000. `npm run build` produces the static site in `dist/`.

`npm test` runs the unit tests (Vitest, 12 tests on the search and favorites logic in `src/recipes.js`).
GitHub Actions runs the tests and the build on every pull request and on `main`, and publishes `main` to
GitHub Pages.

## How it works

- `src/App.jsx` assembles three components: `Header`, `Content`, `Footer`.
- `src/components/Content.jsx` renders one `Recipe` card per entry of `src/components/data/recipe.js`
  (13 recipes, static data, photos hot-linked from Unsplash), filtered by the search field.
- `src/components/Recipe.jsx` shows a card and its heart button; favorites are held in `Content` and saved in
  the browser's `localStorage` (key `cookchef:favorites`), so they survive a reload.
- `src/recipes.js` holds the search and favorites logic as plain functions, separate from the components.
- Styling uses SCSS modules per component and a small hand-written utility layer in `src/assets/styles/`
  (flex helpers, spacing, theme variables for the light and dark modes).

## Accessibility

- Every control is reachable with the keyboard: Tab goes to the search field, then to each heart button, which
  Enter or Space toggles. The focused control shows a visible outline.
- Photos and the logo have alternative text; the heart icon is hidden from screen readers and its button is
  labelled ("Add ... to favorites") with its pressed state.
- One `header`, `main` and `footer` landmark; headings go from `h1` to `h2`.
- Lighthouse 13.8.0 on the production build (Chrome with mobile emulation, local preview, 14 December 2026): accessibility 100,
  best practices 100. Full report: [docs/lighthouse-report.html](docs/lighthouse-report.html).

## Design

A visual pass on 14 December 2026: one set of theme variables, a dark mode that follows the system setting,
cards with a border and a hover lift, an outlined heart that fills when the recipe is a favorite, a search field
with an icon. Animations are disabled when the system asks for reduced motion.

| | Before | After |
|---|---|---|
| 1440 px | ![Before, 1440 px](docs/screenshots/before-1440.jpg) | ![After, 1440 px](docs/screenshots/after-1440.jpg) |
| 375 px | ![Before, 375 px](docs/screenshots/before-375.jpg) | ![After, 375 px](docs/screenshots/after-375.jpg) |

Dark mode:

![Dark mode, 1440 px](docs/screenshots/after-dark-1440.jpg)

## Limits

- Static data: no backend, no routing.
- Favorites stay in one browser: no account, no sync.
- Search matches the title only, ignoring case.
- Tests cover the search and favorites logic, not the rendered components.

## Changes since 2022

The original history is untouched. The December 2026 maintenance commit replaces Create React App
(no longer maintained) with Vite, moves to React 19, bundles Font Awesome locally instead of a hosted kit,
and adds this README. `npm audit` reports 0 vulnerabilities at that date.

The grid was then made fluid (it was a fixed three-column, 1130 px wide layout): one column at 375 px,
two at 768 px, three at 1440 px, with no horizontal scrolling. Captures:
[375 px](docs/screenshots/layout-375.jpg), [768 px](docs/screenshots/layout-768.jpg),
[1440 px](docs/screenshots/layout-1440.jpg).

Search by title and persistent favorites were added next. The placeholder menu, cart and sign-in buttons, which
did nothing, were removed. The interface is now in English, and the recipe titles, most of which were the same
placeholder, were rewritten to describe the photos.

Unit tests and a GitHub Actions workflow (tests, then build) came with the following change.
The site is then published on GitHub Pages by a second workflow on every push to `main`.
An accessibility pass followed: landmarks, heading order, visible keyboard focus.
A design pass closed the series: see the Design section above.
