# Pricing and enquiry flow — research and draft v2 (7 Dec 2026)

Status: **model confirmed 7 Dec** (£650/day, £3,000 Shape sprint, not VAT-registered, location-based currency, brief upload in v1). Build ranges are still drafts. Figma: file
9g8bEcT5rm9kVkKJzzcuQ9, page "madeleydesignstudio — Full site": section
"Get your software — pricing prototype" (v1 estimator) and section
"Get your software — conversational enquiry" (v2, below).

## 1. What the market charges

Most published figures come from agencies marketing their own services, so
treat them as ranges, not facts.

### UK

| What                              | Range                                   |
| --------------------------------- | --------------------------------------- |
| Agency day rate, outside London   | £400–£900 (regional), £500–£1,200 (small–mid agencies) |
| Agency day rate, central London   | £950–£2,200                             |
| Freelance designer                | £300–£600/day                           |
| Software contractor (median)      | £525/day (IT Jobs Watch, 6 months to Sep 2026) |
| Boutique dev agency (5–15 people) | £500–£800 per developer-day             |
| Brochure site, small agency       | £3k–£8k (5–10 pages)                    |
| Premium bespoke site              | £10k–£25k+                              |
| Internal tool or MVP              | £10k–£40k small team, £25k–£65k+ agency |

### International

| What                                  | Range                                  |
| ------------------------------------- | -------------------------------------- |
| US custom marketing site (5–10 pages) | $6k–$20k                               |
| US larger site with a design system   | $20k–$60k                              |
| US agency rates                       | $100–$200/h (Webflow agencies), $100–$300/h published by US product firms |
| Western Europe, senior                | $110–$160/h                            |
| Central and Eastern Europe            | $60–$80/h                              |
| India, Philippines, Ukraine, Mexico   | $25–$49/h (Clutch)                     |
| Custom Revit plugin                   | $4k–$12k simple, $12k–$35k mid, $35k–$100k+ enterprise |

### Studios that publish prices

- **Comet Studio:** fixed $3,000 two-week "Product Clarity Sprint", then
  fixed-price builds ($6k, $9k).
- **Standard:** $14,400 per two-week sprint.
- **Vixera:** fixed sprints at $4,500 and $7,500.
- **Clean Coders:** each iteration is priced and approved before work
  starts, and the studio takes the overrun risk.
- **Independent benchmark:** a single-focus sprint with a senior practitioner
  costs $8k–$25k.
- **Advice from the guides:** quote exact prices only for fixed, productised
  offers, and use "from" prices for bespoke work.

### Locomotive (Montréal), the reference

- **Format:** the contact page is a conversation with L.I.S.A., a 3D
  character with a CRT TV for a head. It asks one question per screen, with
  a progress bar and randomised lines so the conversation feels alive.
- **Routes:** the first choice is "Start a project", "Join the team", "Drop
  a quick word", "Discover our culture", or copying the email address.
- **Project steps, in order:**
  1. Name.
  2. Company and job title.
  3. Project type: Branding, Web, Branding & Web, or custom (a checkbox list
     of services).
  4. Budget.
  5. Deadline: within 6 months, 6–12 months, "Let's talk about it", or an
     exact month.
  6. Brief: free text, or upload a file.
  7. Email.
  8. Recap.
- **Budget bands change with the project type, and no currency is shown:**
  - Branding: 25k–50k, 50k–100k, 100k–200k, 200k+.
  - Web or custom: 75k–150k, 150k–300k, 300k–500k, 500k+.
  - Branding & Web: 100k–200k up to 500k+.
- **Brief help:** a "What's a good brief?" note beside the brief step lists
  12 things that help them quote: goals, audiences, content, CMS and
  integrations, budget, launch date, how decisions are made, how many
  agencies they're speaking to, and so on.
- **Email last:** they ask for the email only after the visitor has put in
  effort, so fewer people abandon the form partway through.

