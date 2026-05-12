# Chartmetric — Frontend Take-Home Challenge

Welcome! This is a small take-home challenge for the Chartmetric Frontend Engineering Internship. We're excited to see how you think about UI, state, and code structure.

---

## The Challenge: Top Tracks Table

At Chartmetric we help artists, labels, and managers make sense of streaming and social data. Tables of tracks — sortable, searchable, and easy to scan — are one of the most-used surfaces in the product.

Your job: **build a small "Top Tracks" component** that displays the list of tracks provided in `src/data/tracks.json` and lets the user sort and search them.

You don't need to integrate with a real API. You don't need to make it pixel-perfect. You don't need to write a backend. We want to see you write clean, idiomatic React + TypeScript.

---

## Must-Haves

These are the core requirements. Please complete all of them.

1. **Render the tracks as a table** with these columns, in this order:
   - Track name
   - Artist
   - ISRC
   - Spotify streams
   - Release date

2. **Sortable columns.** At least these three columns must be sortable by clicking the header:
   - Track name (alphabetical)
   - Spotify streams (numerical)
   - Release date (chronological)

   Clicking a header should sort by that column. Clicking the same header again should toggle the sort direction (ascending ↔ descending). Only one column is sorted at a time.

3. **Visible sort indicator.** It must be obvious to the user which column is currently sorted and in which direction (e.g. an arrow icon next to the header).

4. **Search input.** Add a text input above the table that filters rows in real time by **track name or artist name** (case-insensitive, partial match).

5. **Empty state.** When the search yields no results, show a helpful empty-state message instead of an empty table.

6. **Number formatting.** Render Spotify streams in a compact, human-readable way (e.g. `2.51B`, `985M`, `720M`) — not as raw `2510000000`.

7. **Date formatting.** Render release dates in a readable format (e.g. `Jan 13, 2023` or `13 Jan 2023`) — not as raw `2023-01-13`.

---

## Stretch Goals

If you finish the must-haves and want to go further, pick any of these. **Do as many or as few as you like** — we'd rather see one done well than three half-finished.

- **Pagination** — show 10 rows per page with previous/next controls.
- **Sticky header** — the table header stays visible when you scroll long lists.
- **CSV export** — a button that downloads the currently visible (filtered + sorted) rows as a `.csv` file.
- **Genre filter** — a dropdown that lets the user filter by genre, combined with the search.
- **Loading skeleton** — a fake loading state on first mount (e.g. `setTimeout` for 800ms) showing skeleton rows.
- **Responsive layout** — the table behaves nicely on mobile (cards, horizontal scroll, or collapsing columns — your call).
- **Unit tests** — Vitest tests for your sort/filter logic. (You'd need to add `vitest` as a dev dep.)
- **Dark mode toggle** — a button in the header that toggles between light and dark themes.

You do **not** need to use any UI library (no Material UI, no shadcn, no Ant Design). Plain React + CSS (or CSS modules) is preferred. You're welcome to add libraries for icons (`lucide-react`) or date formatting (`date-fns`) if you want — install them yourself.

---

## What We Evaluate

Roughly in order of importance:

1. **It works.** All must-haves function correctly, including edge cases (empty search, ties in sort, etc.).
2. **Code quality.** Clear naming, sensible component boundaries, no dead code, no copy-pasted blocks that could be a function.
3. **TypeScript usage.** Proper types on props, state, and helpers. No `any`. Use the `Track` type already defined in `src/types.ts`.
4. **Component design.** Separation between data, presentation, and logic. Reusable formatters/helpers in their own module.
5. **UX polish.** Clear sort indicators, hover states, focus states, readable empty/loading states.
6. **README.** Update this README's "Notes" section (bottom) with a brief writeup: what you built, what tradeoffs you made, what you'd do next with more time.

We don't care about:
- Pixel-perfect design (we don't have mockups).
- Test coverage percentage.
- Using any specific styling approach (vanilla CSS, CSS modules, inline styles — all fine).
- Brand colors. Use whatever palette feels right.

---

## Time Expectation

We estimate this takes **2–4 hours**. Please don't spend more than 4 hours. If you run out of time, ship what you have and explain what's missing in the "Notes" section below. We'd much rather see an honest, partial submission than something stretched over a weekend.

---

## Getting Started

Requirements: Node.js 18+ and npm (or yarn/pnpm).

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

The mock data is in `src/data/tracks.json` and is already typed as `Track[]` in `src/App.tsx` via `src/types.ts`. Start your work in `src/App.tsx`.

### Available scripts

- `npm run dev` — start the dev server
- `npm run build` — typecheck and build for production
- `npm run lint` — run ESLint
- `npm run format` — run Prettier on `src/`

---

## How to Submit

1. Fork or copy this folder to your own GitHub.
2. Open a pull request against your own copy (or send us the repo URL).
3. Make sure `npm install && npm run dev` works on a fresh clone.
4. Fill out the "Notes" section below.

---

## Notes (please fill in)

**What I built:**

_e.g. "Implemented the must-haves plus pagination and CSV export. Used CSS modules for styles. Extracted formatters into `src/utils/format.ts`."_

**Tradeoffs / decisions:**

_e.g. "I chose to keep the table state in a single `useReducer` instead of multiple `useState` calls because sort, search, and pagination interact."_

**What I'd do with more time:**

_e.g. "Add Vitest tests for the sort comparator, virtualize the table for large datasets, and add keyboard navigation for accessibility."_

**Approximate time spent:** _e.g. 3 hours_
