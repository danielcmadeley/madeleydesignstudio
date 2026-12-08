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
      name: "partOf",
      title: "Part of",
      description:
        "For one tool inside a larger product: the case study of the whole. It is listed under that study on /work, and each page links to the other.",
      type: "reference",
      to: [{ type: "caseStudy" }],
    }),
    defineField({
      name: "heroImage",
      title: "Hero image",
      description:
        "Optional. Without one the page opens on the title, for text-first cases.",
      type: "image",
      options: { hotspot: true },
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
            defineField({
              name: "illustration",
              title: "Illustration",
              description:
                "Optional original diagram shown under the section (src/components/work/illustrations).",
              type: "string",
              options: {
                list: [
                  { title: "Workflow steps", value: "workflow" },
                  { title: "Options compared", value: "compare" },
                  { title: "Total vs per m²", value: "total-per-m2" },
                  { title: "Frame: loop vs one screen", value: "frame-loop" },
                  {
                    title: "Calculation: working shown",
                    value: "working-shown",
                  },
                  { title: "Load chain to the ground", value: "load-chain" },
                  { title: "Toolkit: project and tools", value: "toolkit-map" },
                ],
              },
            }),
          ],
          preview: { select: { title: "heading" } },
        },
      ],
    }),
    defineField({
      name: "media",
      title: "On screen",
      description:
        "Screenshots and screen recordings of the tool. Add only cleared captures.",
      type: "array",
      of: [
        {
          type: "object",
          name: "caseMedia",
          fields: [
            defineField({
              name: "kind",
              title: "Kind",
              type: "string",
              options: { list: ["image", "video"] },
              initialValue: "image",
            }),
            defineField({
              name: "image",
              title: "Screenshot",
              type: "image",
              hidden: ({ parent }) => parent?.kind === "video",
            }),
            defineField({
              name: "video",
              title: "Screen recording",
              type: "file",
              options: { accept: "video/mp4,video/webm" },
              hidden: ({ parent }) => parent?.kind !== "video",
            }),
            defineField({
              name: "poster",
              title: "Video poster",
              type: "image",
              hidden: ({ parent }) => parent?.kind !== "video",
            }),
            defineField({ name: "alt", title: "Alt text", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
            defineField({
              name: "section",
              title: "Section",
              description:
                "Heading of the narrative section this figure illustrates, exactly as written. Leave empty to show it after the narrative.",
              type: "string",
            }),
            defineField({
              name: "cover",
              title: "Use as the card image",
              description:
                "Shown on /work when the case study has no hero image.",
              type: "boolean",
              hidden: ({ parent }) => parent?.kind === "video",
            }),
          ],
          preview: {
            select: { title: "caption", subtitle: "kind", media: "image" },
          },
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
