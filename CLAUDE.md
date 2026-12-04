# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Small Vite + React 19 + TypeScript 7 (strict) demo of client-side pagination. No router, state library, or backend. Tests use Vitest and Testing Library (smoke test in `src/App.test.tsx`).

## Commands

- `npm start` / `npm run dev` — Vite dev server at http://localhost:3000
- `npm run build` — `tsc -b` then production build to `dist/`
- `npm test` — Vitest watch mode; `npx vitest run` for a single run, `npx vitest run src/App.test.tsx` for one file
- `npm run typecheck` — `tsc -b` (strict; `tsconfig.app.json` for `src`, `tsconfig.node.json` for `vite.config.ts`)
- `npm run lint` — Oxlint, type-aware via oxlint-tsgolint (config in `.oxlintrc.json`; typescript-eslint does not support TS 7)

## Architecture

All state lives in `src/App.tsx`. It fetches all 100 posts once from `https://jsonplaceholder.typicode.com/posts` with axios, then paginates on the client:

- `App` holds `posts`, `loading`, `currentPage`, and a fixed `postsPerPage` (10). It slices `posts` into `currentPosts` for the current page.
- `components/Posts.tsx` is presentational. It renders a "Loading..." heading or the list of titles.
- `components/Pagination.tsx` is presentational. It receives `totalPages` and `currentPage` from `App` and calls the `paginate(number)` prop on click (`App` clamps the page and scrolls the title into view).

Styling uses the "Vice City" theme on top of Bootstrap 5.3.9 (CSS only, loaded from a jsDelivr CDN `<link>` with SRI in `index.html`, not from npm). Load order matters: Bootstrap CDN link, then `src/styles/gta-vi-theme.css` (imported in `main.tsx`, a portable copy of the skill's theme, don't edit it), then `src/App.css` (app-specific `.posts-*`, `.post-*` and `.vc-pagination` rules). `<body>` needs the `app-body` class, and the Bebas Neue and Poppins fonts come from a Google Fonts link in `index.html`. Pagination is one row on every screen size: `components/Pagination.tsx` picks a window size with `hooks/useMediaQuery.ts` (all pages from 768px, current ±1 below that, current only under 400px) and `utils/pagination.ts` builds the page list with ellipses. jsdom has no `matchMedia`, so the hook falls back to the desktop layout in tests. Pills are fixed-size circles (44px, 40px under 400px); the hover and focus styles are limited to `@media (hover: hover)` and `:focus-visible`, so taps leave no stuck ring. The active page is marked with `aria-current="page"` and `.page-item.active`; the smoke test asserts on it. Use `--deep-violet` text on yellow, never white.

## Known quirks

- The fetch in `App` has no error handling.
