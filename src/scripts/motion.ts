import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Site-wide motion, driven by data attributes so components stay declarative:
//   data-hero-title        heading split into words that rise in on load
//   data-hero-line         lines that fade up after the title
//   data-hero-image        image that unmasks from the bottom
//   data-parallax="-6"     drifts by that many % as it scrolls through view
//   data-reveal            fades up when it scrolls into view
//   data-reveal-group      staggers its [data-reveal-item] children
//   data-pixel-edge        tiles build up column by column
//   data-process           step lines draw across and dots pop in
//   data-report-row        table rows tick in one after another
//   data-count="42"        number counts up from zero
//   data-bob / data-float  idle loops for pixel props
//   data-anvil             hammer sparks on the Forge hero
//   data-swing             crane hook swinging from its line
//   data-blocks-section    home pyramid blocks drop into place
//
// Content is visible by default. The inline head script adds .motion only
// when the user has not asked for reduced motion; CSS hides the entrance
// states under that class, and a fallback timer removes it if this module
// never runs.

gsap.registerPlugin(ScrollTrigger)

const EASE = "power3.out"

// Entrance triggers play once. If the page is already scrolled past them
// (reload with restored scroll, anchor link, scrollbar drag) they jump to
// their end state instead of staying hidden — GSAP's default does nothing.
const once = (trigger: Element, start = "top 88%") => ({
  trigger,
  start,
  once: true,
  toggleActions: "play complete complete complete",
})
let context: gsap.Context | undefined

function splitWords(el: HTMLElement) {
  if (el.dataset.split) return el.querySelectorAll<HTMLElement>("[data-word]")
  el.dataset.split = "true"
  const words = (el.textContent ?? "").trim().split(/\s+/)
  el.setAttribute("aria-label", words.join(" "))
  el.innerHTML = words
    .map(
      (word) =>
        `<span aria-hidden="true" class="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"><span data-word class="inline-block">${word}</span></span>`
    )
    .join(" ")
  return el.querySelectorAll<HTMLElement>("[data-word]")
}

function heroIn() {
  const tl = gsap.timeline({ defaults: { ease: EASE } })
  document
    .querySelectorAll<HTMLElement>("[data-hero-title]")
    .forEach((title) => {
      gsap.set(title, { opacity: 1 })
      tl.from(
        splitWords(title),
        { yPercent: 110, duration: 0.9, stagger: 0.06 },
        0.05
      )
    })
  const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line]")
  if (lines.length)
    tl.to(lines, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.25)
  document
    .querySelectorAll<HTMLElement>("[data-hero-image]")
    .forEach((frame) => {
      tl.fromTo(
        frame,
        { clipPath: "inset(18% 0% 0% 0%)", opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
        },
        0.35
      )
    })
}

function reveals() {
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: EASE,
      scrollTrigger: once(el, "top 88%"),
    })
  })
  gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
    const items = group.querySelectorAll("[data-reveal-item]")
    if (!items.length) return
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: EASE,
      stagger: 0.1,
      scrollTrigger: once(group, "top 85%"),
    })
  })
}

function parallax() {
  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
    const amount = Number(el.dataset.parallax) || -6
    gsap.fromTo(
      el,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    )
  })
}

function pixelEdges() {
  gsap.utils.toArray<HTMLElement>("[data-pixel-edge]").forEach((edge) => {
    const tiles = gsap.utils.toArray<HTMLElement>(
      edge.querySelectorAll("[data-pixel-tile]")
    )
    // Bottom rows first, then left to right, so the edge "builds" upward.
    tiles.sort((a, b) => {
      const rowA = parseFloat(a.style.bottom)
      const rowB = parseFloat(b.style.bottom)
      return rowA - rowB || parseFloat(a.style.left) - parseFloat(b.style.left)
    })
    gsap.from(tiles, {
      scaleY: 0,
      transformOrigin: "50% 100%",
      duration: 0.35,
      ease: "steps(4)",
      stagger: { each: 0.008 },
      scrollTrigger: once(edge, "top 95%"),
    })
  })
}

function processSteps() {
  gsap.utils.toArray<HTMLElement>("[data-process]").forEach((list) => {
    const tl = gsap.timeline({
      scrollTrigger: once(list, "top 80%"),
    })
    tl.from(list.querySelectorAll("[data-process-line]"), {
      scaleX: 0,
      duration: 0.9,
      ease: "power2.inOut",
      stagger: 0.18,
    }).from(
      list.querySelectorAll("[data-process-dot]"),
      { scale: 0, duration: 0.4, ease: "back.out(3)", stagger: 0.18 },
      0
    )
  })
}