What we take from it: a conversation instead of a wall of fields, budget
options that depend on the project, help with writing a brief, and email last.
What we leave: the 3D character and the cheeky voice. Our voice is plain and
frank, and our one character is pixel art.

## 2. Where we should sit

The site sells to two markets.

1. **UK.** We should sit between regional agencies and London, at roughly
   **£650/day blended**. That is above freelancers and the £525 contractor
   median, and below London agencies. It matches a senior two-to-three
   person studio.
2. **Everywhere else.** At list prices converted at the exchange rate, we
   are mid-market in the US (a small site at $8k–$13k against $6k–$20k) and
   above Eastern Europe and Asia. We should not try to compete on price
   abroad. We compete on fixed prices, senior people and engineering depth.
   The AEC niche (Revit/Grasshopper tools, calculation engines) is priced
   globally anyway.

## 3. Proposed model (v2)

Prices are in three currencies. They are not live conversions: they're set
once at about the exchange rate (1 GBP ≈ 1.27 USD ≈ 1.17 EUR, approximate;
check when finalising), then rounded to clean numbers. We invoice in the
currency we quoted, through a multi-currency account (for example Wise), so
the client never deals with exchange rates.

| Offer                     | GBP          | USD          | EUR          |
| ------------------------- | ------------ | ------------ | ------------ |
| Shape sprint (2 weeks)    | £3,000       | $3,800       | €3,500       |
| Day rate, outside a scope | £650         | $850         | €760         |
| Care, sites (monthly)     | from £200    | from $250    | from €230    |
| Support, software (monthly, includes 1 day) | from £750 | from $950 | from €880 |

Shape is credited in full against the build if the client goes ahead.

### Build ranges, GBP (USD and EUR scale the same way)

|                 | Small       | Medium      | Large       |
| --------------- | ----------- | ----------- | ----------- |
| Marketing site  | £6k–£10k    | £10k–£18k   | £18k–£30k   |
| Custom software | £12k–£20k   | £20k–£40k   | £40k–£75k+  |
| AEC tools       | £8k–£15k    | £15k–£35k   | £35k–£75k+  |
| AI tools        | £8k–£15k    | £15k–£30k   | £30k–£60k   |

Extras (GBP):

- Connect to existing systems: +£3k–£8k.
- Team-edited content: +£1.5k–£3k.
- Sign-in and roles: +£4k–£7k.
- Multilingual: +£2k–£5k. This is new, and matters for international
  clients.

### Budget options in the form

Like Locomotive, the options change with the project type, in the visitor's
currency.

- **Sites:** under 10k, 10k–20k, 20k–40k, 40k+.
- **Software, AEC and AI:** under 20k, 20k–50k, 50k–100k, 100k+.
- Every type also gets "Help me scope it".

### Currency by location

- **How it's picked:** Cloudflare's IP country, read by a small uncached
  endpoint (`/api/region`, returning `{ country, currency }`). The pages
  themselves stay static.
- **Mapping:**
  - UK, Isle of Man and the Channel Islands → GBP.
  - Eurozone countries → EUR.
  - Everywhere else → USD.
- **Before the endpoint answers:** guess from the browser's time zone so the
  first paint is nearly always right. Prices sit below the fold, so a late
  correction is rarely seen.
- **Overrides:** the visitor's own answer to "Where are you based?" wins over
  the guess, and the GBP / USD / EUR switch wins over both. The visitor's
  choice is kept in `localStorage`, not in a cookie.
- **Where the prices live:** a fixed price table per currency in Sanity, not
  a live conversion. Adding AUD or CAD later is one more column.
- **Privacy:** the country comes from the IP address that Cloudflare already
  processes. Nothing is stored, but add a line to the privacy notice.
- **Emails:** the studio email shows the currency and the detected country.

### VAT

- **The company isn't VAT-registered** (turnover is below the threshold), so
  no VAT is charged. The page says "No VAT is added." Being able to say that
  is a small edge over VAT-registered UK agencies when selling to consumers
  and small businesses.
