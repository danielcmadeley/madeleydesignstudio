import { defineField, defineType } from "sanity"

export const sectionIntro = defineType({
  name: "sectionIntro",
  title: "Section intro",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      description:
        "A pixel icon is placed after the first sentence where the design calls for it.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "body", title: "Body", type: "text", rows: 3 }),
    defineField({ name: "cta", title: "Call to action", type: "ctaLink" }),
  ],
})
