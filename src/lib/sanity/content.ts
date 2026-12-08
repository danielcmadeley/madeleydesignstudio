import { PREVIEW_FIXTURES } from "astro:env/server"
import { sanityClient } from "sanity:client"
import { forgeEntries } from "@/lib/sanity/details"
import { replacementHeroArt } from "@/lib/sanity/hero-art"
import { defaultHeroTagline } from "@/lib/sanity/hero-taglines"
import { imageDimensions, imageSrcSet, imageUrl } from "@/lib/sanity/image"
import {
  caseStudyQuery,
  caseStudiesQuery,
  caseStudySlugsQuery,
  companyPageQuery,
  enquiryPageQuery,
  forgePageQuery,
  forgeProductsQuery,
  homePageQuery,
  journalPageQuery,
  privacyPageQuery,
  postQuery,
  postSlugsQuery,
  postsQuery,
  productsQuery,
  siteSettingsQuery,
  studioPageQuery,
} from "@/lib/sanity/queries"
import type {
  CaseStudyCard,
  CaseStudyContent,
  CompanyPageContent,
  EnquiryPageContent,
  ForgePageContent,
  ForgeProductContent,
  HeroSlideView,
  HomePageContent,
  JournalPageContent,
  PrivacyPageContent,
  PostCard,
  PostContent,
  ProductContent,
  ProductView,
  SiteSettingsContent,
  StudioPageContent,
} from "@/lib/sanity/types"

const SEED_HINT =
  "Run `bun run seed:sanity` after adding SANITY_API_WRITE_TOKEN to .env."

export async function getSiteSettings(): Promise<SiteSettingsContent> {
  const settings = await sanityClient.fetch<SiteSettingsContent | null>(
    siteSettingsQuery
  )

  if (!settings) {
    throw new Error(`Site settings not found in Sanity. ${SEED_HINT}`)
  }
  if (!settings.goDeeper || !settings.footer || !settings.ctaBand) {
    throw new Error(
      `Site settings are missing the Go deeper band or footer. ${SEED_HINT}`
    )
  }

  return settings
}

export async function getHomePage(): Promise<HomePageContent> {
  const page = await sanityClient.fetch<HomePageContent | null>(homePageQuery)

  if (!page) {
    throw new Error(`Home page content not found in Sanity. ${SEED_HINT}`)
  }
  if (!page.pillarsIntro || !page.servicesIntro || !page.proof) {
    throw new Error(
      `Home page content predates the redesign (missing section copy). ${SEED_HINT}`
    )
  }

  return page
}

async function getSingleton<T>(query: string, label: string): Promise<T> {
  const page = await sanityClient.fetch<T | null>(query)
  if (!page) {
    throw new Error(`${label} content not found in Sanity. ${SEED_HINT}`)
  }
  return page
}

export const getStudioPage = () =>
  getSingleton<StudioPageContent>(studioPageQuery, "Studio page")
export const getForgePage = () =>
  getSingleton<ForgePageContent>(forgePageQuery, "Forge page")
export const getCompanyPage = () =>
  getSingleton<CompanyPageContent>(companyPageQuery, "Company page")
export const getEnquiryPage = () =>
  getSingleton<EnquiryPageContent>(enquiryPageQuery, "Get your software page")

// Optional: /privacy is only built once this document is published.
export const findPrivacyPage = () =>
  sanityClient.fetch<PrivacyPageContent | null>(privacyPageQuery)
export const getJournalPage = () =>
  getSingleton<JournalPageContent>(journalPageQuery, "Journal page")

export async function getForgeProducts(): Promise<ForgeProductContent[]> {
  return sanityClient.fetch<ForgeProductContent[]>(forgeProductsQuery)
}

export async function getPosts(): Promise<PostCard[]> {
  return (await sanityClient.fetch<PostCard[]>(postsQuery)) ?? []
}

export async function getPost(slug: string): Promise<PostContent | null> {
  return sanityClient.fetch<PostContent | null>(postQuery, { slug })
}

export async function getPostSlugs(): Promise<string[]> {
  return (await sanityClient.fetch<string[]>(postSlugsQuery)) ?? []
}

// Unpublished fixtures join the published case studies only when the
// PREVIEW_FIXTURES flag is set for a local review build. Sanity wins on a clash.
// The fixtures file is local-only (git-ignored): unapproved copy never enters
// the public repo, and a clean checkout simply has none.
const fixtureModules = import.meta.glob<{
  previewCaseStudies: CaseStudyContent[]
}>("./preview-fixtures.ts", { eager: true })
const previewCaseStudies =
  Object.values(fixtureModules)[0]?.previewCaseStudies ?? []
const previewFixtures = () => (PREVIEW_FIXTURES ? previewCaseStudies : [])

export async function getCaseStudy(
  slug: string
): Promise<CaseStudyContent | null> {
  const published = await sanityClient.fetch<CaseStudyContent | null>(
    caseStudyQuery,
    { slug }
  )
  return (
    published ?? previewFixtures().find((study) => study.slug === slug) ?? null
  )
}

