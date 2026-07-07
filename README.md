# Fernwood Dental — Portfolio Demo Website

A fictional single-location dental practice site, built as a **portfolio/demo piece** to
showcase a production-quality web build with strong technical SEO, performance, and
accessibility. Fernwood Dental is **not a real business** — every business detail (name,
address, phone, reviews, staff) is invented for demonstration.

Built with **[Astro](https://astro.build)** (static output) + **Tailwind CSS v4**. Ships
almost no JavaScript, so it scores well on Lighthouse, Core Web Vitals, and third-party SEO
audits.

## Tech stack

- **Astro 5** — static site generation, near-zero JS by default
- **Tailwind CSS v4** (via `@tailwindcss/vite`) + a custom design-token layer
- **@astrojs/sitemap** — auto-generated `sitemap-index.xml`
- **Fontsource** — self-hosted variable fonts (Fraunces + Hanken Grotesk), subset Latin
- **Sharp** — one-off raster icon / OG image generation from SVG sources
- Inline **Lucide** icons and hand-built on-brand SVG illustrations (no image network requests)

## Getting started

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:4321
npm run build      # build the static site to ./dist
npm run preview    # preview the production build locally
```

### Regenerating icons / OG image

The favicon, apple-touch icon, PWA icons, and the social share image are generated from the
SVG sources in `public/favicon.svg` and `scripts/og-source.svg`:

```bash
npm run gen:images
```

## Project structure

```
src/
  components/   Header, Footer, ArchImage, ServiceCard, ReviewCard, FaqAccordion,
                ServiceDetail, CtaBand, PageHero, Breadcrumbs, Icon, Schema
  layouts/      BaseLayout (head, SEO meta, OG/Twitter, canonical, global schema)
  pages/        Routes (home, services + 4 details, about, new-patients, reviews,
                contact, blog index + [slug], 404)
  content/blog/ Blog posts as Markdown (content collection)
  data/         site.ts (single source of truth for NAP/nav), reviews.ts
  lib/          schema.ts (JSON-LD builders)
  styles/       global.css (design tokens + base styles)
public/         robots.txt, site.webmanifest, favicons, generated images
astro.config.mjs
scripts/        gen-images.mjs + SVG source for the OG image
```

## SEO & quality features

- One `<h1>` per page, logical heading hierarchy, unique `<title>` + meta description
- Canonical URL, Open Graph + Twitter Card tags on every page
- **JSON-LD schema:** `Organization` + `WebSite` (global), `Dentist`/`LocalBusiness`
  (Home + Contact, full NAP + hours + geo), `Service` (each service page), `FAQPage`
  (every page with an FAQ), `Review` + `AggregateRating` (Reviews), `Article` (blog posts),
  `BreadcrumbList` (all inner pages)
- Auto-generated `sitemap-index.xml`; `robots.txt` pointing to it
- Clean, lowercase, hyphenated URLs with visible breadcrumbs
- Self-hosted preloaded fonts with `font-display: swap`
- Accessibility: semantic landmarks, skip link, visible mint focus states, labelled form
  inputs with announced errors, alt text on all imagery, `prefers-reduced-motion` respected
- Fluid type scale, WCAG AA contrast, low-JS interactivity

## Before going live

Update `site` in `astro.config.mjs` **and** `src/data/site.ts` to the real production domain
(and, if you swap in a real domain, the NAP email). The canonical URLs, sitemap, robots.txt,
and Open Graph absolute URLs all derive from that value.

To use real photography instead of the built-in SVG illustrations, replace the `<ArchImage>`
usages with an `<img>` (or Astro `<Image>`) that has explicit `width`/`height`, a `srcset`,
and a descriptive `alt`. Keep the `.arch` wrapper for the signature framing.

## Deployment

Static output — deploy `./dist` to any static host (Netlify, Vercel, Cloudflare Pages).
No server or environment variables required.

---

*This is a demo project built for portfolio purposes. Fernwood Dental is not a real business.*
