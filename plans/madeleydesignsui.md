# madeleydesignsUI — research and plan

Draft, 7 December 2026. An open-source component library from the studio, in
our own design system, to show the industry how we build. Figma prototype
first, then the site.

## 1. ObsidianUI, route by route

ObsidianUI (obsidianui.dev) is a one-person, MIT-licensed React library:
13 documented components plus supporting primitives, Next.js + Tailwind,
animation with Motion, GSAP, canvas or WebGL. Neutral greys, Inter/Geist,
rounded cards, a black pill button, a dark mode.

| Route | What it is |
|---|---|
| `/` | Hero ("Design less. Ship better."), sponsor pill, "New component every week" badge, search with ⌘/, featured components in large preview cards, giant faded wordmark in the background |
| `/components` | Catalogue: hero with a collage of live previews in fake file windows (`dashboard-shell.tsx`), then "Components worth a closer look" grid |
| `/docs/installation`, `/docs/install-tailwind`, `/docs/add-utilities`, `/docs/cli` | Getting started. CLI page explains the shadcn registry namespace (`@obsidian`) and shadcn MCP |
| `/docs/{component}` | 13 pages (active-sessions, art-gallery, discover-button, draggable-marquee, flip-text, hover-img, parallax-slider, split-showcase, status-bars, text-stream, v-prism, analytics-dashboard, dashboard-shell). Layout: left sidebar nav (blue "new" dots), breadcrumb, title + "Copy page" menu, preview/code tabs with replay, CLI install tabs (npm/pnpm/bun/yarn), manual install steps (1 dependencies, 2 copy source), full code, props table, "On this page" rail |
| `/prompts`, `/prompts/{slug}` | Copy-ready prompts for coding agents to recreate an effect |
| `/templates`, `/project-one` | One landing-page template, separate repo, live preview + video |
| `/sponsors`, `/terms` | Monthly tiers (Gold $100, Diamond $200), Vercel + WinFloat platform partners |
| `/developers`, `/api`, `/authentication`, `/mcp` | Developer portal: read-only HTTP API, OpenAPI spec, local stdio MCP server |
| `/r/registry.json`, `/r/{name}.json` | shadcn-compatible registry: each item lists dependencies and every file's content and install target |
| `/llms.txt`, `/llms-full.txt`, `/agent-instructions.md`, `*.md`, `Accept: text/markdown` | Every page available as Markdown for agents |

**What it does well**
- Install is one command: `npx shadcn@latest add <url>`. The registry is the product; the site is the shop window.
- Agent-first: llms.txt, Markdown for every page, agent instructions, MCP. This is now table stakes.
- Every doc page has the same anatomy (preview → install → code → props).
- Live previews do the selling; copy is short.

**Where it's weak (our opening)**
- Generic look: grey, Inter, rounded cards. It could be anyone's.
- Mostly showpieces (galleries, marquees, text effects) with no clear use.
- No point of view, no domain, no accessibility or reduced-motion story on the surface.
- Thin: 13 components, sponsorship ask on the front page.

## 2. The landscape

**Animation and marketing effects**

| Library | Stack | Model | What to learn |
|---|---|---|---|
| Magic UI | React, Tailwind, Motion | Free + Pro templates | Breadth; bento grids, marquees; shadcn CLI |
| Aceternity UI | React, Tailwind, Motion, WebGL | Free + Pro blocks | Drama; `@aceternity/x` registry namespace |
| React Bits | React (JS/TS × CSS/Tailwind) | Free, MIT | Every component in 4 variants; a props playground on each page |
| Motion Primitives | React, Motion | Free | Restraint; primitives, not showpieces |
| Cult UI | shadcn, Motion | Free + Pro | Curated, AI-focused blocks |
| Animate UI | shadcn, Motion | Free | Animated primitives + animated icons |
| SmoothUI | shadcn, Motion/CSS | Free, MIT | Reduced motion respected by default |

**Application building blocks**

| Library | What to learn |
|---|---|
| Dice UI | Accessible complex primitives (sortable, kanban, file upload, tags) |
| Origin UI | Huge range of inputs, date pickers, tables |
| 21st.dev | Community registry/marketplace; a place to list ours |
| Shadcnblocks | Marketing + app blocks at scale (now maintains Kibo UI) |
| ReUI | Data tables, filters, dashboard patterns |

