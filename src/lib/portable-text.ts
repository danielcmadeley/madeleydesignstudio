import type { PortableBlock } from "@/lib/sanity/types"

export type Span = { _key: string; text: string; marks?: string[] }
export type MarkDef = { _key: string; _type: string; href?: string }

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

export const blockText = (block: PortableBlock) =>
  ((block.children as Span[] | undefined) ?? [])
    .map((span) => span.text)
    .join("")

/** h2 headings of a post body, for the "On this page" list. */
export function headings(body: PortableBlock[]) {
  return body
    .filter((block) => block._type === "block" && block.style === "h2")
    .map((block) => ({ id: slugify(blockText(block)), text: blockText(block) }))
}
