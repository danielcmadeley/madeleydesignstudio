import { createClient } from "@sanity/client"
import { forgeDetails, studioDetails } from "../src/lib/sanity/detail-copy"
import { detailFields } from "./detail-fields"

const dataset = process.env.PUBLIC_SANITY_DATASET ?? "production"
const apply = process.argv.includes("--apply")
const token = process.env.SANITY_API_WRITE_TOKEN
if (apply && (!token || !process.env.PUBLIC_SANITY_DATASET)) {
  throw new Error(
    "Set PUBLIC_SANITY_DATASET explicitly and supply SANITY_API_WRITE_TOKEN to apply."
  )
}

const client = createClient({
  projectId: process.env.PUBLIC_SANITY_PROJECT_ID ?? "a0grmhhc",
  dataset,
  token,
  apiVersion: "2026-03-01",
  perspective: "published",
  useCdn: false,
})

interface ExistingFields {
  detailSlug?: string
  hasDetail: boolean
}
interface DocumentVersion {
  _id: string
  _rev: string
}

const productIds = Object.keys(forgeDetails).map((slug) => `product-${slug}`)
const { home, products } = await client.fetch<{
  home:
    | (DocumentVersion & { services: (ExistingFields & { _key: string })[] })
    | null
  products: (DocumentVersion & ExistingFields)[]
}>(
  `{
  "home": *[_id == "homePage"][0]{_id, _rev, services[]{_key, detailSlug, "hasDetail": defined(detail)}},
  "products": *[_type == "product" && _id in $productIds]{_id, _rev, detailSlug, "hasDetail": defined(detail)}
}`,
  { productIds }
)

if (!home) throw new Error(`Home page missing in ${dataset}.`)

const missing = [
  ...Object.keys(studioDetails).filter(
    (key) => !home.services.some((service) => service._key === key)
  ),
  ...productIds.filter((id) => !products.some((product) => product._id === id)),
]
if (missing.length)
  throw new Error(
    `Expected published records missing in ${dataset}: ${missing.join(", ")}`
  )

const transaction = client.transaction()
const changed: string[] = []
const homeFields = Object.fromEntries(
  home.services.flatMap((service) => {
    if (!Object.hasOwn(studioDetails, service._key)) return []
    const prefix = `services[_key=="${service._key}"]`
    const fields = detailFields(service._key, studioDetails[service._key])
    const pairs: [string, unknown][] = []
    if (!service.detailSlug)
      pairs.push([`${prefix}.detailSlug`, fields.detailSlug])
    if (!service.hasDetail) pairs.push([`${prefix}.detail`, fields.detail])
    if (pairs.length) changed.push(`studio/${service._key}`)
    return pairs
  })
)
if (Object.keys(homeFields).length) {
  transaction.patch(home._id, (patch) =>
    patch.ifRevisionId(home._rev).setIfMissing(homeFields)
  )
}
for (const product of products) {
  if (product.detailSlug && product.hasDetail) continue
  const slug = product._id.slice("product-".length)
  const fields = detailFields(slug, forgeDetails[slug])
  transaction.patch(product._id, (patch) =>
    patch.ifRevisionId(product._rev).setIfMissing({
      ...(!product.detailSlug ? { detailSlug: fields.detailSlug } : {}),
      ...(!product.hasDetail ? { detail: fields.detail } : {}),
    })
  )
  changed.push(`forge/${slug}`)
}

if (!changed.length) {
  console.log(`${dataset}: nothing to backfill.`)
} else if (apply) {
  await transaction.commit()
  console.log(`${dataset}: backfilled ${changed.join(", ")}.`)
} else {
  console.log(`${dataset} dry run: would backfill ${changed.join(", ")}.`)
}