function reportRows() {
  gsap.utils.toArray<HTMLElement>("[data-report]").forEach((report) => {
    gsap.from(report.querySelectorAll("[data-report-row]"), {
      opacity: 0,
      x: -12,
      duration: 0.5,
      ease: EASE,
      stagger: 0.12,
      scrollTrigger: once(report, "top 75%"),
    })
  })
}

function pyramid() {
  document
    .querySelectorAll<HTMLElement>("[data-blocks-section]")
    .forEach((section) => {
      const blocks = section.querySelectorAll("[data-block]")
      if (!blocks.length) return
      gsap.from(blocks, {
        y: -80,
        opacity: 0,
        duration: 0.7,
        ease: "bounce.out",
        stagger: { each: 0.09, from: "end" },
        scrollTrigger: once(blocks[0], "top 80%"),
      })
    })
}

function counters() {
  gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count)
    if (!Number.isFinite(target)) return
    const state = { value: 0 }
    gsap.to(state, {
      value: target,
      duration: 1.6,
      ease: "power2.out",
      onUpdate: () => (el.textContent = Math.round(state.value).toString()),
      scrollTrigger: once(el, "top 90%"),
    })
  })
}

function idleLoops() {
  gsap.utils.toArray<HTMLElement>("[data-bob]").forEach((el, i) => {
    gsap.to(el, {
      y: -6,
      duration: 0.5,
      ease: "steps(3)",
      repeat: -1,
      yoyo: true,
      delay: i * 0.2,
    })
  })
  gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
    gsap.to(el, {
      y: -10,
      rotate: i % 2 ? 2 : -2,
      duration: 2.6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: i * 0.4,
    })
  })
  gsap.utils.toArray<HTMLElement>("[data-swing]").forEach((el) => {
    gsap.fromTo(
      el,
      { rotate: -2.5 },
      { rotate: 2.5, duration: 2.2, ease: "sine.inOut", repeat: -1, yoyo: true }
    )
  })
  document.querySelectorAll<HTMLElement>("[data-anvil]").forEach((anvil) => {
    const sparks = anvil.querySelectorAll("[data-spark]")
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.4 })
    tl.to(anvil, { y: 3, duration: 0.06, ease: "none" })
      .to(anvil, { y: 0, duration: 0.25, ease: "elastic.out(1, 0.4)" })
      .fromTo(
        sparks,
        { opacity: 1, x: 0, y: 0 },
        {
          opacity: 0,
          x: (i) => [-40, -60, -20][i] ?? -30,
          y: (i) => [-50, -20, -70][i] ?? -40,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.04,
        },
        0.02
      )
  })
}

function magnetic() {
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.4, ease: EASE })
    const y = gsap.quickTo(el, "y", { duration: 0.4, ease: EASE })
    el.addEventListener("pointermove", (event) => {
      const box = el.getBoundingClientRect()
      x((event.clientX - box.left - box.width / 2) * 0.12)
      y((event.clientY - box.top - box.height / 2) * 0.2)
    })
    el.addEventListener("pointerleave", () => {
      x(0)
      y(0)
    })
  })
}

function init() {
  const root = document.documentElement
  if (!root.classList.contains("motion")) return
  context?.revert()
  context = gsap.context(() => {
    heroIn()
    reveals()
    parallax()
    pixelEdges()
    processSteps()
    reportRows()
    pyramid()
    counters()
    idleLoops()
    if (window.matchMedia("(pointer: fine)").matches) magnetic()
  })
  root.dataset.motionReady = "true"
  // Images loading late shift the layout; re-measure once they have.
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true })
  watchPageHeight()
}

// Entrance triggers measure their positions once. If the page height changes
// afterwards (lazy images sizing themselves, fonts, the hero pin spacer) those
// positions go stale and content can sit hidden on screen, so re-measure.
let heightObserver: ResizeObserver | undefined
function watchPageHeight() {
  heightObserver?.disconnect()
  let lastHeight = document.body.scrollHeight
  let frame = 0
  heightObserver = new ResizeObserver(() => {
    const height = document.body.scrollHeight
    if (Math.abs(height - lastHeight) < 2) return
    lastHeight = height
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => ScrollTrigger.refresh())
  })
  heightObserver.observe(document.body)
}

init()
document.addEventListener("astro:page-load", init)
