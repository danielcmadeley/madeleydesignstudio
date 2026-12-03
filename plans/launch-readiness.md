# Launch readiness — target Sunday 6 December 2026

Review of the live site (https://madeleydesignstudio.com) on Thursday 3 Dec 2026:
all 16 sitemap pages crawled, every link checked, Lighthouse (mobile) run on `/`
and `/get-your-software/`, DNS and response headers checked, enquiry API probed.

**Overall:** the site is in good shape. Every page returns 200 with a unique H1,
canonical, meta description, OG tags and JSON-LD; there are no broken links and
zero layout shift. What's missing is mostly **legal pages, domain/email setup,
analytics, and a homepage performance problem**.

Lighthouse (mobile):

| Page                  | Perf | A11y | Best practices | SEO |
| --------------------- | ---- | ---- | -------------- | --- |
| `/`                   | 70   | 97   | 96             | 92  |
| `/get-your-software/` | 97   | 100  | 100            | 100 |

---

## 🔴 Blockers — must be done before launch

### 1. Privacy notice (legal) — human + code
The enquiry form collects name, email, company and free text, which makes it
personal data under UK GDPR. A privacy notice is required, and the Company page
says "Private by default" with nothing to back it up.
- [ ] Write a privacy notice covering: who you are, what the form collects, why,
      where it's processed (Cloudflare, Resend, Google Workspace), how long it's
      kept, and people's rights, including the ICO complaint route
- [ ] Add a `/privacy` page (Sanity-editable, like the other pages) and link it from
      the footer **and** in a line under the form's submit button
- [ ] Check whether the business needs to pay the ICO data-protection fee
      (most UK businesses that handle personal data do)

### 2. Company legal details in the footer — human + code
If trading as a limited company, the Companies Act requires the registered name,
company number, registered office and place of registration on the website. The
footer currently shows only "© 2026 madeleydesignstudio".
- [ ] Add a legal line to the footer (Sanity `siteSettings.footer`), e.g.
      "Madeley Design Studio Ltd · Registered in England & Wales No. XXXXXXX ·
      Registered office: …". Add the VAT number if registered.

### 3. `www.` doesn't resolve — Cloudflare dashboard
`www.madeleydesignstudio.com` has no DNS record, so anyone who types it gets an error.
- [ ] Add a proxied `www` record and a Redirect Rule:
      `www.madeleydesignstudio.com/*` → `https://madeleydesignstudio.com/$1` (301)

### 4. Test the enquiry form end-to-end in production
The API is live and validating (`400` on a bad payload), and the `RESEND_API_KEY`
secret is set on the Worker. A real send has not been verified.
- [ ] Submit a real enquiry from a phone and a desktop; confirm it arrives at
      daniel@, isn't in spam, and that Reply goes to the sender
- [ ] Confirm `hello@madeleydesignstudio.com` (used in the footer and the
      "Introduction" mailto) is a real mailbox or alias that someone reads

### 5. Broken crane hook image (404 on every homepage load) — code
`hero-crane.astro` references `hook.src` inside an SVG `<image>`. With
`imageService: "compile"` only the WebP variants are emitted, so
`/_astro/hook.CKaecknE.png` 404s and the console shows an error (Best-practices −4).
- [x] Uses `getImage({ src, width: 48, format: "webp" })` now (3 Dec). Verified: no 4xx
      or console errors across the main pages

---

## 🟠 Should do before launch

### 6. Homepage performance (Perf 70 → 90+) — code
LCP 2.6s, **TBT 1,450ms**, with 3.6s of main-thread time in *Style & Layout*,
1,249 DOM nodes and 306KB of HTML. Script evaluation is only about 0.2s, so the
cost is layout/style work, not JavaScript size.
- [ ] Profile the homepage in Chrome DevTools (4× CPU throttle) and find the
      forced reflows. Suspects: the hero `measure()` / ScrollTrigger pin, scroll
      reveals reading layout, and large inline SVG sections (`blocks-section`,
      `proof`, `pillars`)
- [ ] Defer below-the-fold section scripts until visible (IntersectionObserver)
      and add `content-visibility: auto` to heavy off-screen sections
- [ ] Trim inline SVG / DOM where sections repeat markup per slide

**Findings (3 Dec):** a throttled Chrome trace (4× CPU, mobile) shows about 0.4s of
style and layout in total, a longest task of about 120ms, and about 85ms evaluating
GSAP modules. That is much less than Lighthouse's simulated 1.45s TBT, which
inflates the single initial-layout task. Tried `content-visibility: auto` on
the five below-the-fold sections and reverted it: it **doubled** the longest task
(to 255ms) because deferred sections trigger ScrollTrigger refreshes as they render.
Next step, if needed: after launch, check PageSpeed Insights **field data**
(real users) before investing more. Remaining options are lazy-initialising
below-the-fold ScrollTriggers and trimming the 425-element services bento.

### 7. Trailing-slash redirects on every internal link — code
Every internal link (`/studio`, `/forge/struxure`, …) returns a **307** redirect to
the trailing-slash URL. That adds a round trip to every click and prefetch, and
temporary redirects are weaker SEO signals.
- [x] Went the other way (3 Dec): `trailingSlash: "never"` + `build.format: "file"`, so
      `/studio` serves directly (200) and `/studio/` 307s to it. Canonicals, `og:url`
      and the sitemap all use the no-slash form. No link or Sanity changes needed

### 8. Accessibility fixes — code
- [x] `--color-mute` darkened to `#6e5f52`: 5.1:1 on cream and sand (3 Dec)
- [x] Forge card links now read "Read more <sr-only>about {name}</sr-only>" (3 Dec)
- [ ] Keyboard pass: tab through header → mobile menu → hero → form; check visible
      focus everywhere and that the mobile menu traps or returns focus sensibly

### 9. Analytics — Cloudflare dashboard
Nothing is installed. Without it there's no launch-day data.
- [ ] Enable **Cloudflare Web Analytics** (cookieless, so no cookie banner needed).
      If GA4 is ever added instead, a consent banner becomes required
- [ ] Track form submissions as a goal if the tool supports it

### 10. Search engines — human
The Google site-verification TXT record exists, so Search Console may already
be set up.
- [ ] In Search Console: submit `https://madeleydesignstudio.com/sitemap-index.xml`
      and request indexing of `/`
- [ ] Bing Webmaster Tools: import from Search Console

### 11. Email deliverability — DNS
DMARC (`p=none`) and Resend DKIM are present, but the **root domain has no SPF
record** for Google Workspace.
- [ ] Add TXT `v=spf1 include:_spf.google.com ~all` on the root
- [ ] Enable Google Workspace DKIM (Admin → Apps → Gmail → Authenticate email)

### 12. Journal says "Nothing published yet" — decision
`/journal/` is in the sitemap and navigation but is an empty state.
- [ ] Either publish 1–2 posts before launch, or remove Journal from nav/sitemap
      (and `noindex` it) until the first post ships

### 13. Duplicate "Struxure" pages — content/SEO
`/forge/struxure/` and `/work/struxure/` both have the title
"Struxure — madeleydesignstudio".
- [x] Case study now titled "Struxure case study — madeleydesignstudio" (3 Dec)

---

## 🟡 Nice to have (launch week or just after)

- [ ] **Security headers** in `public/_headers` for `/*`:
      `Strict-Transport-Security: max-age=31536000; includeSubDomains`,
      `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
      `X-Frame-Options: SAMEORIGIN` (none are sent today)
- [ ] **Icons:** add `apple-touch-icon.png` (180×180), `<meta name="theme-color" content="#f8eacd">`
      and an optional `site.webmanifest`. Only `favicon.svg` exists, so iOS home-screen
      and Safari tab icons fall back to a screenshot
- [ ] **Cloudflare toggles** (from `performance-seo.md`): Early Hints, Speed Brain, HTTP/3
- [ ] **Uptime monitor** on `/` and the form API (Cloudflare Health Checks, Better
      Stack, or Sentry uptime). Worker logs are already enabled
- [ ] **Sanity Studio**: deep links like `/admin/structure` 404 on a hard reload
      (already the case before launch work; `/admin` itself works). Confirm `https://madeleydesignstudio.com` is an allowed CORS
      origin so `/admin` works in production, and that only the right people have access
- [ ] **Responsive images:** the Forge thumbnails request `w=192` for ~64px slots;
      add a `srcset` (~22KB saving)

---

## 🧪 Pre-launch QA checklist (Saturday)

- [ ] Real devices: iPhone Safari, Android Chrome, desktop Safari/Chrome/Firefox,
      covering the new mobile menu, hero buttons, featured-design swipe and the form
- [ ] `prefers-reduced-motion` on: hero doesn't auto-rotate, nothing pins
- [ ] Every page: read the copy once for typos and leftover seed text
- [ ] 404 page: visit a junk URL
- [ ] Share preview: paste the homepage into LinkedIn Post Inspector and an iMessage
      to check the OG image and title
- [ ] Link checker run on production (all clear as of 3 Dec)

## 🛠 Repo / deploy hygiene

- [ ] Deploy from a clean commit. The working tree has uncommitted remotion and
      tooling changes (`package.json`, `bun.lock`, `tsconfig.json`, `remotion/`) that
      currently ride along in every `wrangler deploy`. Commit or stash them first
- [ ] `bun run lint` has 78 errors (mostly shadcn `ui/` files and react-hooks
      rules). Not a launch blocker; clean up after launch

---

## Suggested schedule

| Day       | Work                                                                                   |
| --------- | -------------------------------------------------------------------------------------- |
| Thu 3 Dec | Code fixes: hook 404 (#5), trailing slashes (#7), a11y (#8), Struxure title (#13)       |
| Fri 4 Dec | Write privacy notice + legal footer (#1, #2); DNS: www, SPF, DKIM (#3, #11); analytics (#9) |
| Sat 5 Dec | Homepage performance pass (#6); decide Journal (#12); full QA checklist; real form test (#4) |
| Sun 6 Dec | Final deploy from a clean commit; submit sitemap (#10); watch analytics and logs        |

Claude can do all items marked **code** directly. Items marked **human**,
**DNS** or **dashboard** need account access or business details only you have
(company number, registered office, privacy wording sign-off).
