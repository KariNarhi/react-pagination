# React Pagination

Simple pagination app made with React. It fetches 100 posts from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API and paginates them on the client.

## Features

- Fetches all posts once on load and shows a "Loading..." heading until they arrive
- Shows 10 posts per page with Previous/Next buttons and the current page highlighted
- Responsive: on screens of 768px and wider every page number is shown; on phones the pagination stays on one row and shows a window around the current page (`‹ 1 … 4 5 6 … 10 ›`, or `‹ 1 … 5 … 10 ›` under 400px), and the list scrolls back to the top on a page change
- Switching pages happens on the client, with no extra requests and no URL change
- Limitations: the page size is fixed, the current page is not remembered across reloads, and a failed fetch is not handled (no error message)

## Tech stack

- [React](https://react.dev/) 19 with [TypeScript](https://www.typescriptlang.org/) 7 (strict mode)
- [axios](https://axios-http.com/) 1.22 for the HTTP request
- [Vite](https://vite.dev/) 8 for the dev server and production build
- [Vitest](https://vitest.dev/) 5, [Testing Library](https://testing-library.com/) and [jsdom](https://github.com/jsdom/jsdom) for tests
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) 1.96 with type-aware rules through oxlint-tsgolint
- [Bootstrap](https://getbootstrap.com/) 5.3.9 (CSS only), loaded from the jsDelivr CDN with SRI in `index.html`, not installed from npm
- A GTA VI-inspired "Vice City" theme (violet-to-coral gradient, glass cards) in `src/styles/gta-vi-theme.css` and `src/App.css`, with [Bebas Neue and Poppins](https://fonts.google.com/) loaded from Google Fonts

## Getting started

Requires Node.js 24.15 or newer.

```bash
npm install
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Scripts

| Script              | Command                | Description                                      |
| ------------------- | ---------------------- | ------------------------------------------------ |
| `npm start`         | `vite`                 | Starts the dev server on port 3000               |
| `npm run dev`       | `vite`                 | Same as `npm start`                              |
| `npm run build`     | `tsc -b && vite build` | Type-checks, then builds the bundle to `dist/`   |
| `npm run typecheck` | `tsc -b`               | Type-checks the app and the Vite config          |
| `npm run preview`   | `vite preview`         | Serves the production build locally              |
| `npm test`          | `vitest`               | Runs the tests in watch mode                     |
| `npm run lint`      | `oxlint --type-aware`  | Lints with type-aware rules (`.oxlintrc.json`)   |

## Project structure

```
index.html                     Vite entry HTML (Bootstrap CDN link, Google Fonts)
src/
  main.tsx                     React entry point (StrictMode)
  App.tsx                      Fetches posts and holds the pagination state
  App.css                      Page, post list and pagination styles
  styles/gta-vi-theme.css      Vice City theme variables and base styles
  App.test.tsx                 Smoke test with axios mocked
  setupTests.ts                Loads the jest-dom matchers
  types.ts                     Shared Post type
  utils/pagination.ts          Builds the windowed page list (with unit tests)
  hooks/useMediaQuery.ts       Media query hook used to pick the page window size
  components/
    Posts.tsx                  Renders the post titles or "Loading..."
    Pagination.tsx             Renders one link per page
vite.config.ts                 Vite and Vitest config
.oxlintrc.json                 Oxlint config
tsconfig*.json                 TypeScript config (app and Node/config files)
```

`App` owns all state and slices the post list for the current page. `Posts` and `Pagination` only render the props they receive.

## Testing

```bash
npm test                          # watch mode
npx vitest run                    # single run
npx vitest run src/App.test.tsx   # one file
```

The suite has 2 test files with 8 tests (jsdom environment, axios mocked with 25 posts). It covers:

- the loading state and the first page of posts
- one page link per 10 posts
- clicking page 2 shows post 11, hides post 1 and marks page 2 as current
- Previous and Next buttons move between pages and are disabled at the ends
- the windowed page list (`src/utils/pagination.test.ts`): start, middle, end, no single-page ellipsis, and edge cases

## License

[MIT](LICENSE)
