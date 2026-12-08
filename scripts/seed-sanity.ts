import { createClient, type SanityClient } from "@sanity/client"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { heroTaglines } from "../src/lib/sanity/hero-taglines"
import { forgeDetails, studioDetails } from "../src/lib/sanity/detail-copy"
import { detailFields } from "./detail-fields"

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID ?? "a0grmhhc"
const dataset = process.env.PUBLIC_SANITY_DATASET ?? "production"
const token = process.env.SANITY_API_WRITE_TOKEN

if (!token) {
  console.error(
    "Missing SANITY_API_WRITE_TOKEN in .env.\nCreate a token at https://sanity.io/manage → API → Tokens (Editor permissions)."
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2026-03-01",
  useCdn: false,
})

async function uploadImage(
  sanityClient: SanityClient,
  filePath: string,
  filename: string
) {
  const buffer = readFileSync(filePath)
  return sanityClient.assets.upload("image", buffer, { filename })
}

const link = (label: string, url: string, openInNewTab = false) => ({
  _type: "ctaLink",
  label,
  url,
  openInNewTab,
})

const verticals = [
  {
    id: "aec",
    label: "AEC",
    headline: "Design software for people who design buildings.",
    subtext: "We build tailored software systems for the AEC industry.",
    logoFile: "hero-AEC.png",
    continuationFile: "hero-AEC-flipped.png",
    kineticEnding: "design buildings.",
    pillarBody:
      "Tailored systems for the AEC industry — calculation tools, design automation and the data pipelines between them.",
    pillarPrimaryCta: link("Explore AEC software", "/studio/aec-software"),
    pillarSecondaryCta: link("See Struxure", "/forge/struxure"),
  },
  {
    id: "marketing",
    label: "Marketing",
    headline: "Sites for businesses worth showing off.",
    subtext: "We build marketing sites for brands that need to stand out.",
    logoFile: "hero-marketing.png",
    continuationFile: "hero-marketing-flipped.png",
    kineticEnding: "make things.",
    pillarLabel: "Sites",
    pillarHeading: "Websites for people who make things, not websites.",
    pillarBody:
      "Marketing sites for brands that need to stand out — fast, accessible, and shipped with a CMS your team can edit.",
    pillarPrimaryCta: link(
      "Explore marketing sites",
      "/studio/marketing-sites"
    ),
    pillarSecondaryCta: link(
      "How we build sites",
      "/studio/marketing-sites#process"
    ),
  },
  {
    id: "software",
    label: "Software",
    headline: "We build the software you've been working around.",
    subtext:
      "We build custom software for teams for whom off-the-shelf tools have failed.",
    logoFile: "hero-software.png",
    continuationFile: "hero-software-flipped.png",
    kineticEnding: "are tired of workarounds.",
    pillarBody:
      "Custom software for teams the off-the-shelf tools have failed — shaped to how you actually work.",
    pillarPrimaryCta: link(
      "Explore custom software",
      "/studio/software-development"
    ),
    pillarSecondaryCta: link("Get your software", "/get-your-software"),
  },
] as const

const services = [
  {
    id: "marketing-sites",
    title: "Marketing Sites",
    tag: "Most asked for",
    description:
      "Fast, beautiful marketing sites shipped with a CMS, so your team can change the words without calling us.",
    deliverables: ["Astro + Sanity CMS", "Design systems", "SEO & performance"],
    panelColor: "#BA0000",
    visual: "site",
  },
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Custom web, desktop and mobile apps built around how your team actually works — not the other way round.",
    deliverables: [
      "Web, desktop & mobile",
      "APIs & integrations",
      "Offline-first sync",
    ],
    panelColor: "#BA002B",
    visual: "board",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Interfaces designed from real workflows: research, prototypes and design systems your developers can ship.",
    deliverables: ["Workflow research", "Prototypes", "Component libraries"],
    panelColor: "#EE88A8",
    visual: "components",
  },
  {
    id: "aec-software",
    title: "AEC Software",
    description:
      "Calculation, design and data tools for architects and engineers — deterministic, auditable and standards-aware.",
    deliverables: ["Calculation engines", "Design automation", "Reports & QA"],
    panelColor: "#D9849F",
    visual: "calc",
  },
  {
    id: "ai-tools",
    title: "AI Tools",
    tag: "New",
    description:
      "Practical AI grounded in your own documents and data, with guardrails, citations and a human in the loop.",
    deliverables: ["Document retrieval", "Agents & tools", "Evaluation"],
    ctaLabel: "Explore AI tools",
    secondaryCta: link("See AI-Structures", "/forge/ai-structures"),
    panelColor: "#CFB4EC",
    visual: "chat",
  },
] as const

