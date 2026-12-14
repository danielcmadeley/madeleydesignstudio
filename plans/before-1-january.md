# Before 1 January 2027

Written 10 December 2026, after the City Road address and the 50% launch price went live. This is Daniel’s list. The site work underneath it is already deployed.

The five studies on `/work` under **Demonstrations** are worked examples, not client proof. They stay labeled that way until a real client agrees to be named.

## Do before launch

- [ ] **Registered office.** Confirm 124 City Road, London, EC1V 2NX is the office on the Companies House record for MADELEYDESIGNSTUDIO LTD (16256592). The footer, the privacy notice and both enquiry emails call it the registered office. If the register still shows 16c Witney Road, Long Hanborough, Witney, OX29 8BJ, file the change, or say so and the site can call City Road a business address instead.
- [ ] **Terms next to the prices.** A short set Daniel signs off, covering: when payment is due, that a project can stop after Shape, what “you own it” includes, and that the 50% figure is the quoted price. Do not invent a liability cap.
- [ ] **ICO data-protection fee.** Register if it is due, then add the registration number to the privacy notice. Parked since 7 December.
- [ ] **One real enquiry and one call, on a phone.** Send a test through `/get-your-software` and book a Cal.com slot. Check the confirmation shows the halved figure and “50% off”, and that the reply comes from the right sender.
- [ ] **Search Console and Bing.** Submit `https://madeleydesignstudio.com/sitemap-index.xml`. Import the same property into Bing. The Google verification TXT record is already on the domain.

## Worth doing in the same window

- [ ] **A real credit.** One client, employer or collaborator who will confirm a piece of work in their own words. Until that exists, the demonstration studies are the public stand-in, and they say so on the page.
- [ ] **A Shape sample.** One document of what the £1,500 Shape stage actually delivers (list price £3,000, credited if the build goes ahead).
- [ ] **Founder photo and LinkedIn URL**, for the company page and the site’s Organization markup. Leave both off until they exist.
- [ ] **Professional indemnity.** One factual line, and only if cover is in place. No invented limit.
- [ ] **DMARC.** SPF and Google DKIM are live. After a clean fortnight of mail, move DMARC from `p=none` to `p=quarantine`.
- [ ] **Share card.** Paste the homepage into LinkedIn and iMessage and check the card. The homepage still uses the site-wide image.

## Can wait

- Homepage length. The three offers repeat down the page.
- Content Security Policy, ESLint on Astro files, and the trailing-slash redirect.
- Journal posts. `/journal` stays out of the sitemap until one exists.

## Already live (10 December 2026)

- Registered-office line reads 124 City Road. Confirm it against Companies House before treating that as done.
- Launch price is 50% off the list. List prices stay in Sanity. Set `OFFER_RATE` to `1` in `src/lib/pricing.ts` and redeploy to end it.
- Team and client-list claims are removed. Daniel is named, with a link to book a call.
- Privacy notice, company number, cookieless analytics, security headers and the custom 404 are in place.
- `www` redirects to the apex. The empty journal is out of the sitemap.
