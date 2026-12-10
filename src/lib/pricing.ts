// Pricing on /get-your-software, shared by the page, the browser script, the
// enquiry API and the emails. Prices are set per currency in Sanity (list
// prices, not live conversions), so everything here only picks and formats.

export const CURRENCIES = ["gbp", "usd", "eur"] as const
export type Currency = (typeof CURRENCIES)[number]

export type Money = Record<Currency, number>

export type PricingStage = {
  _key?: string
  title: string
  duration?: string
  from?: boolean
  price?: Money
  unit?: string
  body?: string
}

export type SizeKey = "small" | "medium" | "large"

export type ProjectSize = {
  key: SizeKey
  description: string
  weeksMin: number
  weeksMax: number
  min: Money
  max: Money
  openEnded?: boolean
}

export type ProjectType = {
  _key?: string
  label: string
  budgetBands: number[]
  sizes: ProjectSize[]
}

export type PricingExtra = {
  _key?: string
  label: string
  short: string
  min: Money
  max: Money
  weeks?: number
}

export type Pricing = {
  heading?: string
  body?: string
  stages: PricingStage[]
  projectTypes: ProjectType[]
  extras: PricingExtra[]
  dayRate?: Money
  tableNote?: string
  smallPrint: { _key?: string; label: string; text: string }[]
  estimateNote?: string
}

/**
 * Launch offer on the list prices stored in Sanity. Those amounts stay the
 * crossed-out price. Set this to 1 to charge list prices again.
 */
export const OFFER_RATE = 0.5
export const offerActive = OFFER_RATE > 0 && OFFER_RATE < 1
export const offerPercent = Math.round((1 - OFFER_RATE) * 100)

export function offerAmount(value: number): number {
  if (!offerActive) return value
  return Math.round(value * OFFER_RATE)
}

export function offerMoney(amount: Money): Money {
  return {
    gbp: offerAmount(amount.gbp),
    usd: offerAmount(amount.usd),
    eur: offerAmount(amount.eur),
  }
}

/** The prices a visitor is actually quoted. Budget bands are left alone. */
export function applyOffer(pricing: Pricing): Pricing {
  if (!offerActive) return pricing
  return {
    ...pricing,
    dayRate: pricing.dayRate ? offerMoney(pricing.dayRate) : undefined,
    stages: pricing.stages.map((stage) => ({
      ...stage,
      price: stage.price ? offerMoney(stage.price) : undefined,
    })),
    projectTypes: pricing.projectTypes.map((type) => ({
      ...type,
      sizes: type.sizes.map((size) => ({
        ...size,
        min: offerMoney(size.min),
        max: offerMoney(size.max),
      })),
    })),
    extras: pricing.extras.map((extra) => ({
      ...extra,
      min: offerMoney(extra.min),
      max: offerMoney(extra.max),
    })),
  }
}

export const SIZE_LABELS: Record<SizeKey, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
}

const SYMBOL: Record<Currency, string> = { gbp: "£", usd: "$", eur: "€" }

export const isCurrency = (value: unknown): value is Currency =>
  typeof value === "string" && (CURRENCIES as readonly string[]).includes(value)

/** £3,000 */
export function formatMoney(value: number, currency: Currency): string {
  return SYMBOL[currency] + Math.round(value).toLocaleString("en-GB")
}

/** £27k, £7.5k, £950 */
export function formatShort(value: number, currency: Currency): string {
  if (value < 1000) return SYMBOL[currency] + Math.round(value)
  const k = Math.round(value / 500) / 2
  return `${SYMBOL[currency]}${Number.isInteger(k) ? k : k.toFixed(1)}k`
}

/** £27k–£55k */
export function formatRange(
  min: number,
  max: number,
  currency: Currency,
  openEnded = false
): string {
  return `${formatShort(min, currency)}–${formatShort(max, currency)}${openEnded ? "+" : ""}`
}

/** Budget options for a kind of project: Under £20k, £20k–£50k, … £100k+. */
export function budgetOptions(bands: number[], currency: Currency): string[] {
  const k = (n: number) => `${SYMBOL[currency]}${n}k`
  const sorted = [...bands].sort((a, b) => a - b)
  return [
    `Under ${k(sorted[0])}`,
    ...sorted.slice(1).map((n, i) => `${k(sorted[i])}–${k(n)}`),
    `${k(sorted[sorted.length - 1])}+`,
  ]
}

export type Estimate = {
  min: number
  max: number
  openEnded: boolean
  weeksMin: number
  weeksMax: number
  label: string
  weeks: string
}

export function estimate(
  type: ProjectType | undefined,
  sizeKey: string | undefined,
  extras: PricingExtra[],
  currency: Currency
): Estimate | undefined {
  const size = type?.sizes.find((s) => s.key === sizeKey)
  if (!size) return undefined
  let min = size.min[currency]
  let max = size.max[currency]
  let addedWeeks = 0
  for (const extra of extras) {
    min += extra.min[currency]
    max += extra.max[currency]
    addedWeeks += extra.weeks ?? 0
  }
  const weeksMin = size.weeksMin + Math.ceil(addedWeeks / 2)
  const weeksMax = size.weeksMax + addedWeeks
  const openEnded = Boolean(size.openEnded)
  return {
    min,
    max,
    openEnded,
    weeksMin,
    weeksMax,
    label: formatRange(min, max, currency, openEnded),
    weeks: `${weeksMin}–${weeksMax} weeks`,
  }
}

// Where a visitor is decides which prices they see first. They can always
// change it; this is only the starting guess.
const GBP_COUNTRIES = new Set(["GB", "IM", "JE", "GG"])
const EUR_COUNTRIES = new Set([
  "AT",
  "BE",
  "HR",
  "CY",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PT",
  "SK",
  "SI",
  "ES",
  "AD",
  "MC",
  "SM",
  "VA",
  "ME",
  "XK",
])

export function currencyForCountry(country: string | undefined): Currency {
  const code = (country ?? "").toUpperCase()
  if (GBP_COUNTRIES.has(code)) return "gbp"
  if (EUR_COUNTRIES.has(code)) return "eur"
  return "usd"
}

/** First guess before the server answers, from the browser's time zone. */
export function currencyForTimeZone(timeZone: string | undefined): Currency {
  if (!timeZone) return "gbp"
  if (/^Europe\/(London|Belfast|Isle_of_Man|Jersey|Guernsey)$/.test(timeZone))
    return "gbp"
  if (
    /^Europe\/(Amsterdam|Andorra|Athens|Berlin|Bratislava|Brussels|Dublin|Helsinki|Lisbon|Ljubljana|Luxembourg|Madrid|Malta|Monaco|Paris|Riga|Rome|San_Marino|Tallinn|Vatican|Vienna|Vilnius|Zagreb|Podgorica|Busingen)$/.test(
      timeZone
    ) ||
    /^Atlantic\/(Canary|Madeira|Azores)$/.test(timeZone)
  )
    return "eur"
  return "usd"
}
