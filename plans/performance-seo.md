# Performance & SEO plan

Tracking the work to make the marketing site fast, crawlable, and well-ranked.
Started 2026-07-05. Targets: LCP < 2.5s, CLS < 0.1, INP < 200ms, Lighthouse 95+.

## ✅ Done (in code)

### Images
- [x] Sanity images now served through the Sanity image CDN with transforms
      (`auto=format` → WebP/AVIF, `fit=max`, `q=80`, explicit widths) instead of
      full-size original PNGs — see `src/lib/sanity/image.ts`
- [x] Responsive `srcset`/`sizes` + intrinsic `width`/`height` (CLS guard) on the
      full-width hero continuation images
- [x] Hero logo images capped at 400w; first slide `loading="eager"` +
      `fetchpriority="high"`, later slides lazy
- [x] Footer castle moved to `src/assets/` and rendered via `astro:assets`
      `<Image>` (build-time WebP: 192KB PNG → 20–36KB WebP per breakpoint)
- [x] `imageService: "compile"` on the Cloudflare adapter so image processing
      happens at build time (sharp can't run on Workers)
- [x] ~6MB of seed-source hero PNGs moved out of `public/` (no longer shipped
      with every deploy) to `scripts/assets/`; seed script updated

### Crawling & indexing
- [x] `site: "https://madeleydesignstudio.com"` set in `astro.config.mjs`
- [x] `@astrojs/sitemap` generating `sitemap-index.xml` (excludes `/admin`)
- [x] `public/robots.txt` — allows all, disallows `/admin` + `/api/`, points at sitemap

### Meta tags & social
- [x] Layout (`src/layouts/main.astro`) now emits: meta description, canonical
      URL, Open Graph (type/site_name/title/description/url/image), Twitter card
- [x] Per-page `title`/`description` props passed from company, forge, studio,
      and get-your-software pages; index falls back to Sanity site settings
- [x] Sanity `siteSettings` schema gained `defaultDescription` and `ogImage`
      fields (query, types, and seed script updated)
- [x] JSON-LD structured data (Organization + WebSite) on every page
- [x] Placeholder OG image at `public/og-image.png` (1200×630, brand colors)

### Title & brand (2026-12-03)
- [x] Titles now use the human-readable brand "Madeley Design Studio" instead of
      the lowercase wordmark `madeleydesignstudio.` — see `src/lib/seo.ts`
- [x] Homepage title is descriptive: "Madeley Design Studio — Software, sites
      and AI tools for the AEC industry"
- [x] Detail pages read "Service — Madeley Design Studio" (no repeated
      "— Studio —" segment)
- [x] `og:site_name` and the JSON-LD `WebSite.name` corrected to the brand name
- [x] Organization JSON-LD `logo` points at a new `public/logo.png` (white castle
      mark on brand red), no longer at the share image
- [x] Meta descriptions truncated to ~158 characters without cutting words
- [x] Designed share image (`og-image.png`, Gabarito wordmark + tagline) replaced
      the Arial placeholder
- [x] Hero illustration alts are now descriptive (steel frame / furniture site /
      request queue) instead of empty or "X logo"
- [x] 404 page is `noindex` and excluded from the sitemap; `/admin` gets an
      `X-Robots-Tag: noindex` header

### Delivery
- [x] `prefetch: { prefetchAll: true }` — links prefetch for instant navigation
- [x] Hashed `/_astro/*` assets get immutable Cache-Control (adapter injects `_headers`)

## ⏳ Remaining — needs a human / external account

- [ ] **Google Search Console**: verify madeleydesignstudio.com, submit
      `https://madeleydesignstudio.com/sitemap-index.xml`, monitor Core Web Vitals
      and indexing reports.
- [ ] **Cloudflare dashboard toggles**: enable Early Hints and Speed Brain
      (Speed → Optimization); confirm HTTP/3 is on.
- [ ] **Analytics**: enable Cloudflare Web Analytics (free, ~1KB beacon) rather
      than GA4 to avoid a Core Web Vitals hit.
- [ ] **Bing Webmaster Tools**: optional, imports from Search Console in one click.

## 📋 Backlog — future code work

- [ ] Fix the footer "Join the team!" link — it points at `/careers`, which
      doesn't exist (404s hurt crawl quality). Create the page or remove the link.
- [ ] Real content + unique H1/meta for the thin placeholder pages
      (company/forge/studio) — thin content ranks poorly.
- [ ] Preload the primary Outfit woff2 in the layout head if font swap flash
      becomes noticeable.
- [ ] Audit `client:` directives as React islands get added — prefer
      `client:visible` below the fold; keep heavy deps (recharts, swiper) off
      the marketing pages.
- [ ] Lighthouse CI (or a PageSpeed check) in the deploy workflow once CI exists.

## Verification log

- 2026-07-05: `bun run build` ✅ — sitemap emitted, canonical/OG/JSON-LD present
  in `dist/client/index.html`, Sanity srcsets requesting `auto=format&q=80`,
  footer castle compiled to WebP (20–36KB). `astro check` has 3 pre-existing
  errors (tailwind vite plugin type, `sanity:client` virtual module types) —
  unrelated to this work. `bun run lint`: 16 pre-existing errors, all in stock
  `src/components/ui/*` shadcn files.
