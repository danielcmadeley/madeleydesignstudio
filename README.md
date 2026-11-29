# Madeley Design Studio

The website for **[Madeley Design Studio](https://madeleydesignstudio.com)**, a practice building software, sites and custom tools for the architecture, engineering and construction industry.

Pages are prerendered by **Astro** with **React** islands and served from **Cloudflare Workers**. Copy and images come from **Sanity**, whose Studio is mounted at `/admin`. Enquiries from `/get-your-software` are validated on a single server route, rendered with **React Email** and sent through **Resend**.

## Stack

| | |
| --- | --- |
| Framework | Astro 6, React 19 islands, Tailwind CSS 4, shadcn/ui |
| Content | Sanity (GROQ queries, typed view models, Studio at `/admin`) |
| Email | React Email + Resend |
| Hosting | Cloudflare Workers (static assets, one server route) |
| Motion | GSAP |

## Develop

Bun is the package manager.

```sh
bun install
bun run dev          # http://localhost:4321
bun run typecheck    # astro check
bun run lint
bun run build && bun run preview
bun run seed:sanity  # seed content (needs SANITY_API_WRITE_TOKEN)
bunx wrangler deploy
```

`RESEND_API_KEY` is a server secret declared in `astro.config.mjs`.

## Structure

```
src/pages/            Home, studio, company, forge, get-your-software, and the enquiry API route
src/lib/sanity/       Queries, fetch wrappers and view-model transforms
src/components/       Landing-page sections, shared UI and site-wide pieces
src/emails/           The enquiry email
sanity/               Schemas and Studio structure
```

To add a content field: schema → query → type → transform → component.

---

Built by [Daniel Madeley](https://github.com/danielcmadeley) · [danielcmadeley.com](https://danielcmadeley.com)
