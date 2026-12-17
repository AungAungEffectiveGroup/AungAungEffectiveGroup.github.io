# FoldableToc usage guide

`Books.tsx` contains a reusable `FoldableToc` component for long book tables of contents.

## Why use it

`FoldableToc` keeps book pages compact on both desktop and mobile by placing the TOC inside a collapsed native `<details>` disclosure. Readers can open only the book contents they want to inspect, which prevents long mobile pages while preserving the full chapter list.

## Add a future book

1. Add the book metadata and `chapters` array to `client/src/data/content.ts`.
2. Add the book section and stable anchor in `client/src/pages/Books.tsx` using the existing book layout.
3. Render the TOC with the shared component rather than copying a new `<details>` block:

```tsx
<FoldableToc
  label="TABLE OF CONTENTS"
  heading="Inside the guide"
  chapters={futureBook.chapters}
  panelClassName="paid-book-panel"
  numbered
/>
```

Use `panelClassName="ebook-detail-panel"` for the two-column free-book detail panels. Omit `heading` when the panel does not need a secondary heading. Set `numbered` only when the book design calls for generated two-digit numbers; chapter strings that already contain their own numbering should normally use the default `false`.

## Behavior and styling

The component renders:

- `.book-toc-desktop`: a collapsed `<details class="book-toc-foldable">` panel for desktop.
- `.book-toc-mobile`: the same collapsed disclosure pattern for mobile, using the same chapter data.

The shared styles live in `client/src/index.css`. Keep the existing `--copper`, `--line`, `--text`, and panel variables so the component works in both dark and light themes. Long chapter names should be allowed to wrap naturally.

## Verify changes

From `source/` run:

```bash
pnpm check
pnpm build:static
git diff --check
```

Then confirm `dist/public/books/index.html` contains the new book anchor and matching desktop/mobile TOC markup. Do not commit generated `dist` output unless the repository explicitly tracks it.
