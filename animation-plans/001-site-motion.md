# Site motion pass — implementation brief for GPT-6.2 Sol

**Status:** Implemented · **Baseline:** `21ca934` (working tree inspected) · **Priority:** high  
**Outcome:** Keep the expanding hero, travelling signals and stepped pixel art recognizable. Give the reader control of the hero, make scrolling track their input, and let the graphics come to rest when the reader moves on.

## 1. Establish the baseline

Use `bun run dev` with the project's Sanity content. Record the same three sequences before and after: slowly expand and reverse the home hero; scroll from the kinetic statement to the blocks and leave the page idle; tab through a Studio project and into the enquiry form. Record viewport, browser, refresh rate and CPU setting. Use Chrome Performance's Frames and Main tracks to distinguish script, layout and paint. The issues below are source findings; no frame-rate measurement has been taken yet.

## 2. Make the hero track the scroll (highest priority)

`src/components/landing-page/hero-grid.astro:223–325` reads `main.getBoundingClientRect()` in `expanded()` and writes `top`, `left`, `width` and `height` to the panel in `applyFrame()`. It also queries and resizes logos on each update. `hero-aec-panel.astro` advertises those layout properties with `will-change`. The pin is a signature moment: keep the grid-to-full-screen composition and native scroll reversal.

- Measure the untransformed grid cell, pinned origin, bottom row and viewport at setup and ScrollTrigger refresh. Cache slide nodes and intrinsic logo ratios. Calculate the viewport endpoint in pinned coordinates, accounting for the fixed header. Never measure the currently transformed panel to infer its starting rectangle.
- Give the moving sand background its own layer. Map its starting rectangle to its end rectangle with translation and scale from the top-left. Move the other cells by translation as today. Keep text and hairlines unscaled; give the active logo a separate, uniformly scaled layer anchored bottom-right. Match both existing endpoints, including the logo's initial `object-contain` sizing. Do not stretch the whole panel and its children together.
- Drive transforms directly from `self.progress`, with no easing or catch-up tween. Keep the CSS-only frame at progress zero, the `0.05` full-width `sizes` threshold, lazy decoding and support for a pending logo. Remove obsolete layout `will-change` hints.
- **Pass:** stop at 0%, halfway and 100%, then reverse and resize at halfway. No seam across the grid, distorted type, stretched logo, stale pin space or jump at zero. A recording contains no repeated geometry reads or layout-property writes from `applyFrame` during steady scrolling.

## 3. Let the reader control the hero

`goToSlide()` in `hero-grid.astro:87–148` kills the running timeline, restores the last committed slide, waits for image decode, then starts a 600 ms crossfade. Rapid requests can visibly snap back. `hero-top-left.astro:45` changes the active indicator's width and height, moving neighboring targets.

- Keep the request token and the outgoing content while the requested logo loads. On a new selection, stop the prior fade at its current opacities; retarget all visible layers from there. Use a 200 ms `power3.out` opacity transition for manual changes. Commit the winning index once; keep the headline, supporting copy, logo, continuation, indicator and `hero:slide` event in sync. Requesting the outgoing slide mid-fade must restore it fully.
- Give indicator buttons fixed hit areas (at least 24 × 24 CSS px); animate a decorative mark inside each, never the button's dimensions. Show a clear keyboard focus ring. Expose only the current slide's text to assistive technology.
- Retain the CMS cycle interval. Provide a labelled pause/play button when multiple slides rotate. Stop rotation on keyboard focus or manual selection until explicitly restarted; suspend timers when the hero is offscreen or the document hidden. Reduced motion starts static and manual switches take effect without a fade. Keep the independent Featured Designs controls independent.
- **Pass:** select A → B → C → A faster than the fade on a throttled network, then scroll while decoding. The last selection wins without a blank frame or an obsolete event. Tabbing, touching and pausing work without chasing moving targets. Verify one-slide content too.

## 4. Stop spending frames on unseen graphics

- **Bouncing pixels:** `src/components/landing-page/hero-bottom-right.astro:269–379` writes width and height inside `applyTransform()`, advances by `body.x += body.vx` per callback and schedules the next frame unconditionally. Write dimensions only in `layout()`. Advance physics on a fixed 1/60-second simulation step using rAF timestamps, with at most three catch-up steps per frame; interpolate display positions for high-refresh screens. Keep the existing collision rules. Run only while the arena intersects, the document is visible and motion is allowed. Reset the clock on resume rather than simulating elapsed background time.
- **Kinetic statement:** in `src/components/landing-page/kinetic-statement.astro:343–570`, reuse the section observer to attach/detach the floor ticker, pause tool bobbing, and cancel ambient packet scheduling outside the visible scene. Only run effects whose artwork is rendered at the current breakpoint. Track delayed swaps and timelines created in event/completion callbacks explicitly. On suspension, settle text to the latest slide and cancel stale swaps; on re-entry, resume without replaying the intro or emitting a burst of packets.
- **Other routes:** `idleLoops()` in `src/scripts/motion.ts:215–262` starts perpetual bob, float, swing and anvil effects. Pause/resume those timelines by illustration visibility and document visibility. Preserve `steps(3)` for pixel bobs and `steps(4)` for the one-shot pixel edges: the discrete steps are intentional artwork.
- **Pass:** compare pixel travel over the same elapsed time at 60 and 120 Hz where available. Leave the hero and kinetic section behind, then background and restore the tab. No callbacks from the hidden pixel simulation, no offscreen packet scheduling and no teleport or duplicate loop on return.

