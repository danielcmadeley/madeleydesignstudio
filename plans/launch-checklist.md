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

- [ ] **Privacy notice.** Built (5 Dec): `/privacy` page, a Sanity "Privacy notice"
      singleton with list support, and links from the footer and under the
      form. Retention is 12 months. **To finish:** log the Sanity CLI in
      (`bunx sanity login`), deploy the schema, create and publish the content,
      then deploy the site. Have someone read the wording before launch.
      **7 Dec:** the wording is drafted in Sanity as an unpublished draft
      (Privacy notice, 12-month retention). To finish: read and publish it in
      /admin, set Site settings → Footer → Legal details → Privacy link to
      `/privacy`, then rebuild and deploy.
- [ ] **ICO data-protection fee.** Not registered yet. Most UK businesses that
      handle personal data must pay it (ico.org.uk/fee). Add the registration
      number to the notice afterwards.
- [ ] **Company details.** Built: Sanity → Site settings → Footer → Legal
      details. Fill in the registered name, company number and registered
      office. The footer line and the privacy notice's controller box appear
      once the name and number are set.
- [x] **`www.madeleydesignstudio.com`.** Done (4 Dec): the
      `workers/www-redirect` Worker sends every `www` URL to the apex with a
      301 and keeps the path and query.
- [ ] **Email DNS for Google Workspace.** SPF added 7 Dec: apex TXT
      `v=spf1 include:_spf.google.com ~all` (Resend keeps its own SPF on `send.`).
      Still to do: turn on DKIM in Google Admin → Apps → Gmail → Authenticate
      email. Resend's own records on
      `send.` are fine. Once both are in place, tighten DMARC from `p=none`.
- [x] **Journal.** Hidden 7 Dec: removed the Journal card from Go deeper and
      the Journal link from the footer's Company column in Sanity. The page
      stays at /journal (noindex). When the first post ships, re-add both in
      Site settings (card: icon `blueprint`, kicker "From the Journal", CTA
      "Read the journal", body "Notes on engineering, software and the tools
      in between.").
- [ ] **End-to-end form test.** Submit one real enquiry on production and check
      it arrives, and that replying goes to the sender.
- [ ] **Cal.com.** Check that the "Book a call" event type exists and the
      calendar is connected.
- [ ] **Uncommitted files.** Decide what happens to the uncommitted
      `src/components/ui/*` and `company.astro` changes.

- [ ] **Enquiry receipt email.** Built (5 Dec): people now get a
      "We've got your enquiry" email in the site's design. Check it on a phone
      when you do the end-to-end form test.

## On launch day

- [ ] Google Search Console: verify the domain and submit
      `https://madeleydesignstudio.com/sitemap-index.xml`
- [ ] Enable Cloudflare Web Analytics (cookieless, so no consent banner needed)
- [ ] Cloudflare → Speed: enable Early Hints. Confirm HTTP/3 is on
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
