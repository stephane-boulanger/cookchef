# Cookchef

A small recipe gallery built with React: a responsive grid of recipe cards that can be liked with a click.
Learning project started in October 2022 while training as a web developer, kept here as it was and brought
up to date in December 2026.

![Cookchef home page](docs/screenshot.png)

## Quick start

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install && npm start
```

The site opens on http://localhost:3000. `npm run build` produces the static site in `dist/`.

## How it works

- `src/App.jsx` assembles three components: `Header`, `Content`, `Footer`.
- `src/components/Content.jsx` renders one `Recipe` card per entry of `src/components/data/recipe.js`
  (13 recipes, static data, photos hot-linked from Unsplash).
- `src/components/Recipe.jsx` keeps a local `liked` state (`useState`) toggled on click.
- Styling uses SCSS modules per component and a small hand-written utility layer in `src/assets/styles/`
  (flex helpers, spacing, theme variables).

## Limits

- Static data: no backend, no routing; the "panier" and "connexion" buttons are placeholders.
- The like state is not persisted.
- No automated tests.
- Interface text is in French.

## Changes since 2022

The original history is untouched. The December 2026 maintenance commit replaces Create React App
(no longer maintained) with Vite, moves to React 19, bundles Font Awesome locally instead of a hosted kit,
and adds this README. `npm audit` reports 0 vulnerabilities at that date.

The grid was then made fluid (it was a fixed three-column, 1130 px wide layout): one column at 375 px,
two at 768 px, three at 1440 px, with no horizontal scrolling. Captures:
[375 px](docs/screenshots/layout-375.jpg), [768 px](docs/screenshots/layout-768.jpg),
[1440 px](docs/screenshots/layout-1440.jpg).
