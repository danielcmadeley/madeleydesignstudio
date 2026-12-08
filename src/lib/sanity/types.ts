import type { Pricing } from "@/lib/pricing"
import type { SanityImageSource } from "@sanity/image-url"
import type { PixelIconName } from "@/lib/pixel-icons"

export type CtaLink = {
  label: string
  url: string
  openInNewTab?: boolean
}

export type SectionIntro = {
  eyebrow?: string
  heading: string
  body?: string
  cta?: CtaLink
}

export type LabelledText = {
  _key?: string
  label: string
  text: string
}

export type Principle = {
  title: string
  body: string
  icon: PixelIconName
}

export type LinkCard = {
  title: string
  body: string
  url: string
  icon: PixelIconName
  /** Label above the title when featured; falls back to the URL. */
  kicker?: string
  /** Link text when featured; falls back to "Explore". */
  cta?: string
}

export type FooterColumn = {
  title: string
  links: CtaLink[]
}

export type HeroSlideContent = {
  id: { current: string }
  verticalLabel: string
  headline: string
  subtext: string
  logoImage: SanityImageSource
  logoImageAlt?: string
  continuationImage: SanityImageSource
  continuationImageAlt?: string
  continuationTagline?: string
  kineticEnding: string
  pillarLabel?: string
  pillarHeading?: string
  pillarBody: string
  pillarPrimaryCta: CtaLink
  pillarSecondaryCta?: CtaLink
}

export type ServiceVisual = "site" | "board" | "components" | "calc" | "chat"

export type ServiceContent = {
  _key?: string
  detailSlug?: string
  detail?: DetailContent
  title: string
  description: string
  tag?: string
  deliverables: string[]
  cta?: CtaLink
  secondaryCta?: CtaLink
  panelColor: string
  visual: ServiceVisual
}

export type DetailContent = {
  audience: string
  exampleTitle: string
  example: LabelledText[]
  steps: LabelledText[]
  image?: SanityImageSource
  imageAlt?: string
  caption?: string
  limitations?: string
  related?: CtaLink
  /** Case study slugs to show as "Work in this area". A tool listed under
   *  its parent study needs only the parent's slug. */
  relatedWork?: string[]
}

export type ProofContent = {
  heading: string
  cta?: CtaLink
  tabs: (LabelledText & { _key?: string })[]
  statNumber: string
  statLabel: string
  statBody: string
  highlightTitle: string
  highlightBody: string
  quote: string
  quoteAttribution: string
}

export type HomePageContent = {
  heroCycleSeconds: number
  heroSlides: HeroSlideContent[]
  toolStrip: string[]
  continuationTagline: string
  kineticLead: string
  pillarsIntro: SectionIntro
  pyramidIntro: SectionIntro
  servicesIntro: SectionIntro
  services: ServiceContent[]
  principles: Principle[]
  forgeIntro: SectionIntro
  forgeSteps: LabelledText[]
  proof: ProofContent
}

export type ProductStatus =
  "in development" | "internal · alpha" | "experiment" | "released"

export type ProductContent = {
  _id: string
  detailSlug?: string
  detail?: DetailContent
  name: string
  status: ProductStatus
  category: string
  summary: string
  now: string
  image: SanityImageSource
  imageAlt?: string
  url?: string
}

export type ProductView = Omit<ProductContent, "image"> & {
  image: string
  detailHref?: string
  imageSrcSet: string
  imageWidth?: number
  imageHeight?: number
  thumb: string
}

export type SiteSettingsContent = {
  siteName: string
  defaultTitle: string
  defaultDescription?: string
  ogImage?: SanityImageSource
  headerCta: CtaLink
  ctaBand: {
    heading: string
    body?: string
    cta: CtaLink
  }
  goDeeper: {
    heading: string
    cards: LinkCard[]
  }
  footer: {
    heading: string
    email: string
    cta: CtaLink
    columns: FooterColumn[]
    tagline: string
    legal?: {
      companyName?: string
      companyNumber?: string
      registeredIn?: string
      registeredOffice?: string
      vatNumber?: string
      privacyLink?: CtaLink
    }
  }
}

export type HeroSlideView = {
  id: string
  verticalLabel: string
  headline: string
  subtext: string
  image: string
  imageSrcSet?: string
  logoWidth?: number
  logoHeight?: number
  hasLocalIllustration: boolean
  flippedImage: string
  flippedImageSrcSet?: string
  flippedImageWidth?: number
  flippedImageHeight?: number
  logoImageAlt: string
  continuationImageAlt: string
  continuationTagline: string
  kineticEnding: string
  pillarLabel: string
  pillarHeading: string
  pillarBody: string
  pillarPrimaryCta: CtaLink
  pillarSecondaryCta?: CtaLink
}

