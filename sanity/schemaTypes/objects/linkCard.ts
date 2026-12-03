import { defineField, defineType } from "sanity"
import { pixelIconField } from "../iconOptions"

export const linkCard = defineType({
  name: "linkCard",
  title: "Link card",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "string",
      description: "Site path, e.g. /studio. Hidden on the page it points to.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ ...pixelIconField, validation: (Rule) => Rule.required() }),
  ],
  preview: { select: { title: "title", subtitle: "url" } },
})
