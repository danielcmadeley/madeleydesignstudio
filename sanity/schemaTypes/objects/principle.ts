import { defineField, defineType } from "sanity"
import { pixelIconField } from "../iconOptions"

export const principle = defineType({
  name: "principle",
  title: "Principle",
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
    defineField({ ...pixelIconField, validation: (Rule) => Rule.required() }),
  ],
  preview: { select: { title: "title", subtitle: "body" } },
})
