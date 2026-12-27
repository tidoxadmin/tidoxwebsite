# tidox.online

Source and published pages of https://tidox.online.

The `gh-pages` branch only receives deploys. Do not edit it directly: the next deploy stops until the change is imported.

- `src/`, `theme/`: Astro source of the home page and `/apps/`.
- Folders with an `index.html`: product and legal pages, edited directly.
- `docs/frozen-paths.md`: URLs that must keep working, because shipped apps open them.
- `npm ci && npm run dev` starts a local copy.