**GSAP and Motion inspiration**
- GSAP is now entirely free, including every former Club plugin (SplitText, MorphSVG, ScrollSmoother, DrawSVG, Flip, Inertia), all in one `gsap` package since 3.15. Use `@gsap/react` and `useGSAP` for cleanup, client-only.
- Osmo Supply: paid GSAP vault (page transitions, text reveals, Webflow cloneables); the quality bar for GSAP craft. Codrops demos with GSAP and Osmo show SplitText and MorphSVG at their best.
- Annnimate: paid GSAP components for React/Vue/HTML; a reminder that GSAP core costs ~50 KB, so share it across components.
- Motion (motion.dev): the default for React UI transitions (layout, presence, gestures). ~40 KB+; use `LazyMotion` / `m` to trim.
- shadcn registry directory (ui.shadcn.com/docs/directory): where namespaced registries get listed. Getting `@madeleydesigns` in there is the legitimacy step.

## 3. Our position

**"Components for software that does real work."** Everyone else ships
effects for landing pages. We build engineering tools, AEC software and
working sites, so our library should carry that: interface details for
dashboards, calculators, drawings registers and enquiry flows, plus the
handful of signature motion pieces that make our own site feel like ours.

Principles, taken from DESIGN.md:
1. **Our look by default, retheme in one file.** Cream sheet, ruled cells,
   studio red, Gabarito + JetBrains Mono. Ship as CSS variables mapped to
   shadcn's tokens, so `--primary`, `--border` and `--radius` retheme it.
2. **Motion with a job.** Every animation explains a state change. Every
   component honours `prefers-reduced-motion` and documents what it does
   without motion.
3. **Accessible first.** Keyboard, focus, ARIA documented on each page.
4. **Agent-ready from day one.** Registry JSON, llms.txt, Markdown pages,
   listed in the shadcn directory.
5. **Small.** Motion or GSAP only where needed; say the cost on each page.

## 4. Proposed v1 catalogue (16)

**Motion** (GSAP or Motion, all with reduced-motion fallbacks)
1. Pixel Wipe: page/section transition in red tiles (from our Remotion trailer)
2. Ruled Reveal: hairlines draw across, then cells fill (ScrollTrigger)
3. Split Statement: headline revealed line by line (SplitText)
4. Rivet Grid: hairline grid whose 7px rivets track the cursor
5. Stepped Strip: red pixel strip that builds on scroll
6. Number Ticker (mono): counts to a value, tabular figures

**Interface**
7. Ruled Cells: equal cells with shared hairlines, responsive
8. Pipeline: Shape → Build → Support step track (from get-your-software)
9. Receipt Panel: live summary with editable rows (from the enquiry flow)
10. Conversational Form: one question per screen
11. Currency Switch: GBP/USD/EUR segmented control with locale detection
12. Status Pill and Tag: forge-black pill, released/beta/archived
13. Code Panel: forge-black code with copy and file tabs

**Engineering**
14. Drawing Register: revisions table with status and issue dates
15. Calc Readout: input → result with units and a check (pass/fail)
16. Measure Ruler: scale bar and dimension lines for drawings and maps

## 5. Site map

`ui.madeleydesignstudio.com` (or `/ui` on the main site; subdomain keeps the
registry URLs short and the site separate).

- `/`: statement, install command, featured previews, principles, "Built by madeleydesignstudio" CTA
- `/components`: catalogue in ruled cells, filter by Motion / Interface / Engineering
- `/docs/introduction`, `/docs/installation` (Astro, Next.js, Vite), `/docs/theming`, `/docs/cli`, `/docs/agents`
- `/docs/{component}`: preview (with replay + reduced-motion toggle) → install (bun/npm/pnpm/yarn) → usage → props → accessibility → motion notes → source
- `/blocks`: assembled sections (hero, pricing, enquiry, dashboard)
- `/r/registry.json`, `/r/{name}.json`, `/llms.txt`, `*.md`
- No sponsors page. The CTA is "Need it built? Get your software."

## 5b. Design refinements (v2, 7 Dec)

- **Dark mode ("Forge"):** two-square theme switch in the header; follows
  the system setting until chosen. Mapping: cream canvas → `#2a2523`, sand
  cell → `#353535`, ink text → cream, mute text → cream 62%, hairline →
  cream 14%, code panel → `#1d1917`. Red text becomes coral (`#e45151`) at
  18px+ and peach below, for contrast; red fills stay studio red.
- **Installation** is numbered steps (set up shadcn, add the registry, add
  the theme, add a component) with a Next.js / Astro / Vite switch.
