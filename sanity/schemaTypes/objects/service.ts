import { defineField, defineType } from "sanity"
import { detailField, detailSlug } from "./detail"

export const service = defineType({
  name: "service",
  title: "Service",
  type: "object",
  fields: [
    detailSlug,
    detailField,
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tag",
      title: "Tag",
      type: "string",
      description: 'Optional badge beside the number, e.g. "Most asked for"',
    }),
    defineField({
      name: "deliverables",
      title: "Deliverables",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(1).max(4),
    }),
    defineField({
      name: "cta",
      title: "Call to action",
      type: "ctaLink",
    }),
    defineField({
      name: "secondaryCta",
      title: "Secondary call to action",
      description: "Shown only on a full-width service row.",
      type: "ctaLink",
    }),
    defineField({
      name: "panelColor",
      title: "Panel colour",
      type: "string",
      description:
        "Base hex colour for the tiled panel; lighter and darker tiles are derived from it, e.g. #BA0000",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "visual",
      title: "Panel illustration",
      type: "string",
      description: "Which illustrative interface sits in the panel.",
      options: {
        list: [
          { title: "Website preview", value: "site" },
          { title: "Task board", value: "board" },
          { title: "Component sheet", value: "components" },
          { title: "Calculation report", value: "calc" },
          { title: "Cited chat", value: "chat" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "description" },
  },
})
