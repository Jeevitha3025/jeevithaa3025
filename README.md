# The Story of Jeevitha

An interactive storybook portfolio built with React, Vite, Tailwind CSS and GSAP.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`.

## Deploy on Render (Static Site)

- Build command: `npm install && npm run build`
- Publish directory: `dist`

## Editing

All words and links are in `src/data/content.js`.

## Adding photographs

Put the image in `public/photos/`, then set its path in the `photos` list at the top of `src/data/content.js`.

| Key | Where it appears | Best shape |
| --- | --- | --- |
| `profile` | Chapter 1 portrait (already set) | portrait |
| `campus` | Chapter 1, education page | landscape |
| `moxo` | Chapter 3 | wide strip |
| `victory` | Chapter 4 | wide strip |
| `ncc` | Chapter 5 | landscape |
| `stage` | Chapter 5 | landscape |
| `maahyu`, `smartRcm`, `documinc`, `prabha`, `krishiverse`, `rag` | each project's insert | screenshot |
