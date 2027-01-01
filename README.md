# novicist.com

My personal site: writing, work history and a password-protected portfolio of case studies. Built with Next.js and Tailwind CSS, written in TypeScript.

Live at [www.novicist.com](https://www.novicist.com).

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 |
| Styling | Tailwind CSS 4 (CSS-first config, no `tailwind.config`) |
| Language | TypeScript 7 |
| Content | MDX via `@next/mdx`, frontmatter through `remark-frontmatter` |
| Auth | NextAuth 4 (credentials, JWT session) |
| Syntax highlighting | sugar-high, with the Maple theme in light and dark |
| Images | `next/image` with `sharp`-generated blur placeholders |
| Lint and format | Biome |
| Git hooks | Lefthook and commitlint |
| Package manager | pnpm |

## Getting started

Requires Node 26 (see `.nvmrc`) and pnpm.

```bash
pnpm install          # also installs the git hooks via `prepare`
cp .env.example .env.local
pnpm dev              # http://localhost:3000
```

Fill in `.env.local` before starting. See [Environment](#environment).

## Scripts

| Script | Does |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` | Fetches the case studies, then builds for production |
| `pnpm start` | Serves a production build |
| `pnpm preview` | `build` then `start` |
| `pnpm check` | Biome lint and format check |
| `pnpm fix` | Biome lint and format, writing fixes |
| `pnpm typecheck` | `tsc --noEmit` |

## Environment

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXTAUTH_SECRET` | Yes | Signs the session JWT. `openssl rand -base64 32` |
| `NEXTAUTH_PASSWORD` | Yes | Shared password for `/portfolio` |
| `NEXTAUTH_URL` | Yes | `http://localhost:3000` locally, the production URL when deployed |
| `PORTFOLIO_TOKEN` | Production | Read-only GitHub token for the private case studies repo |
| `PORTFOLIO_REPO` | No | Defaults to `sgarciagallego/portfolio-content` |

Without `NEXTAUTH_PASSWORD`, nobody can unlock `/portfolio`, because the credentials provider rejects every attempt.

## Structure

```
src/
  app/          routes, route handlers, metadata, RSS and sitemap
    db/blog.ts  reads content/ off disk for listings, RSS and the sitemap
  components/   atoms -> molecules -> organisms -> templates
  fonts/        next/font definitions and local font files
  lib/          site config, social links, structured data and auth
  styles/       globals.css plus base/ (tokens, base layer, utilities)
  utils/        small pure helpers
content/
  writing/      blog posts as .mdx
  portfolio/    case studies, fetched from a private repo at build time
scripts/        fetch-portfolio.mjs
public/         images, videos and favicons
```

### Case studies

The case studies are private, so they live in a separate repository. `scripts/fetch-portfolio.mjs` clones it during `pnpm build` when `PORTFOLIO_TOKEN` is set, and copies the `.mdx` files and their media into `content/portfolio`. Their images are served from `/portfolio/media`, behind the same login as the pages.

### Styling

Tailwind 4 is configured in CSS, with the design tokens in `@theme` blocks under `src/styles/base/`:

- `palette.css`: the tone ramp, semantic colours and syntax highlighting colours, with a `prefers-color-scheme: dark` override
- `spacing.css`: the spacing scale, radii and breakpoints
- `typography.css`: the type scale and `@layer base` element defaults
- `animation.css` and `utilities.css`: keyframes and the structural utilities, such as the photo grid and code block line numbers

`src/utils/cn.ts` joins class names and resolves Tailwind conflicts, so the last class setting a given property wins.

### Writing a post

Add an `.mdx` file to `content/writing/`. The filename becomes the slug, and the frontmatter drives the metadata, the writing index, RSS, the sitemap and the structured data:

```mdx
---
title: How to build an RSS feed in Next.js 14
summary: And why you should...
description: Longer text used for search results and social cards.
publishDate: 2024-08-14
---

Your post here.
```

`opengraph_image` is optional. Without it, a card is made from the title at build time and served from `/writing/<slug>/opengraph.jpg`.

For moving pictures, use a video in place of a GIF, so that readers can pause it. Put a `.mp4`, a `.webm` and a `.webp` poster with the same name in `public/`, and leave the extension out:

```mdx
<Video src="/blog/06/board" alt="What happens in the video, in order" />
```

## Git hooks

Installed automatically by `pnpm install`.

- pre-commit: Biome checks and formats staged files, restaging what it fixes
- commit-msg: commitlint enforces [Conventional Commits](https://www.conventionalcommits.org)

```
feat: add structured data to posts
fix(a11y): make code blocks keyboard scrollable
chore(deps): bump next to 16.4.6
```

## Licence

The code is [MIT](./LICENSE) licensed, so you're welcome to reuse it. The writing in `content/` and the photos in `public/carousel` aren't covered, so please don't republish them.
