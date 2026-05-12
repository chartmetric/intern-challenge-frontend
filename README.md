# Chartmetric — Frontend Take-Home Challenge

Welcome! This is a small take-home for the Chartmetric Frontend Engineering Internship. We're excited to see how you think about UI, state, and code structure.

---

## The Challenge: Top Tracks Table

At Chartmetric we help artists, labels, and managers make sense of streaming and social data. Tables of tracks — sortable, searchable, easy to scan — are one of the most-used surfaces in the product.

Your job: **finish a "Top Tracks" feature**. We've scaffolded the project for you with the same patterns you'd see in our real codebase: a generic `CMTable` component from our design system and a feature folder (`TracksTable`) that consumes it. The scaffold builds and runs as-is, but the table is mostly empty. Your job is to fill it in.

You don't need to integrate with a real API. You don't need pixel-perfect design. You don't need a backend. We want to see you write clean, idiomatic React + TypeScript.

---

## Project Layout

```
src/
├── App.tsx                              ← already renders <TracksTable />
├── types.ts                             ← `Track` type (don't modify)
├── data/
│   └── tracks.json                      ← 25 mock tracks (don't modify)
└── components/
    ├── shared/
    │   └── CMTable/                     ← our internal table component
    │       ├── CMTable.tsx              ← treat this like a library — use it, don't change it
    │       ├── CMTableSearchBar.tsx
    │       ├── useCMTableSearch.ts
    │       ├── types.ts                 ← CMColumn, CMTableSortDirection, etc.
    │       └── index.ts
    └── TracksTable/                     ← **THIS IS WHERE YOU WORK**
        ├── TracksTable.tsx              ← skeleton with TODOs
        ├── utils.ts                     ← formatter skeletons
        └── TracksTable.module.css
```

**You should mostly only edit files inside `src/components/TracksTable/`.** Treat `src/components/shared/CMTable/` as an external library — read its types and use it, but don't modify it. This mirrors how you'd consume our design system at Chartmetric.

---

## Must-Haves

These are the core requirements. The TODO comments in `TracksTable.tsx` and `utils.ts` walk you through them.

1. **Render 5 columns**, in this order:
   - Track name (sortable)
   - Artist (sortable optional)
   - ISRC
   - Spotify streams (sortable)
   - Release date (sortable)

2. **At least 3 sortable columns.** Clicking a header toggles asc/desc. Only one column is sorted at a time. `CMTable` handles the sort UI and logic for you — you just need to set `isSortable: true` and the correct `type` on each column.

3. **Search input.** Use `useCMTableSearch` + `<CMTableSearchBar />` to filter rows in real time by **track name or artist name** (case-insensitive, partial match).

4. **Empty state.** When the search yields no results, `CMTable` shows the `emptyStateText` prop. Make sure the message is helpful.

5. **Number formatting.** Implement `formatStreams` in `utils.ts` so streams render as `2.51B`, `985M`, etc. — not `2510000000`. Wire it up via the column's `valueFormatter`.

6. **Date formatting.** Implement `formatReleaseDate` in `utils.ts` so dates render as `Jan 13, 2023` (or similar) — not `2023-01-13`. Wire it up via the column's `valueFormatter`.

---

## How `CMTable` Works (Quick Reference)

You consume `CMTable` like this:

```tsx
import { CMTable, useCMTableSearch, CMTableSearchBar } from '../shared/CMTable';
import type { CMColumn } from '../shared/CMTable';

const columns: CMColumn<Track>[] = [
  {
    accessor: 'trackName',       // property on the row object
    label: 'Track',              // header text
    type: 'string',              // 'string' | 'number' | 'date' — drives alignment + sort comparator
    isSortable: true,            // optional, defaults to false
  },
  {
    accessor: 'spotifyStreams',
    label: 'Spotify Streams',
    type: 'number',
    isSortable: true,
    valueFormatter: ({ value }) => formatStreams(value as number),
  },
  // ...
];

const { filteredData, searchCriteria, handleSearchCriteria } = useCMTableSearch<Track>({
  data: tracks,
  searchableColumns: ['trackName', 'artist'],
});

<CMTable<Track>
  id="tracks-table"
  columns={columns}
  data={filteredData}
  initialSortColumn="spotifyStreams"
  initialSortDirection="desc"
  emptyStateText="No tracks match your search."
/>
```

The full prop reference lives in `src/components/shared/CMTable/types.ts`.

---

## Stretch Goals

If you finish the must-haves and want to go further, pick any of these. **Do as many or as few as you like** — we'd rather see one done well than three half-finished.

- **Pagination** — show 10 rows per page with previous/next controls. (You'll either add this to `CMTable` itself or wrap the data slice in `TracksTable`. Your call.)
- **Sticky header** — the table header stays visible when you scroll long lists.
- **CSV export** — a button that downloads the currently visible (filtered + sorted) rows as a `.csv` file. Reuse your `valueFormatter` output.
- **Genre filter** — a dropdown that filters by genre, combined with the search.
- **Loading skeleton** — a fake loading state on first mount (e.g. `setTimeout` for 800ms) showing skeleton rows. `CMTable` already accepts an `isLoading` prop.
- **Responsive layout** — the table behaves nicely on mobile (cards, horizontal scroll, or collapsing columns — your call).
- **Unit tests** — Vitest tests for your formatters and any helpers. You'd need to add `vitest` as a dev dep.
- **Dark mode toggle** — a button that toggles between light and dark themes.

You do **not** need to add any UI library (no Material UI, no shadcn, no Ant Design). Plain React + CSS modules is preferred. You're welcome to add `lucide-react` for icons or `date-fns` for dates if you want.

---

## What We Evaluate

Roughly in order of importance:

1. **It works.** All must-haves function correctly, including edge cases (empty search, ties in sort, etc.).
2. **Code quality.** Clear naming, sensible component boundaries, no dead code, no copy-pasted blocks that could be a function.
3. **TypeScript usage.** Proper types on props, state, and helpers. No `any`. Use the `Track` type and the `CMColumn<T>` generic correctly.
4. **Component design.** Separation between data, presentation, and logic. Reusable formatters/helpers in `utils.ts`.
5. **UX polish.** Clear sort indicators (already in `CMTable`), readable empty states, sensible spacing, hover states.
6. **README notes.** Fill out the "Notes" section (bottom) with a brief writeup: what you built, tradeoffs, what's next.

We don't care about:
- Pixel-perfect design (we don't have mockups).
- Test coverage percentage.
- Using any specific styling approach (CSS modules, inline styles — all fine).
- Brand colors. Use whatever feels right.

---

## Time Expectation

We estimate **2–4 hours**. Please don't spend more than 4. If you run out of time, ship what you have and explain what's missing in the "Notes" section. We'd much rather see an honest, partial submission than something stretched over a weekend.

---

## Getting Started

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). You'll see a one-column table with all 25 tracks. That's the starting point — your TODOs are in `src/components/TracksTable/TracksTable.tsx` and `src/components/TracksTable/utils.ts`.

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

_e.g. "Implemented the must-haves plus pagination and CSV export. Extracted formatters into utils.ts and added a small `usePagination` hook."_

**Tradeoffs / decisions:**

_e.g. "I chose to keep all state in TracksTable instead of lifting it to App because nothing else needs it. I added an `Intl.NumberFormat` formatter instead of a manual one for better i18n behavior."_

**What I'd do with more time:**

_e.g. "Add Vitest tests for the formatters, virtualize the table for large datasets, and add keyboard navigation for accessibility."_

**Approximate time spent:** _e.g. 3 hours_
