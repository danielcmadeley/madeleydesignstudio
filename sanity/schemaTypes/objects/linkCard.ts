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
    defineField({
      name: "kicker",
      title: "Kicker",
      type: "string",
      description:
        "Small label above the title when this card is featured, e.g. “Start here”. Falls back to the URL.",
    }),
    defineField({
      name: "cta",
      title: "Call to action",
      type: "string",
      description:
        "Link text when this card is featured, e.g. “Meet the studio”. Falls back to “Explore”.",
    }),
  ],
  preview: { select: { title: "title", subtitle: "url" } },
})
