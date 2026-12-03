import { defineField, defineType } from "sanity"

export const heroSlide = defineType({
  name: "heroSlide",
  title: "Hero slide",
  type: "object",
  fields: [
    defineField({
      name: "id",
      title: "ID",
      type: "slug",
      options: { source: "verticalLabel", maxLength: 32 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "verticalLabel",
      title: "Vertical label",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtext",
      title: "Subtext",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "logoImage",
      title: "Logo image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "logoImageAlt",
      title: "Logo image alt text",
      type: "string",
    }),
    defineField({
      name: "continuationImage",
      title: "Continuation image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "continuationImageAlt",
      title: "Continuation image alt text",
      type: "string",
    }),
    defineField({
      name: "continuationTagline",
      title: "Continuation tagline",
      description: "The line shown below the artwork for this slide.",
      type: "string",
    }),
    defineField({
      name: "kineticEnding",
      title: "Rotating statement ending",
      description:
        'Finishes "Software for people who…" while this slide is showing, e.g. "design buildings."',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pillarLabel",
      title: "Pillar tab label",
      description:
        "Tab label in the Three ways in section. Defaults to the vertical label.",
      type: "string",
    }),
    defineField({
      name: "pillarHeading",
      title: "Pillar heading",
      description:
        "Heading in the Three ways in section. Defaults to the headline.",
      type: "string",
    }),
    defineField({
      name: "pillarBody",
      title: "Pillar body",
      description:
        "Paragraph beside this slide's headline in the Three ways in section.",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pillarPrimaryCta",
      title: "Pillar primary call to action",
      type: "ctaLink",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pillarSecondaryCta",
      title: "Pillar secondary call to action",
      type: "ctaLink",
    }),
  ],
  preview: {
    select: {
      title: "verticalLabel",
      subtitle: "headline",
      media: "logoImage",
    },
  },
})
