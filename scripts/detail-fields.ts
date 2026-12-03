import type { DetailContent, LabelledText } from "../src/lib/sanity/types"

export function detailFields(slug: string, copy: DetailContent) {
  const rows = (items: LabelledText[]) =>
    items.map((item, index) => ({
      ...item,
      _type: "labelledText",
      _key: `row-${index + 1}`,
    }))

  return {
    detailSlug: slug,
    detail: {
      ...copy,
      _type: "pageDetail",
      example: rows(copy.example),
      steps: rows(copy.steps),
      ...(copy.related
        ? { related: { ...copy.related, _type: "ctaLink" } }
        : {}),
    },
  }
}
