# Website Maker

A single-site WYSIWYG website builder. Compose pages from drag-and-drop
blocks, edit text and layout directly on the page, and publish a static
HTML/CSS site you can host anywhere.

## Features

- **Drag-and-drop blocks** — Hero, Heading, Text, Image, Button, Columns
  (2/3-col layout), Spacer, Divider. Drag from the palette onto the page,
  reorder blocks, or drop them into a column.
- **Inline WYSIWYG editing** — click text on the canvas to edit it in place;
  rich text blocks get a floating Bold/Italic/List/Link toolbar (TipTap).
- **Property inspector** — per-block settings (image URLs, links, alignment,
  column count, spacer height, etc.) in the right-hand panel.
- **Multi-page sites** — add, rename, reorder, and delete pages from the
  left panel.
- **Undo/redo**, autosave to `localStorage`, and JSON export/import for
  backup or transfer.
- **Publish** — exports the whole site as a downloadable `.zip` of static
  `.html` pages plus a shared `styles.css`, ready to host anywhere
  (Netlify, GitHub Pages, S3, etc.) — no server or database required.

## Stack

Vite + React + TypeScript, [dnd-kit](https://dndkit.com/) for drag-and-drop,
[TipTap](https://tiptap.dev/) for rich text, [zustand](https://github.com/pmndrs/zustand)
for state (persisted to `localStorage`), `jszip`/`file-saver` for the
publish export.

## Getting started

```sh
npm install
npm run dev
```

Open the printed local URL. Drag blocks from the left palette onto the
page, click into text to edit it, and use **Publish** in the top bar to
download a static export of the site.

## Project structure

```
src/
  types/          Site/Page/Block data model
  store/           zustand store: pages, blocks, drag/move, undo/redo, persistence
  blocks/          Block definitions (registry.ts) + per-type view components
  components/      Shared editing primitives (EditableText, RichText)
  editor/          Editor chrome: TopBar, PagesPanel, BlockPalette, Canvas,
                   Inspector, drag-and-drop wiring (EditorLayout.tsx)
  exporter/        Static HTML rendering + zip/JSON export
  styles/          editor.css (editor chrome) and published.css (shared with
                   the exported static site)
```

## Notes / next steps

This is a single-user, single-site MVP — there's no backend, accounts, or
multi-site management. Natural extensions: image upload (vs. pasting a
URL), more block types (gallery, embed/HTML, forms), drag-to-reorder pages,
and a hosted backend if multi-site/multi-user support is ever needed.
