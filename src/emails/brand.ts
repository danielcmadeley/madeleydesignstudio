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
  // The charcoal band colour (same value as ink), named for where it's used.
  charcoal: "#353535",
  mute: "#6E5F52",
  peach: "#ECAF91",
  ember: "#E45151",
  hairline: "#E2BE9C",
  white: "#FFFFFF",
  // Cream at 70% and 15% on charcoal, flattened: some clients drop rgba().
  creamOnCharcoal: "#C4BBA9",
  ruleOnCharcoal: "#525050",
}

// The Forge pipeline's bar tones (peach at 25/50/80% on charcoal, flattened);
// the final stage is studio red.
export const pipelineTones = ["#63534C", "#907263", "#C7977F"]

// Registered details, as in Sanity → Site settings → Footer → Legal details.
// Companies House requires them on business emails as well as the website.
export const company = {
  name: "Madeleydesignstudio Ltd",
  number: "16256592",
  registeredIn: "England and Wales",
  registeredOffice: "16c Witney Road, Long Hanborough, Witney, OX29 8BJ",
}

// Footer stripes, top to bottom, as on the site.
export const stripes = ["#ECAF91", "#E45151", "#BA0000", "#8A0000"]

export const fontStack = "'Gabarito', Helvetica, Arial, sans-serif"
export const monoStack =
  "'JetBrains Mono', 'SFMono-Regular', Menlo, Consolas, monospace"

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

// JetBrains Mono for data (paths, emails, registered details), declared as
// a plain @font-face so it only applies where monoStack is set.
export const monoFontFace = `@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
  src: url(${SITE_URL}/fonts/jetbrains-mono-latin-wght-normal.woff2) format('woff2');
}`
