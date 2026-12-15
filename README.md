# Daniele Zanfardino

Personal site for Daniele Zanfardino, Engineering Team Lead at Facile.it.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS.

## Develop

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm start
```

## Blog posts

Add Markdown files in `content/blog/`:

```md
---
title: "Your title"
date: "2026-12-15"
summary: "One-line summary."
draft: false
---

Post body in Markdown.
```

- Published posts appear on `/blog` and `/blog/<slug>`
- Set `draft: true` (or name the file with a `_` prefix) to keep a post unpublished
- Homepage “Writing” section lists the latest published posts