const products = [
  {
    id: "struxure",
    description:
      "Calculation software for structural engineers. One deterministic engine runs the Eurocode checks; AI drafts and explains, but never signs the calc. Every report shows its working.",
    stack: "Rust · TypeScript · Python",
    nowDetail:
      "Timber-beam calculation spec, checked against independent worked examples",
    url: "/work/struxure",
    name: "Struxure",
    status: "in development",
    category: "Calculation software",
    summary:
      "Calculation software for structural engineers: deterministic Eurocode checks and reports you can audit.",
    now: "timber-beam calculation spec",
    file: "product-struxure.png",
    alt: "Pixel-art timber beam on supports beside a calculation sheet",
  },
  {
    id: "okuluz",
    description:
      "Neighbourhood intelligence from UK government open data. Draw your own areas, compare places against your priorities, and get told when the data changes.",
    stack: "TypeScript · Expo · MapLibre · PostGIS",
    nowDetail: "Dataset → map → area → notification vertical slice",
    url: "/forge",
    name: "Okuluz",
    status: "in development",
    category: "Open-data intelligence",
    summary:
      "Neighbourhood intelligence from UK government open data — map layers, area comparisons and alerts when things change.",
    now: "dataset → map → area → alert slice",
    file: "product-okuluz.png",
    alt: "Pixel-art folded map with a magnifying glass",
  },
  {
    id: "madeleydesignos",
    description:
      "The studio's own operating system. A today view, capture on every device and weekly reviews — wired into Obsidian and Linear so planning and doing live in one place.",
    stack: "TypeScript · Effect · desktop & mobile",
    nowDetail: "0.2 alpha — Today cockpit and Obsidian bridge",
    url: "/forge",
    name: "madeleydesignOS",
    status: "internal · alpha",
    category: "Studio operating system",
    summary:
      "The studio's own operating system: a Today view, capture on every device and weekly reviews, wired into Obsidian and Linear.",
    now: "0.2 alpha — Today cockpit",
    file: "product-os.png",
    alt: "Pixel-art desk with a computer, notebook and plant",
  },
  {
    id: "ai-structures",
    description:
      "Retrieval and chat over Eurocode 3, plus experimental steel calculations. It's where we test how AI tools should behave around engineering — before any of it reaches Struxure.",
    stack: "Python · retrieval · Eurocode 3",
    nowDetail: "Research prototype",
    url: "/forge",
    name: "AI-Structures",
    status: "experiment",
    category: "AI research",
    summary:
      "Retrieval and chat over Eurocode 3 plus experimental steel calculations — the test bench for Struxure's AI tools.",
    now: "research prototype",
    file: "product-aistructures.png",
    alt: "Pixel-art robot reading a book beside a steel section",
  },
] as const

// Inner pages (Studio, Forge, Company, Get your software, Journal) and case
// studies live in seed-pages.json. Images are written as { "__file": name }
// and uploaded from scripts/assets here.
async function seedPages() {
  const docs = JSON.parse(
    readFileSync(join("scripts", "seed-pages.json"), "utf8")
  ) as Record<string, unknown>[]
  const uploaded = new Map<string, string>()

  async function resolve(value: unknown): Promise<unknown> {
    if (Array.isArray(value)) return Promise.all(value.map(resolve))
    if (value && typeof value === "object") {
      const record = value as Record<string, unknown>
      if (typeof record.__file === "string") {
        const file = record.__file
        if (!uploaded.has(file)) {
          const asset = await uploadImage(
            client,
            join("scripts", "assets", file),
            file
          )
          uploaded.set(file, asset._id)
        }
        return { _type: "reference", _ref: uploaded.get(file) }
      }
      const entries = await Promise.all(
        Object.entries(record).map(async ([key, v]) => [key, await resolve(v)])
      )
      return Object.fromEntries(entries)
    }
    return value
  }

  for (const doc of docs) {
    await client.createOrReplace(
      (await resolve(doc)) as { _id: string; _type: string }
    )
  }
}

