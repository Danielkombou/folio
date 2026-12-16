# Daniel Kombou — Portfolio

[![My portfolio](docs/portfolio-home.png)](https://www.komboudaniel.me)

**Live site: <https://folio-mei.vercel.app>**

Personal portfolio site built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

Most site content lives in [`lib/data.ts`](lib/data.ts):

- Hero / site meta
- Projects (including detail pages under `/projects/[slug]`)
- Tech stack
- Writings
- Resume data (`/resume`)

The downloadable CV is [`public/resume.pdf`](public/resume.pdf).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run smoke` | Data/route smoke checks |

## Environment

Optional (defaults to the live Vercel URL, so you only need it for a custom domain):

```bash
NEXT_PUBLIC_SITE_URL=https://folio-mei.vercel.app
```

Used by `sitemap.ts`, `robots.ts`, the Open Graph image, JSON-LD, and metadata (`metadataBase`). Each page sets its own canonical URL.

## Deploy

Deploy on [Vercel](https://vercel.com) or any Node host that supports Next.js App Router.
