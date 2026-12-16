# React frontend

A React 19 app built with [Vite](https://vite.dev) and tested with [Vitest](https://vitest.dev). It moved off Create React App, which is no longer maintained. Node 22.12 or newer is required.

## Scripts

- `npm start` (or `npm run dev`): runs the dev server on http://localhost:3000.
- `npm test`: runs the tests once. `npm run test:watch` keeps them running.
- `npm run build`: builds the app into `build/`, which the GitLab pipeline publishes to Pages.
- `npm run preview`: serves the built app locally.
- `npm run lint`: checks `src/` with ESLint.