async function main() {
  console.log("Uploading hero images…")

  const heroSlides = []

  for (const vertical of verticals) {
    const logoImage = await uploadImage(
      client,
      join("scripts", "assets", vertical.logoFile),
      vertical.logoFile
    )
    const continuationImage = await uploadImage(
      client,
      join("scripts", "assets", vertical.continuationFile),
      vertical.continuationFile
    )

    heroSlides.push({
      _type: "heroSlide",
      _key: vertical.id,
      id: { _type: "slug", current: vertical.id },
      verticalLabel: vertical.label,
      headline: vertical.headline,
      subtext: vertical.subtext,
      logoImage: {
        _type: "image",
        asset: { _type: "reference", _ref: logoImage._id },
      },
      logoImageAlt: `${vertical.label} logo`,
      continuationImage: {
        _type: "image",
        asset: { _type: "reference", _ref: continuationImage._id },
      },
      continuationImageAlt: `${vertical.label} continuation graphic`,
      kineticEnding: vertical.kineticEnding,
      continuationTagline: heroTaglines[vertical.id],
      pillarLabel: "pillarLabel" in vertical ? vertical.pillarLabel : undefined,
      pillarHeading:
        "pillarHeading" in vertical ? vertical.pillarHeading : undefined,
      pillarBody: vertical.pillarBody,
      pillarPrimaryCta: vertical.pillarPrimaryCta,
      pillarSecondaryCta: vertical.pillarSecondaryCta,
    })
  }

  console.log("Creating site settings…")

  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    siteName: "madeleydesignstudio.",
    defaultTitle: "madeleydesignstudio.",
    defaultDescription:
      "Madeley Design Studio builds tailored software, marketing sites, and AI tools for the AEC industry and beyond. Proud designers of the future.",
    headerCta: {
      _type: "ctaLink",
      label: "get your software",
      url: "/get-your-software",
      openInNewTab: false,
    },
    ctaBand: {
      heading: "Got a workaround that's become the workflow?",
      body: "Tell us what you're working around. We'll tell you honestly whether software is the answer — and what it would take.",
      cta: link("get your software", "/get-your-software"),
    },
    goDeeper: {
      heading: "Go deeper.",
      cards: [
        {
          _key: "studio",
          _type: "linkCard",
          title: "Studio",
          body: "What we build and how a project runs, from first call to handover.",
          url: "/studio",
          icon: "studio-room",
        },
        {
          _key: "forge",
          _type: "linkCard",
          title: "Forge",
          body: "The products and experiments we build for ourselves — honestly labelled.",
          url: "/forge",
          icon: "anvil",
        },
        {
          _key: "journal",
          _type: "linkCard",
          title: "Journal",
          body: "Notes on engineering, software and the tools in between.",
          url: "/journal",
          icon: "blueprint",
        },
        {
          _key: "company",
          _type: "linkCard",
          title: "Company",
          body: "The studio behind the work — who we are and how we think.",
          url: "/company",
          icon: "house",
        },
        {
          _key: "get-your-software",
          _type: "linkCard",
          title: "Get your software",
          body: "Tell us what you're working around. We'll tell you honestly what it would take.",
          url: "/get-your-software",
          icon: "laptop",
        },
      ],
    },
    footer: {
      heading: "Let's build the thing you've been working around.",
      email: "hello@madeleydesignstudio.com",
      cta: link("get your software", "/get-your-software"),
      columns: [
        {
          _key: "studio",
          _type: "footerColumn",
          title: "Studio",
          links: [
            ...services.map((service) => ({
              _key: service.id,
              ...link(service.title, `/studio/${service.id}`),
            })),
            { _key: "work", ...link("Work", "/work") },
          ],
        },
        {
          _key: "forge",
          _type: "footerColumn",
          title: "Forge",
          links: [
            ...products.map((product) => ({
              _key: product.id,
              ...link(product.name, `/forge/${product.id}`),
            })),
            {
              _key: "madeleydesignsui",
              ...link("madeleydesignsUI", "https://ui.madeleydesignstudio.com"),
            },
          ],
        },
        {
          _key: "company",
          _type: "footerColumn",
          title: "Company",
          links: [
            { _key: "about", ...link("About", "/company") },
            { _key: "journal", ...link("Journal", "/journal") },
            {
              _key: "join",
              ...link("Join the team", "/company#careers-heading"),
            },
          ],
        },
        {
          _key: "contact",
          _type: "footerColumn",
          title: "Contact",
          links: [
            {
              _key: "brief",
              ...link("Get your software", "/get-your-software"),
            },
            {
              _key: "call",
              ...link(
                "Book a call",
                "https://cal.com/madeleydesignstudio",
                true
              ),
            },
            {
              _key: "email",
              ...link("Email us", "mailto:hello@madeleydesignstudio.com"),
            },
          ],
        },
      ],
      tagline: "Proud designers of the future.",
    },
  })

  console.log("Uploading Forge products…")

  for (const [index, product] of products.entries()) {
    const image = await uploadImage(
      client,
      join("scripts", "assets", product.file),
      product.file
    )
    await client.createOrReplace({
      _id: `product-${product.id}`,
      ...detailFields(product.id, forgeDetails[product.id]),
      _type: "product",
      name: product.name,
      order: index + 1,
      status: product.status,
      category: product.category,
      summary: product.summary,
      now: product.now,
      description: product.description,
      stack: product.stack,
      nowDetail: product.nowDetail,
      image: { _type: "image", asset: { _type: "reference", _ref: image._id } },
      imageAlt: product.alt,
      url: product.url,
    })
  }

  console.log("Creating home page…")

  await client.createOrReplace({
    _id: "homePage",
    _type: "homePage",
    heroCycleSeconds: 6,
    heroSlides,
    toolStrip: [
      "Eurocodes",
      "Rust",
      "TypeScript",
      "React",
      "Astro",
      "Sanity",
      "Cloudflare",
      "Python",
    ],
    continuationTagline: "Software that fits how your team actually works.",
    kineticLead: "Software for people who",
    pillarsIntro: {
      _type: "sectionIntro",
      heading: "One studio. Three ways in.",
      body: "Most of our work starts with one of three conversations. Pick the one that sounds like you.",
    },
    pyramidIntro: {
      _type: "sectionIntro",
      eyebrow: "How it fits together",
      heading: "Structures, Sites and Software sit on two foundations.",
      body: "The Forge, where we test ideas, and the Studio — the people behind every project.",
    },
    servicesIntro: {
      _type: "sectionIntro",
      eyebrow: "What we build",
      heading: "Five disciplines. One team.",
      body: "Most projects use two or three of them — and every one is shipped by the people you talk to on the first call.",
      cta: link("How a project runs", "/studio#process"),
    },
    services: services.map((service) => ({
      _type: "service",
      _key: service.id,
      ...detailFields(service.id, studioDetails[service.id]),
      title: service.title,
      tag: "tag" in service ? service.tag : undefined,
      description: service.description,
      deliverables: [...service.deliverables],
      cta: link(
        "ctaLabel" in service ? service.ctaLabel : "Explore",
        `/studio/${service.id}`
      ),
      secondaryCta:
        "secondaryCta" in service ? service.secondaryCta : undefined,
      panelColor: service.panelColor,
      visual: service.visual,
    })),
    principles: [
      {
        _key: "people",
        _type: "principle",
        title: "Built by the people you talk to",
        body: "No account managers, no hand-offs to strangers.",
        icon: "hardhat",
      },
      {
        _key: "handover",
        _type: "principle",
        title: "Documented hand-over",
        body: "Your code, your data, and a README that is true.",
        icon: "blueprint",
      },
      {
        _key: "deterministic",
        _type: "principle",
        title: "Deterministic where it matters",
        body: "Engineering results come from tested code, never a model.",
        icon: "ibeam",
      },
      {
        _key: "small",
        _type: "principle",
        title: "Small on purpose",
        body: "A short client list, so each project gets proper attention.",
        icon: "compass",
      },
    ],
    forgeIntro: {
      _type: "sectionIntro",
      eyebrow: "The Forge · Studio R&D",
      heading: "The Forge",
      body: "Where ideas get tested before they become products. Some become tools in the studio, some stay sketches — all of it sharpens the work we do for clients.",
      cta: link("See everything in the Forge", "/forge"),
    },
    forgeSteps: [
      ["Sketch", "An idea, a spike, a page of notes."],
      ["Prototype", "Something that runs on real data."],
      ["Studio tool", "We use it ourselves, every day."],
      ["Product", "Hardened, documented, supported."],
    ].map(([label, text]) => ({
      _key: label.toLowerCase().replace(" ", "-"),
      _type: "labelledText",
      label,
      text,
    })),
    proof: {
      heading: "See it at work.",
      cta: link("See everything in the Forge", "/forge"),
      tabs: [
        ["AEC", "Calculation & design tools"],
        ["Sites", "Marketing sites"],
        ["Software", "Custom apps"],
        ["AI tools", "Grounded assistants"],
      ].map(([label, text]) => ({
        _key: label.toLowerCase().replace(" ", "-"),
        _type: "labelledText",
        label,
        text,
      })),
      statNumber: "2",
      statLabel: "worked examples · per check",
      statBody: "Independent worked examples before any check ships.",
      highlightTitle: "Struxure",
      highlightBody:
        "Struxure is building calculation software engineers can audit — starting with a Eurocode 5 timber beam.",
      quote: "AI can draft the calculation. It never signs it.",
      quoteAttribution: "Studio principle · Struxure",
    },
  })

  console.log("Creating inner pages and case studies…")
  await seedPages()

  console.log("Done. Open /admin to review and edit your content.")
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
