// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig, envField } from "astro/config"
import react from "@astrojs/react"
import cloudflare from "@astrojs/cloudflare"

import sanity from "@sanity/astro"
import sitemap from "@astrojs/sitemap"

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
    react(),
    sitemap({
      filter: (page) =>
        !page.includes("/admin") &&
        !page.includes("/get-your-software/sent") &&
        !/\/404\/?$/.test(page),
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