// Published studies first, then preview fixtures in their file order. A
// fixture's card uses its cover still, or else its first still.
export async function getCaseStudies(): Promise<CaseStudyCard[]> {
  const published =
    (await sanityClient.fetch<CaseStudyCard[]>(caseStudiesQuery)) ?? []
  const taken = new Set(published.map((study) => study.slug))
  const preview = previewFixtures()
    .filter((study) => !taken.has(study.slug))
    .map(({ title, slug, summary, tags, facts, previewOnly, media }) => ({
      title,
      slug,
      summary,
      tags,
      facts,
      previewOnly,
      thumbSrc:
        media?.find((item) => item.cover && item.src)?.src ??
        media?.find((item) => item.kind === "image" && item.src)?.src ??
        media?.find((item) => item.posterSrc)?.posterSrc,
    }))
  return readingOrder([...published, ...preview])
}

export async function getCaseStudySlugs(): Promise<string[]> {
  const published =
    (await sanityClient.fetch<string[]>(caseStudySlugsQuery)) ?? []
  const preview = previewFixtures().map((study) => study.slug)
  return [...new Set([...published, ...preview])]
}

export async function getProducts(): Promise<ProductContent[]> {
  const products = await sanityClient.fetch<ProductContent[]>(productsQuery)

  if (!products?.length) {
    throw new Error(`No Forge products found in Sanity. ${SEED_HINT}`)
  }

  return products
}

// Hero art (logo + continuation) starts small but the logo is scrolled out to
// the full viewport width, so its srcset covers both the thumbnail and the
// expanded panel. Continuations always span the viewport.
// Pixel art smears under heavy lossy compression,
// so these use a higher quality than the default.
const HERO_ART_WIDTHS = [640, 960, 1280, 1920, 2560]
const HERO_ART_QUALITY = 92
// Product art sits in ~400px cards; 96px thumbnails in the hero card.
const PRODUCT_WIDTHS = [320, 480, 800]

export function toHeroSlides(page: HomePageContent): Promise<HeroSlideView[]> {
  return Promise.all(
    page.heroSlides.map(async (slide) => {
      const logoUrl = imageUrl(slide.logoImage, 200, HERO_ART_QUALITY)
      const continuationUrl = imageUrl(
        slide.continuationImage,
        1280,
        HERO_ART_QUALITY
      )
      const [logoArt, continuationArt] = await Promise.all([
        replacementHeroArt(logoUrl),
        replacementHeroArt(continuationUrl),
      ])
      const logoDimensions = logoArt ?? imageDimensions(slide.logoImage)
      const flippedDimensions =
        continuationArt ?? imageDimensions(slide.continuationImage)

      return {
        id: slide.id.current,
        verticalLabel: slide.verticalLabel,
        headline: slide.headline,
        subtext: slide.subtext,
        image: logoArt?.src ?? logoUrl,
        imageSrcSet: logoArt
          ? logoArt.srcSet
          : imageSrcSet(
              slide.logoImage,
              [200, 400, ...HERO_ART_WIDTHS],
              HERO_ART_QUALITY
            ),
        logoWidth: logoDimensions?.width,
        logoHeight: logoDimensions?.height,
        hasLocalIllustration: Boolean(logoArt),
        flippedImage: continuationArt?.src ?? continuationUrl,
        flippedImageSrcSet: continuationArt
          ? continuationArt.srcSet
          : imageSrcSet(
              slide.continuationImage,
              HERO_ART_WIDTHS,
              HERO_ART_QUALITY
            ),
        flippedImageWidth: flippedDimensions?.width,
        flippedImageHeight: flippedDimensions?.height,
        logoImageAlt: logoArt
          ? (logoArt.alt ?? "")
          : (slide.logoImageAlt ?? `${slide.verticalLabel} logo`),
        continuationImageAlt: continuationArt?.alt
          ? continuationArt.alt
          : (slide.continuationImageAlt ??
            `${slide.verticalLabel} continuation graphic`),
        continuationTagline:
          slide.continuationTagline?.trim() ||
          defaultHeroTagline(slide.id.current) ||
          page.continuationTagline,
        kineticEnding: slide.kineticEnding,
        pillarLabel: slide.pillarLabel ?? slide.verticalLabel,
        pillarHeading: slide.pillarHeading ?? slide.headline,
        pillarBody: slide.pillarBody,
        pillarPrimaryCta: slide.pillarPrimaryCta,
        pillarSecondaryCta: slide.pillarSecondaryCta,
      }
    })
  )
}

export function toProductViews(products: ProductContent[]): ProductView[] {
  const detailLinks = new Map(
    forgeEntries(products).map(({ item, slug }) => [item._id, `/forge/${slug}`])
  )
  return products.map((product) => {
    const dimensions = imageDimensions(product.image)

    return {
      ...product,
      detailHref: detailLinks.get(product._id),
      image: imageUrl(product.image, 800),
      imageSrcSet: imageSrcSet(product.image, PRODUCT_WIDTHS),
      imageWidth: dimensions?.width,
      imageHeight: dimensions?.height,
      thumb: imageUrl(product.image, 192),
      imageAlt: product.imageAlt ?? "",
    }
  })
}

// The order of /work and of a study's Previous and Next: each study, then
// the tools that are part of it, so a toolkit reads as one run of pages.
function readingOrder(studies: CaseStudyCard[]): CaseStudyCard[] {
  const slugs = new Set(studies.map((study) => study.slug))
  return studies
    .filter((study) => !study.partOf || !slugs.has(study.partOf))
    .flatMap((study) => [
      study,
      ...studies.filter((part) => part.partOf === study.slug),
    ])
}
