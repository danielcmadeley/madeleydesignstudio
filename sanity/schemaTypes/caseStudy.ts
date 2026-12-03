import { defineField, defineType } from "sanity"

export const caseStudy = defineType({
  name: "caseStudy",
  title: "Case study",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      description: "Used for the page description and cards.",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroImageAlt",
      title: "Hero image alt text",
      type: "string",
    }),
    defineField({
      name: "facts",
      title: "Facts",
      description: "Client, sector, services, status…",
      type: "array",
      of: [{ type: "labelledText" }],
    }),
    defineField({
      name: "sections",
      title: "Narrative",
      type: "array",
      of: [
        {
          type: "object",
          name: "narrativeSection",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({
              name: "paragraphs",
              title: "Paragraphs",
              type: "array",
              of: [{ type: "text", rows: 4 }],
            }),
          ],
          preview: { select: { title: "heading" } },
        },
      ],
    }),
    defineField({
      name: "galleryImage",
      title: "Gallery image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "galleryImageAlt",
      title: "Gallery image alt text",
      type: "string",
    }),
    defineField({
      name: "report",
      title: "Illustrative report",
      type: "object",
      fields: [
        defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "basis", title: "Basis line", type: "string" }),
        defineField({
          name: "rows",
          title: "Rows",
          type: "array",
          of: [
            {
              type: "object",
              name: "reportRow",
              fields: [
                defineField({ name: "label", title: "Label", type: "string" }),
                defineField({ name: "value", title: "Value", type: "string" }),
                defineField({
                  name: "state",
                  title: "State",
                  type: "string",
                  options: { list: ["ok", "pending", "none"] },
                }),
              ],
              preview: { select: { title: "label", subtitle: "value" } },
            },
          ],
        }),
        defineField({ name: "note", title: "Note", type: "string" }),
      ],
    }),
    defineField({
      name: "galleryCaption",
      title: "Gallery caption",
      type: "string",
    }),
    defineField({ name: "quote", title: "Quote", type: "string" }),
    defineField({
      name: "quoteAttribution",
      title: "Quote attribution",
      type: "string",
    }),
    defineField({
      name: "quoteImage",
      title: "Quote illustration",
      type: "image",
    }),
    defineField({
      name: "next",
      title: "Next project",
      type: "object",
      fields: [
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "url", title: "Link", type: "string" }),
        defineField({ name: "image", title: "Image", type: "image" }),
      ],
    }),
  ],
  preview: { select: { title: "title", media: "heroImage" } },
})
