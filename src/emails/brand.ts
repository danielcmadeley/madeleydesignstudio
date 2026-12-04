// Shared tokens for the studio's emails. They mirror the site's theme in
// src/styles/global.css; email clients can't read CSS variables, so the values
// are repeated here.
export const SITE_URL = "https://madeleydesignstudio.com"

export const colors = {
  brandRed: "#BA0000",
  brandRedDeep: "#9E0000",
  cream: "#F8EACD",
  sand: "#FDE9C1",
  ink: "#353535",
  mute: "#6E5F52",
  peach: "#ECAF91",
  ember: "#E45151",
  hairline: "#E2BE9C",
  white: "#FFFFFF",
}

// Footer stripes, top to bottom, as on the site.
export const stripes = ["#ECAF91", "#E45151", "#BA0000", "#8A0000"]

export const fontStack = "'Gabarito', Helvetica, Arial, sans-serif"
export const monoStack = "'SFMono-Regular', Menlo, Consolas, monospace"

// Self-hosted so the URL never changes between builds. Apple Mail and iOS
// load it; other clients fall back to Helvetica/Arial.
export const gabaritoFont = {
  fontFamily: "Gabarito",
  fallbackFontFamily: ["Helvetica", "Arial", "sans-serif"] as [
    "Helvetica",
    "Arial",
    "sans-serif",
  ],
  webFont: {
    url: `${SITE_URL}/fonts/gabarito-latin.woff2`,
    format: "woff2" as const,
  },
  fontWeight: "400 800",
  fontStyle: "normal",
}
