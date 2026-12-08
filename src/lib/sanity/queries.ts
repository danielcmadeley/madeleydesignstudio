const ctaLink = `{ label, url, openInNewTab }`
const sectionIntro = `{ eyebrow, heading, body, cta${ctaLink} }`
const labelledText = `{ _key, label, text }`
const detailFields = `detailSlug, detail{
  audience, exampleTitle, example[]${labelledText}, steps[]${labelledText},
  image, imageAlt, caption, limitations, related${ctaLink}
}`

export const siteSettingsQuery = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  siteName,
  defaultTitle,
  defaultDescription,
  ogImage,
  headerCta${ctaLink},
  ctaBand{ heading, body, cta${ctaLink} },
  goDeeper{
    heading,
    cards[]{ title, body, url, icon, kicker, cta }
  },
  footer{
    heading,
    email,
    cta${ctaLink},
    columns[]{ title, links[]${ctaLink} },
    tagline,
    legal{
      companyName, companyNumber, registeredIn, registeredOffice, vatNumber,
      privacyLink${ctaLink}
    }
  }
}`

export const homePageQuery = `*[_type == "homePage" && _id == "homePage"][0]{
  heroCycleSeconds,
  heroSlides[]{
    id,
    verticalLabel,
    headline,
    subtext,
    logoImage,
    logoImageAlt,
    continuationImage,
    continuationImageAlt,
    continuationTagline,
    kineticEnding,
    pillarLabel,
    pillarHeading,
    pillarBody,
    pillarPrimaryCta${ctaLink},
    pillarSecondaryCta${ctaLink}
  },
  toolStrip,
  continuationTagline,
  kineticLead,
  pillarsIntro${sectionIntro},
  pyramidIntro${sectionIntro},
  servicesIntro${sectionIntro},
  services[]{
    _key,
    ${detailFields},
    title,
    description,
    tag,
    deliverables,
    cta${ctaLink},
    secondaryCta${ctaLink},
    panelColor,
    visual
  },
  principles[]{ title, body, icon },
  forgeIntro${sectionIntro},
  forgeSteps[]${labelledText},
  proof{
    heading,
    cta${ctaLink},
    tabs[]{ _key, label, text },
    statNumber,
    statLabel,
    statBody,
    highlightTitle,
    highlightBody,
    quote,
    quoteAttribution
  }
}`

export const productsQuery = `*[_type == "product"] | order(order asc){
  _id,
  ${detailFields},
  name,
  status,
  category,
  summary,
  now,
  image,
  imageAlt,
  url
}`

const pageHero = `{ eyebrow, heading, body, image, imageAlt }`

export const studioPageQuery = `*[_id == "studioPage"][0]{
  hero${pageHero},
  servicesIntro${sectionIntro},
  processIntro${sectionIntro},
  processSteps[]${labelledText},
  workIntro${sectionIntro},
  work[]{ title, tag, summary, image, imageAlt, url }
}`

export const forgePageQuery = `*[_id == "forgePage"][0]{
  hero${pageHero},
  productsIntro${sectionIntro},
  pathIntro${sectionIntro},
  pathSteps[]${labelledText},
  labNotesIntro${sectionIntro}
}`

export const companyPageQuery = `*[_id == "companyPage"][0]{
  hero${pageHero},
  storyIntro${sectionIntro},
  story,
  principlesIntro${sectionIntro},
  principles[]${labelledText},
  toolkitIntro${sectionIntro},
  careers${sectionIntro}
}`

const flowStep = `{ lead, question, body }`
const money = `{ gbp, usd, eur }`

export const enquiryPageQuery = `*[_id == "enquiryPage"][0]{
  hero${pageHero},
  needs,
  budgets,
  timelines,
  talk${sectionIntro},
  nextSteps[]${labelledText},
  flow{
    hello${flowStep}, name${flowStep}, company${flowStep}, type${flowStep},
    size${flowStep}, extras${flowStep}, budget${flowStep}, timing${flowStep},
    brief${flowStep}, email${flowStep}, question${flowStep}, sent${flowStep},
    briefTips
  },
  pricing{
    heading, body, tableNote, estimateNote, dayRate${money},
    stages[]{ _key, title, duration, from, price${money}, unit, body },
    projectTypes[]{
      _key, label, budgetBands,
      sizes[]{ key, description, weeksMin, weeksMax, min${money}, max${money}, openEnded }
    },
    extras[]{ _key, label, short, min${money}, max${money}, weeks },
    smallPrint[]${labelledText}
  }
}`

export const forgeProductsQuery = `*[_type == "product"] | order(order asc){
  _id,
  ${detailFields},
  name,
  status,
  category,
  summary,
  description,
  stack,
  now,
  nowDetail,
  image,
  imageAlt,
  url
}`

const postCard = `{
  title,
  "slug": slug.current,
  category,
  author,
  excerpt,
  publishedAt,
  featured,
  image,
  imageAlt,
  "readMinutes": round(length(pt::text(body)) / 5 / 220) + 1
}`

export const postsQuery = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc)${postCard}`

export const postQuery = `*[_type == "post" && slug.current == $slug][0]{
  ...${postCard},
  body[]{ ..., _type == "image" => { ..., asset } }
}`

export const postSlugsQuery = `*[_type == "post" && defined(slug.current)].slug.current`

export const caseStudyQuery = `*[_type == "caseStudy" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  summary,
  tags,
  "partOf": partOf->{ title, "slug": slug.current },
  heroImage,
  heroImageAlt,
  facts[]${labelledText},
  sections[]{ heading, paragraphs, illustration },
  media[]{ kind, image, "videoUrl": video.asset->url, poster, alt, caption, section, cover },
  galleryImage,
  galleryImageAlt,
  galleryCaption,
  report{ eyebrow, title, basis, rows[]{ label, value, state }, note },
  quote,
  quoteAttribution,
  quoteImage,
  next{ title, url, image }
}`

export const caseStudiesQuery = `*[_type == "caseStudy" && defined(slug.current)] | order(_createdAt asc){
  title,
  "slug": slug.current,
  summary,
  tags,
  heroImage,
  heroImageAlt,
  facts[]${labelledText},
  "partOf": partOf->slug.current,
  "coverImage": coalesce(
    media[cover == true && defined(image)][0].image,
    media[kind == "image" && defined(image)][0].image
  )
}`

export const caseStudySlugsQuery = `*[_type == "caseStudy" && defined(slug.current)].slug.current`

export const privacyPageQuery = `*[_id == "privacyPage"][0]{
  hero${pageHero},
  lastUpdated,
  body
}`

export const journalPageQuery = `*[_id == "journalPage"][0]{
  hero${pageHero},
  emptyState${sectionIntro}
}`
