# Zentric Technologies website

The company website, built with Next.js (App Router), React, TypeScript, Tailwind CSS and GSAP.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm test` | Playwright tests (run `npm run build` first; needs Google Chrome) |

## Where things are

- `src/app`: pages, metadata, sitemap and global styles
- `src/components`: page sections, layout and demos
- `src/data`: services, FAQs and technology lists
- `src/lib/site.ts`: phone, email, domain and social links
- `tests`: Playwright tests

`src/components/stageshow/kit` is a small part of the Stageshow kit (MIT, licence included) used by the content system demo.