- **Every docs page** ends with "Edit this page on GitHub", the last updated
  date and previous/next cells; the sidebar has a collapse control.
- **Closing card** carries the oversized `madeleydesignsUI.` wordmark.

## 5c. Design refinements (v3, 7 Dec)

- **Blocks** (`/blocks`): four whole sections, each in a sand stage over a
  meta row (name, one line, the components it uses as tags, install command,
  View code / Open preview): Ruled hero, Pipeline pricing, Conversational
  enquiry, Project register. Filter chips by kind.
- **Search (⌘K)**: one palette over a dimmed page. Scopes All / Components /
  Docs / Blocks; results grouped Components, Docs (headings), Actions (copy
  install command, open in Claude). Match in red; selected row sand with a
  red left rule; key hints written as words (Up, Down, Enter, Tab, Esc).
- **Mobile docs**: sticky bar with the section menu and "On this page";
  previews adapt (Pipeline turns vertical below 640px); props become stacked
  cards; long commands scroll under a fade; previous/next stack.
- **Mobile menu**: search first, four sections large, the docs tree under the
  open one, theme as Light / Dark / System, Get your software pinned at the
  bottom.

## 5d. Details pass (v4, 7 Dec)

- **Dark** versions of Blocks and Search; **mobile Components** is one
  featured preview, then a grouped list (Motion / Interface / Engineering)
  with status pills only when not released.
- **Details board** in Figma is the build reference:
  - Type: Display 84/0.95, H1 60/1.0, H2 32/1.1 (Bold, -3/-3/-2%), H3 26/1.2
    Medium, Lead 19/1.6, Body 16/1.55, Small 14/1.5. Mono for data only.
  - Spacing 4, 8, 12, 16, 24, 32, 40, 60 (page gutter), 96. Radius 0 cells,
    3 tags, 4 buttons and panels, full for pills.
  - Motion: hover/press 150 ms, rule draw 400 ms, split lines 600 ms with
    80 ms stagger, pixel wipe 700 ms in 8 steps, ticker 1200 ms; reduced
    motion jumps to the final state.
  - Focus: 2px ink ring with a 2px gap (cream on red and dark),
    `:focus-visible` only. Breakpoints 640, 768, 1024, 1280, 1440.
  - States table for buttons, link, tab, sidebar item, filter chip, Copy,
    reduced-motion switch and theme switch. Primary hover is red deep
    `#9e0000`, pressed `#850000`; disabled is 40% opacity.
  - Overlays: Copy page menu (copy as Markdown, view as Markdown, open in
    Claude, open in ChatGPT), search empty state with "Ask for it on
    GitHub", toast only when copying from search or a menu.
- **Consistency fixes:** Pipeline steps are done = red outline, current =
  solid red with a bold red title, next = peach outline, everywhere. One
  Pipeline API on desktop and mobile (`current`, `orientation`, `animate`,
  `onStepClick`; vertical below 768px). Number Ticker preview redrawn as
  three frames settling on the value. "Copy page" is the same split button
  on every docs page. The header keeps the studio's lowercase
  "get your software".

## 6. Build notes

**Decided 7 Dec:** host at `ui.madeleydesignstudio.com`; docs site in
Next.js; first six are Pipeline, Receipt Panel, Currency Switch, Pixel Wipe,
Ruled Reveal and Drawing Register. Refine the Figma design before building.

- Source of truth: a `registry.json` built with `shadcn build`; components as React + Tailwind v4 so they install anywhere shadcn does.
- Docs site: Next.js (App Router) on Cloudflare, with the registry served from `/r/`.
- Licence: MIT. Fonts load from Fontsource; no bundled third-party media.
- Launch: list in the shadcn directory and 21st.dev; announce with the Remotion pixel-wipe trailer.

## Sources

- https://www.obsidianui.dev (llms.txt, /r/registry.json, Markdown pages)
- https://ui.shadcn.com/docs/directory
- https://www.osmo.supply
- https://tympanus.net/codrops/2025/05/14/from-splittext-to-morphsvg-5-creative-demos-using-free-gsap-plugins/
- https://www.pkgpulse.com/guides/best-react-animation-libraries-2026
- https://tailkits.com/components/annnimate/
- https://www.shadcn.io/template/ibelick-motion-primitives
- https://dev.to/educalvolpz/ive-been-building-an-animation-library-for-years-heres-smoothui-2mi2
