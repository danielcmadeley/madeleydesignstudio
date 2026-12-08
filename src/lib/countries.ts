// Countries for "Where you're based", built at build time from the runtime's
// own region names, so there is no list to maintain.

const NOT_COUNTRIES = new Set(["EU", "EZ", "UN", "QO", "XA", "XB", "ZZ"])

// Old and alias codes that share a name with a current one, such as UK for
// GB. Listing both made two "United Kingdom" choices, and UK priced in USD
// because currencyForCountry only knows the standard code.
const ALIASES = new Set([
  "AN", // Curaçao → CW
  "BU", // Myanmar → MM
  "CS", // Serbia → RS
  "DD", // Germany → DE
  "DY", // Benin → BJ
  "FX", // France → FR
  "HV", // Burkina Faso → BF
  "NH", // Vanuatu → VU
  "RH", // Zimbabwe → ZW
  "SU", // Russia → RU
  "TP", // Timor-Leste → TL
  "UK", // United Kingdom → GB
  "VD", // Vietnam → VN
  "YD", // Yemen → YE
  "YU", // Serbia → RS
  "ZR", // Congo - Kinshasa → CD
])

function buildCountryOptions(): { code: string; name: string }[] {
  const names = new Intl.DisplayNames(["en-GB"], {
    type: "region",
    fallback: "none",
  })
  const options: { code: string; name: string }[] = []
  for (let a = 65; a <= 90; a++) {
    for (let b = 65; b <= 90; b++) {
      const code = String.fromCharCode(a, b)
      if (NOT_COUNTRIES.has(code) || ALIASES.has(code)) continue
      let name: string | undefined
      try {
        name = names.of(code)
      } catch {
        name = undefined
      }
      if (!name || name === code || /unknown|pseudo/i.test(name)) continue
      options.push({ code, name })
    }
  }
  return options.sort((x, y) => x.name.localeCompare(y.name, "en-GB"))
}

export const countryOptions = buildCountryOptions()

export function countryName(code: string | undefined): string {
  if (!code) return ""
  return countryOptions.find((c) => c.code === code.toUpperCase())?.name ?? ""
}
