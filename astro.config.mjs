// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig, envField } from "astro/config"
import react from "@astrojs/react"
import cloudflare from "@astrojs/cloudflare"

import sanity from "@sanity/astro"
import sitemap from "@astrojs/sitemap"
import { existsSync } from "node:fs"
import { cp } from "node:fs/promises"

// Preview-only case studies never go in the sitemap, even in a review build.
// Their fixtures are local-only (git-ignored), so a clean checkout has none.
// An empty journal is noindex. Keep it out of the sitemap until a post exists,
// without dropping /journal/<slug> once posts are published.
let journalIsPublic = true
try {
  const projectId = process.env.PUBLIC_SANITY_PROJECT_ID ?? "a0grmhhc"
  const dataset = process.env.PUBLIC_SANITY_DATASET ?? "production"
  const query = encodeURIComponent(
    'count(*[_type == "post" && defined(slug.current)])'
  )
  const response = await fetch(
    `https://${projectId}.api.sanity.io/v2026-03-01/data/query/${dataset}?query=${query}`
  )
  if (response.ok) {
    const body = await response.json()
    journalIsPublic = Number(body.result) > 0
  }
} catch {
  journalIsPublic = true
}

const previewPaths =
  process.env.PREVIEW_FIXTURES === "true"
    ? (
        await import("./src/lib/sanity/preview-fixtures.ts").catch(() => ({
          previewCaseStudies: [],
        }))
      ).previewCaseStudies.map(
        (/** @type {{ slug: string }} */ study) => `/work/${study.slug}`
      )
    : []

// Captures for the preview case studies live in preview-media/, outside
// public/, so a normal build can never ship them. A review build copies them
// into the output; a deploy build leaves them out.
/** @returns {import("astro").AstroIntegration} */
const previewMedia = () => ({
  name: "preview-media",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const source = new URL("./preview-media/", import.meta.url)
      if (process.env.PREVIEW_FIXTURES !== "true" || !existsSync(source)) return
      await cp(source, new URL("preview-media/", dir), { recursive: true })
    },
  },
})

// https://astro.build/config
export default defineConfig({
  site: "https://madeleydesignstudio.com",
  // Internal links omit the trailing slash. Emitting `studio.html` (not
  // `studio/index.html`) lets Workers assets serve /studio directly instead of
  // 307-redirecting every click to /studio/.
  trailingSlash: "never",
  build: { format: "file" },
  adapter: cloudflare({ imageService: "compile" }),
  prefetch: {
    prefetchAll: true,
  },
  env: {
    schema: {
      RESEND_API_KEY: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
      // Local review only: adds unpublished case studies from
      // src/lib/sanity/preview-fixtures.ts. Never set it for a deploy build.
      PREVIEW_FIXTURES: envField.boolean({
        context: "server",
        access: "public",
        default: false,
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      // Miniflare writes its local cache here while serving images; watching
      // it makes the dev page reload on every scroll.
      watch: { ignored: ["**/.wrangler/**"] },
    },
    // Pre-bundle these at startup. Found lazily, they trigger a mid-session
    // re-optimise that leaves the dev worker requesting stale chunk hashes.
    optimizeDeps: { include: ["gsap", "gsap/ScrollTrigger"] },
    ssr: { optimizeDeps: { include: ["@sanity/client", "@sanity/image-url"] } },
  },
  integrations: [
    previewMedia(),
    react(),
    sitemap({
      filter: (page) =>
        !page.includes("/admin") &&
        !page.includes("/get-your-software/sent") &&
        !previewPaths.some((path) => page.endsWith(path)) &&
        !/\/404\/?$/.test(page) &&
        (journalIsPublic || !/\/journal$/.test(page)),
    }),
    sanity({
      projectId: process.env.PUBLIC_SANITY_PROJECT_ID ?? "a0grmhhc",
      dataset: process.env.PUBLIC_SANITY_DATASET ?? "production",
      apiVersion: "2026-03-01",
      useCdn: false,
      studioBasePath: "/admin",
    }),
  ],
})
