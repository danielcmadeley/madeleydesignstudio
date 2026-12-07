# Launch checklist — Sunday 6 December 2026

Audit run 2026-12-04 against the production build and the live site.

## Audit results

- **Links:** 18 pages crawled. No dead internal links or missing anchors. All
  25 external URLs (cal.com and Sanity CDN images) return 200.
- **SEO:** every indexable page has one H1, a unique title, a unique
  description and a canonical URL. No duplicate titles or descriptions.
- **Performance** (live site, 390px phone, throttled network, 4× CPU slowdown):
  LCP 1.8–2.2s, CLS 0.000, about 175–225 KB per page, about 51–55 KB JS.
- **Enquiry API:** `RESEND_API_KEY` is set in production. Invalid input is
  rejected with a 400.
- **Phone layout:** no horizontal overflow and no console errors on any page.

## Fixed in this session

- [x] Added `/favicon.ico` and `/apple-touch-icon.png`, which returned 404.
  Also added 192/512 icons and `site.webmanifest`
- [x] Security headers on every response: HSTS, nosniff, Referrer-Policy,
      X-Frame-Options and Permissions-Policy
- [x] Added `width`/`height` to Sanity images on /forge, /studio and
      /work/* (layout-shift guard)
- [x] Share cards are now 1200×630 JPEG with `og:image:width/height/alt`.
  Illustrations are padded on cream instead of cropped
- [x] `og:type=article` on case studies and journal posts; `og:locale=en_GB`;
  `lang="en-GB"`
- [x] BreadcrumbList JSON-LD on nested pages
- [x] Shorter homepage title: 71 → 57 characters, so it no longer truncates
- [x] /journal is `noindex` while it has no posts. This clears itself once the
  first post is published

## Must do before launch (blockers)

- [x] **Privacy notice.** Live 7 Dec at /privacy: published in Sanity,
      linked from the footer on every page and under the enquiry form, and in
      the sitemap. Retention is 12 months. The details box at the top shows
      only the contact email until the company details below are filled in.
- [ ] **ICO data-protection fee.** Deferred (7 Dec): not registered yet, parked
      for now. Most UK businesses that handle personal data must pay it
      (ico.org.uk/fee). Add the registration number to the privacy notice
      afterwards.
- [x] **Company details.** Set 7 Dec from Companies House (16256592):
      Madeleydesignstudio Ltd, registered in England and Wales, registered
      office 16c Witney Road, Long Hanborough, Witney, OX29 8BJ. Shown in the
      footer, on /privacy and in both emails (src/emails/brand.ts mirrors it).
- [x] **Email DNS for Google Workspace.** 7 Dec: apex SPF
      `v=spf1 include:_spf.google.com ~all` and Google DKIM at
      `google._domainkey` (2048-bit) are live. Resend keeps its own records on
      `send.`. Next: once DKIM shows "Authenticating" in Google Admin and mail
      has passed cleanly for a week or two, tighten DMARC from `p=none` to
      `p=quarantine`.
- [x] **Journal.** Hidden 7 Dec: removed the Journal card from Go deeper and
      the Journal link from the footer's Company column in Sanity. The page
      stays at /journal (noindex). When the first post ships, re-add both in
      Site settings (card: icon `blueprint`, kicker "From the Journal", CTA
      "Read the journal", body "Notes on engineering, software and the tools
      in between.").
- [x] **End-to-end form test.** Confirmed working 7 Dec.
- [x] **Cal.com.** Confirmed working 7 Dec.
- [x] **Uncommitted files.** Working tree clean (7 Dec).
- [ ] **Emails redesigned** (7 Dec) to DESIGN.md: masthead cells, one
      statement, sand detail cell, the Forge pipeline for next steps, a Go
      deeper-style "Prefer to talk?" card, the red footer card with registered
      details, drawn PNG arrows (public/email/). Send one more real enquiry
      after deploying to check both on a phone.

## On launch day

- [ ] Google Search Console: verify the domain and submit
      `https://madeleydesignstudio.com/sitemap-index.xml`
- [x] Cloudflare Web Analytics (7 Dec): beacon added in src/layouts/main.astro
      (automatic setup doesn't inject on Workers). Cookieless; EU visitors included
- [x] Cloudflare → Speed: Early Hints, HTTP/3 and 0-RTT are on (checked 7 Dec)
- [ ] Share the homepage in a LinkedIn/Slack preview and check the card

## Soon after launch

- [ ] **Homepage length.** On a phone the homepage is about 17,700px. The three
      pillars appear three times: in the hero slides, the "Software for people
      who…" index, and the pillars section. Cutting one would tighten it a lot.
- [ ] **Social profiles.** Add them to the Organization JSON-LD as `sameAs`
      (and to the footer)
- [ ] **Trailing slashes.** URLs like `/studio/` redirect with a 307
      (temporary). This is fixed Workers behaviour, and the canonical tags already
      point at the right URL. It's only worth a Redirect Rule if Search Console
      complains.
- [ ] **Content-Security-Policy.** Not set yet. It needs care around inline
      scripts and Sanity Studio at /admin.
- [ ] **ESLint.** It ignores `.astro` files (no config). Add
      `eslint-plugin-astro`.
- [ ] **Bing Webmaster Tools.** Import from Search Console.