## 5. Keep motion optional throughout a visit

`src/layouts/main.astro:69` opts in before paint and has a three-second fail-open timer. `src/styles/global.css:162–180` hides entrance content under `.motion`; shortening CSS durations cannot stop GSAP, cancel a pin or remove a hover translation. `src/scripts/motion.ts:265–323` installs pointer listeners and a height observer; reverting a GSAP context alone does not remove DOM listeners.

- Preserve server-rendered, visible defaults and the fail-open timer. Use a live `prefers-reduced-motion` query for the shared script, hero, pixels, kinetic statement and block hover. On switching to reduce, tear down the pin, timers, observers for motion, queued frames and tweens; restore readable final content, current slide, final counter values and stable graphics. Keep manual controls operational. Remove the `.motion` entrance gate before reverting inline styles.
- On switching back, enable eligible effects once; do not hide already-read sections or reset the active slide. Scope listeners to each initialization (e.g. an `AbortController`) and disconnect observers on teardown; verify normal page load as well as the existing Astro lifecycle hooks. Gate magnetic and block hovers on `(hover: hover) and (pointer: fine)`.
- **Pass:** toggle the OS preference mid-pin, mid-fade and halfway down a case study; toggle back twice. No invisible headings, stale counter, doubled listeners or surprise scroll jump. With JS disabled or the motion module blocked, all reading content remains available.

## 6. Tighten the rhythm on editorial and task pages

- In `reveals()` (`src/scripts/motion.ts:86–109`) change the generic rise from 24 px to 12 px in its matching global CSS rule; separate hero-line styling if needed. Use 400 ms `power3.out` and 50 ms between group items, capped at 200 ms total stagger. Keep the existing one-shot behavior for deep links and restored scroll. If keyboard focus enters an unrevealed group, immediately settle it; never leave a focused link invisible. Keep longer explanatory sequences confined to the artwork.
- Apply a shared 160 ms `cubic-bezier(0.23, 1, 0.32, 1)` transition for arrow/press movement and 200 ms `ease` for image hovers. Define the curve in the existing Tailwind `@theme` in `src/styles/global.css`. Start with Studio rows/cards, Forge images, Journal cards, the next-project link in `src/pages/work/[slug].astro`, Company cards, shared `post-card.astro` and header/CTA arrows. Limit arrow travel to 4 px and image zoom to 1.03. Use explicit properties. Enable decorative transforms only for motion-safe fine-pointer hover; retain immediate focus and selected-state cues everywhere.
- Keep Journal filtering, form validation, submission feedback and keyboard navigation immediate. Narrow `transition-all` on enquiry choice chips to their actual colors and optional pointer press scale. Verify pending, error and success using a stubbed response, without sending a real enquiry.

## Delivery gate

Run `bun run typecheck`, `bun run lint`, and `bun run build`. Report any existing or environment-dependent failures separately. Smoke-test `/`, `/studio`, `/forge`, `/company`, `/journal`, one generated journal post, one generated work page and `/get-your-software`. Compare desktop at normal speed and 4× CPU slowdown; check touch scrolling and rotation on a real phone when available. Inspect hero reversal frame-by-frame, then judge pacing at normal speed.

Report baseline vs final dropped frames and layout time for the same hero trace; target the display's frame interval (16.7 ms at 60 Hz), with no recurring missed frames attributable to hero layout. Record unavailable devices as untested. Keep scope to the rendered website: reuse GSAP, ScrollTrigger, Astro scripts and CSS. No new animation library, Remotion render, CMS migration or rewrite of unused UI primitives is needed.

## Implementation checks

- Headless Chromium at 1440 × 900 and 4× CPU slowdown: the same 120-frame hero expand/reverse run went from 122 layouts (66 ms) to 3 layouts (about 1 ms). Neither recorded run had a frame interval above 25 ms. The baseline used the original scroll handler after the initial hero markup edits.
- Chromium smoke checks covered rapid slide selection with delayed decoding, resizing mid-pin, scroll reversal, toggling reduced motion, offscreen graphics, touch viewport rotation, and stubbed enquiry responses. The available Sanity content had no generated Journal article. Real-phone and 120 Hz playback remain untested.
