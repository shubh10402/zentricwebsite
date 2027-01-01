# Zentric Technologies website

The company website, built with Next.js (App Router), React, TypeScript, Tailwind CSS and GSAP.

## Run it locally

Needs Node.js 22.12 or newer (Netlify uses the version in `.nvmrc`).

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
| `npm run build:test` | Production build with sample blog posts, for the tests |
| `npm test` | Playwright tests (run `npm run build:test` first; needs Google Chrome) |

## Where things are

- `src/app`: pages, metadata, sitemap and global styles
- `src/components`: page sections, layout and demos
- `src/data`: services, FAQs and technology lists
- `src/lib/site.ts`: phone, email, domain and social links
- `src/lib/blog.ts`: reads the blog posts from Sanity
- `studio`: the blog editor (Sanity Studio), a separate project with its own packages
- `tests`: Playwright tests

## Blog

Posts are written in Sanity and appear on the site about five minutes after publishing, with no redeploy.

```bash
cd studio
npm ci
npm run dev      # the editor on http://localhost:3333
npm run deploy   # put the editor online (needs `npx sanity login`)
```

`src/components/stageshow/kit` is a small part of the Stageshow kit (MIT, licence included) used by the content system demo.
