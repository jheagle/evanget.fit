# evanget.fit

The source of [evanget.fit](https://evanget.fit): Joshua Evan Heagle's fitness journey, training and tools.

A static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). It ships plain HTML
and CSS; the only JavaScript in the browser is [GoatCounter](https://www.goatcounter.com)'s visit counter, which counts
on the live site only, and the topic filter on `/books/`.

```sh
npm ci
npm run dev      # local server with live reload
npm run check    # type check
npm test         # tests (Node's own runner)
npm run build    # writes dist/
```

- `src/pages/` has the pages; the homepage's words are in `src/pages/index.astro`.
- `src/content/posts/` has the posts, one Markdown file each; the file name is the address.
- `src/content/books.json` is the reading list on `/books/`. It comes from a spreadsheet: export it as CSV, then
  `npm run books:import -- path/to/books.csv` (`scripts/import-books.ts` says which columns, covers and fixes).
- `src/images/` has photos that the build resizes; `public/` is copied as is.
- Check every photo and video for location data before committing it: this repo is public.
- Merging to `main` publishes the site (`.github/workflows/deploy.yml`).