- **Watch the threshold.** Registration is compulsory once taxable turnover
  goes over £90,000 in any rolling 12 months (check the current figure on
  GOV.UK). After registering:
  - UK clients add 20%.
  - Business clients abroad are usually outside the scope of UK VAT (Notice
    741A), as long as we keep evidence that they're a business.
  - Change the page copy to "Prices exclude VAT. UK clients add 20%."

## 4. Enquiry flow v2: conversational

The estimator and the form merge into one flow. Each step is a single
question. A running "receipt" builds up beside the questions, and the
estimate appears as soon as there's enough to work it out.

1. **Hello.** "What brings you here?" The choices are "Start a project",
   "Just a question" (email or a short message), and "Book a call" (Cal.com).
2. **Name**, then **company** (optional) and **where they're based**. Where
   they're based sets the currency, and they can change it.
3. **What are we building?** Marketing site / Custom software / AEC tools /
   AI tools / Not sure yet.
4. **How big is it?** Small / Medium / Large, with wording that depends on
   the project type. "Not sure" skips straight to the budget step.
5. **Anything else?** The extras as checkboxes. The receipt now shows the
   estimate range and the weeks.
6. **Budget.** The bands for this project type, in their currency, with the
   estimate highlighted. Plus "Help me scope it".
7. **Timing.** "As soon as possible", "In 1–3 months", "Later this year",
   "Just exploring", or an exact month.
8. **The brief.** "What are you working around today?" Free text and an
   optional file upload, with a "What makes a good brief?" note.
9. **Email**, asked last.
10. **Recap.** Everything they chose, the estimate, Send, and edit links.
    After sending they see what happens next and the Book a call link.

Behaviour:

- Back is always available. Progress shows as the ruled pipeline track.
- Without JavaScript, all the steps show as one long form, which is what we
  have today.
- **File uploads are in v1.** Store them in a private R2 bucket. Allow PDF, DOCX, XLSX, PNG and JPG, up to 10 MB and 3 files. Link them in the studio email with a signed link that expires, rather than attaching them. Delete them after 12 months, in line with the privacy notice. Mention uploads in the privacy notice.
- The email to the studio includes the estimate and the visitor's currency.

## 5. Decisions (7 Dec)

- Not VAT-registered: no VAT is added.
- £650/day and a £3,000 Shape sprint are confirmed.
- Currency follows the visitor's location, and they can override it.
- Brief uploads are in the first version.

Still to confirm: the build ranges and extras in section 3.

## Sources

- UK web design: expertsure.com/uk/web-design/website-design-costs-guide,
  cloudswitched.com/blog/website-design-cost-uk-2026-pricing,
  jamiegrand.co.uk/blog/web-design-cost-uk-2026,
  websitedesign101.co.uk/article/web-designer-rates-pricing-uk-2026
- UK software: prodevel.co.uk/blog/custom-software-development-cost-uk,
  augustova.co.uk/guides/how-much-does-custom-software-cost-uk,
  fulminous.co.uk/custom-software-pricing-uk
- Global rates: clutch.co/developers/pricing,
  fullscale.io/blog/custom-software-development-cost,
  diffwise.app/blog/software-developer-hourly-rates
- US sites: brandedagency.com/blog/webflow-site-cost-2026,
  thecssagency.com/blog/webflow-agency-cost
- Productised studios: cometstudio.dev, standard.design/studio,
  vixerastudio.com/pricing, cleancoders.com/studio/transparent-pricing,
  uxcontinuum.com/blog/saas-development/design-partner-sprint-pricing-guide-2026
- AEC: studiokrew.com/blog/revit-plugin-development-aec-automation-cost
- VAT: gov.uk/guidance/vat-place-of-supply-of-services-notice-741a,
  gov.uk/hmrc-internal-manuals/vat-place-of-supply-services/vatposs06300
- Locomotive: locomotive.ca/en/contact (dialogue config read from the page
  source, 7 Dec 2026)
