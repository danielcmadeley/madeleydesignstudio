import { defineField, defineType } from "sanity"

// The opening section of an inner page: eyebrow, big heading, a side note
// and an optional wide illustration.
export const pageHero = defineType({
  name: "pageHero",
  title: "Page hero",
  type: "object",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "body", title: "Side note", type: "text", rows: 3 }),
    defineField({
      name: "image",
      title: "Illustration",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "imageAlt",
      title: "Illustration alt text",
      type: "string",
    }),
  ],
})
