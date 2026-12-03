import { defineField, defineType } from "sanity"

// A short label with a one-line explanation: Forge path steps, proof tabs.
export const labelledText = defineType({
  name: "labelledText",
  title: "Label and text",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "text",
      title: "Text",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: { select: { title: "label", subtitle: "text" } },
})