export type PageHeroContent = {
  eyebrow: string
  heading: string
  body?: string
  image?: SanityImageSource
  imageAlt?: string
}

export type WorkItem = {
  title: string
  tag: string
  summary: string
  image: SanityImageSource
  imageAlt?: string
  url: string
}

export type StudioPageContent = {
  hero: PageHeroContent
  servicesIntro: SectionIntro
  processIntro: SectionIntro
  processSteps: LabelledText[]
  workIntro: SectionIntro
  work: WorkItem[]
}

export type ForgePageContent = {
  hero: PageHeroContent
  productsIntro: SectionIntro
  pathIntro: SectionIntro
  pathSteps: LabelledText[]
  labNotesIntro: SectionIntro
}

export type CompanyPageContent = {
  hero: PageHeroContent
  storyIntro: SectionIntro
  story: string[]
  principlesIntro: SectionIntro
  principles: LabelledText[]
  toolkitIntro: SectionIntro
  careers: SectionIntro
}

export type FlowStep = {
  lead?: string
  question: string
  body?: string
}

export type EnquiryFlow = Record<
  | "hello"
  | "name"
  | "company"
  | "type"
  | "size"
  | "extras"
  | "budget"
  | "timing"
  | "brief"
  | "email"
  | "question"
  | "sent",
  FlowStep
> & { briefTips?: string[] }

export type EnquiryPageContent = {
  hero: PageHeroContent
  needs: string[]
  budgets: string[]
  timelines: string[]
  talk: SectionIntro
  nextSteps: LabelledText[]
  flow: EnquiryFlow
  pricing: Pricing
}

export type ForgeProductContent = ProductContent & {
  description?: string
  stack?: string
  nowDetail?: string
}

export type PostCard = {
  title: string
  slug: string
  category: string
  author?: string
  excerpt: string
  publishedAt: string
  featured?: boolean
  image: SanityImageSource
  imageAlt?: string
  readMinutes: number
}

export type PortableBlock = {
  _type: string
  _key: string
  [key: string]: unknown
}

export type PostContent = PostCard & {
  body: PortableBlock[]
}

export type CaseStudyIllustration =
  | "workflow"
  | "compare"
  | "total-per-m2"
  | "frame-loop"
  | "working-shown"
  | "load-chain"
  | "toolkit-map"

export type CaseStudyMedia = {
  kind: "image" | "video"
  image?: SanityImageSource
  videoUrl?: string
  poster?: SanityImageSource
  /** Local preview fixtures only: a static file served from /preview-media. */
  src?: string
  posterSrc?: string
  width?: number
  height?: number
  /** Heading of the narrative section this figure illustrates. */
  section?: string
  /** Use this still as the /work card image. */
  cover?: boolean
  alt?: string
  caption?: string
}

/** A case study as listed on /work. */
export type CaseStudyCard = Pick<
  CaseStudyContent,
  | "title"
  | "slug"
  | "summary"
  | "tags"
  | "heroImage"
  | "heroImageAlt"
  | "facts"
  | "previewOnly"
> & {
  /** Slug of the case study this one is part of. */
  partOf?: string
  /** The cover still, or else the first still, for a study with no hero. */
  coverImage?: SanityImageSource
  /** Local preview fixtures only: a still from /preview-media for the card. */
  thumbSrc?: string
}

export type CaseStudyContent = {
  title: string
  slug: string
  summary: string
  tags?: string[]
  /** For one tool inside a larger product: the case study of the whole. */
  partOf?: { title: string; slug: string }
  /** Optional: without it the page opens text-first on the title. */
  heroImage?: SanityImageSource
  heroImageAlt?: string
  facts?: LabelledText[]
  sections?: {
    heading: string
    paragraphs: string[]
    illustration?: CaseStudyIllustration
  }[]
  /** Screenshots and recordings of the tool. Placed in their section when
   *  `section` matches a heading; the rest follow the narrative. */
  media?: CaseStudyMedia[]
  galleryImage?: SanityImageSource
  galleryImageAlt?: string
  galleryCaption?: string
  report?: {
    eyebrow?: string
    title?: string
    basis?: string
    rows?: { label: string; value: string; state?: "ok" | "pending" | "none" }[]
    note?: string
  }
  quote?: string
  quoteAttribution?: string
  quoteImage?: SanityImageSource
  next?: { title: string; url: string; image?: SanityImageSource }
  /** Set only on local preview fixtures: noindex plus a review banner. */
  previewOnly?: boolean
}

export type PrivacyPageContent = {
  hero: PageHeroContent
  lastUpdated: string
  body: PortableBlock[]
}

export type JournalPageContent = {
  hero: PageHeroContent
  emptyState: SectionIntro
}
