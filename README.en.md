# BITFSAE Official Website

<p align="center">
  <a href="https://www.bitfsae.com">Live website</a> ·
  <a href="./README.md">简体中文</a>
</p>

<p align="center">
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT" /></a>
  <a href="https://nuxt.com/"><img src="https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt.js" alt="Nuxt 4" /></a>
  <a href="https://vuejs.org/"><img src="https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js" alt="Vue 3" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript" alt="TypeScript" /></a>
</p>

> Public source repository for BITFSAE, the Formula SAE Electric Team at Beijing Institute of Technology.

## Repository Relationship

| Project | Address | Purpose |
| --- | --- | --- |
| Live website | [www.bitfsae.com](https://www.bitfsae.com) | Public website |
| Public source repository | [BITFSAE-team-portal](https://github.com/totok22/BITFSAE-team-portal) | Source browsing and public collaboration |
| Private production repository | [bitfsae-com](https://github.com/totok22/bitfsae-com) | Daily maintenance, production Nuxt Studio editing, and GitHub Actions deployment |

The public and private repositories serve different purposes and are not guaranteed to be mirrored automatically. The private repository is the source of truth for production; production CI/CD, server configuration, and environment files are not included here.

## Overview

This is a bilingual, content-driven website built with Nuxt 4 and Nuxt Content v3. It presents team news, event information, race cars, sponsors, and technical stories.

The project includes:

- Chinese and English pages
- Markdown + MDC content
- Nuxt Studio visual content editing
- Hybrid SSR, prerendering, and SWR rendering
- Page-level SEO, Open Graph, and structured data
- Responsive layouts with local fonts and KaTeX assets

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Nuxt 4, Vue 3, TypeScript |
| Content | `@nuxt/content` v3, Nuxt Studio |
| UI | `@nuxt/ui`, `@nuxt/icon`, Auto Animate |
| Styling | Tailwind CSS, global CSS, CSS Variables |
| i18n | `@nuxtjs/i18n` |
| SEO | `@nuxtjs/seo` |
| Images | `@nuxt/image`, Sharp |
| Math | `remark-math`, `rehype-katex` |

## Quick Start

Requirements:

- Node.js 22 or later
- npm 10 or later

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open <http://localhost:3000> in your browser.

Other useful commands:

```bash
npm run build
npm run preview
npm run generate
```

## Nuxt Studio

Nuxt Studio is enabled at build time when needed. It is not required for normal development.

The public repository's Studio configuration points to its own `main` branch. Production content editing is managed in the private production repository. To build a local Studio-enabled version, provide your own GitHub OAuth application credentials:

```bash
NUXT_STUDIO=true \
STUDIO_GITHUB_CLIENT_ID=... \
STUDIO_GITHUB_CLIENT_SECRET=... \
npm run build
```

Client secrets must be provided through a local environment or a secret manager and must never be committed to the repository.

## Project Structure

```text
app/                  # Pages, components, layouts, composables, styles, and utilities
content/              # Markdown content for news, events, and cars
i18n/                 # Chinese and English locale files
public/               # Logos, fonts, KaTeX, and other static assets
server/               # Nitro APIs and server-side content queries
content.config.ts     # Nuxt Content collection schemas
nuxt.config.ts        # Nuxt, i18n, SEO, Studio, and rendering configuration
package.json          # Dependencies and development scripts
```

## Content

Content is maintained primarily in `content/`:

| Collection | Path | Contents |
| --- | --- | --- |
| News | `content/news/` | Team news, race reports, and member stories |
| Events | `content/events/` | Event introductions and information |
| Cars | `content/cars/` | Historical race cars and specifications |

Markdown supports MDC components and mathematical notation. When adding content, follow the frontmatter and rendering patterns used by the existing entries.

## Public Repository Notes

- Do not commit `.env` files, OAuth secrets, cloud credentials, SSH keys, or other sensitive values.
- Production deployment workflows, PM2 configuration, server setup guides, and private monitoring infrastructure are not part of this public mirror.
- Confirm public-display and redistribution rights before adding external images, downloads, or other assets.

## License

The source code is released under the [MIT License](LICENSE). Website content, brand assets, sponsor logos, and third-party fonts may be subject to their own copyright or license terms.

<p align="center">
  <strong>BITFSAE · Beijing Institute of Technology Formula SAE Electric Team</strong>
</p>
