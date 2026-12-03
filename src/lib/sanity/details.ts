import { forgeDetails, studioDetails } from "./detail-copy"
import type { DetailContent, ProductContent, ServiceContent } from "./types"

function detailEntry(
  configuredSlug: string | undefined,
  recordKey: string,
  detail: DetailContent | undefined,
  defaults: Record<string, DetailContent>
) {
  const legacy = Object.hasOwn(defaults, recordKey)
    ? defaults[recordKey]
    : undefined
  const slug = configuredSlug ?? (legacy ? recordKey : undefined)
  const copy = detail ?? legacy
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return undefined
  if (
    !copy?.audience?.trim() ||
    !copy.exampleTitle?.trim() ||
    !copy.example?.length ||
    !copy.steps?.length
  )
    return undefined
  return { slug, copy }
}

function uniqueEntries<T>(
  items: T[],
  resolve: (item: T) => ReturnType<typeof detailEntry>
) {
  const seen = new Set<string>()
  return items.flatMap((item) => {
    const detail = resolve(item)
    if (!detail) return []
    if (seen.has(detail.slug))
      throw new Error(`Duplicate detail page slug: ${detail.slug}`)
    seen.add(detail.slug)
    return [{ item, ...detail }]
  })
}

export const studioEntries = (services: ServiceContent[]) =>
  uniqueEntries(services, (service) =>
    detailEntry(
      service.detailSlug,
      service._key ?? "",
      service.detail,
      studioDetails
    )
  )

export const forgeEntries = <T extends ProductContent>(products: T[]) =>
  uniqueEntries(products, (product) =>
    detailEntry(
      product.detailSlug,
      product._id.replace(/^product-/, ""),
      product.detail,
      forgeDetails
    )
  )
