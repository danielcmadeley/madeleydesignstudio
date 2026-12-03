import { defineArrayMember, defineField, defineType } from "sanity"

export const detailSlug = defineField({
  name: "detailSlug",
  title: "Detail page slug",
  description: "Permanent URL segment. Keep it unchanged after publishing.",
  type: "string",
  validation: (Rule) => Rule.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
})

export const detailField = defineField({
  name: "detail",
  title: "Detail page content",
  type: "pageDetail",
})

export const pageDetail = defineType({
  name: "pageDetail",
  title: "Page detail",
  type: "object",
  fields: [
    defineField({
      name: "audience",
      type: "text",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "exampleTitle",
      type: "string",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "example",
      title: "Worked example",
      type: "array",
      of: [defineArrayMember({ type: "labelledText" })],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "steps",
      title: "Process or product breakdown",
      type: "array",
      of: [defineArrayMember({ type: "labelledText" })],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "imageAlt",
      title: "Example image alt text",
      type: "string",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as { image?: { asset?: unknown } }
          return !parent.image?.asset || value?.trim()
            ? true
            : "Add alt text for the example image."
        }),
    }),
    defineField({ name: "caption", type: "string" }),
    defineField({ name: "limitations", type: "text" }),
    defineField({ name: "related", type: "ctaLink" }),
  ],
})
