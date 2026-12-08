// Countries for "Where you're based", built at build time from the runtime's
// own region names, so there is no list to maintain.

const NOT_COUNTRIES = new Set(["EU", "EZ", "UN", "QO", "XA", "XB", "ZZ"])

function buildCountryOptions(): { code: string; name: string }[] {
  const names = new Intl.DisplayNames(["en-GB"], {
    type: "region",
    fallback: "none",
  })
  const options: { code: string; name: string }[] = []
  for (let a = 65; a <= 90; a++) {
    for (let b = 65; b <= 90; b++) {
      const code = String.fromCharCode(a, b)
      if (NOT_COUNTRIES.has(code)) continue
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
