import { loadFont as loadGabarito } from "@remotion/google-fonts/Gabarito"
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono"

// Brand tokens, mirrored from src/styles/global.css.
export const colors = {
  red: "#BA0000",
  redDark: "#8A0000",
  coral: "#E45151",
  cream: "#F8EACD",
  sand: "#FDE9C1",
  ink: "#353535",
  peach: "#ECAF91",
  hairline: "#E2BE9C",
  code: "#2A2523",
  ok: "#9BB58E",
} as const

export const { fontFamily: sans } = loadGabarito("normal", {
  weights: ["400", "500", "700", "800"],
  subsets: ["latin"],
})

export const { fontFamily: mono } = loadMono("normal", {
  weights: ["400"],
  subsets: ["latin"],
})

/** Small deterministic PRNG so tile patterns are identical on every frame. */
export function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
