import { defineField, defineType } from "sanity"

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Site name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "defaultTitle",
      title: "Default page title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "defaultDescription",
      title: "Default meta description",
      description:
        "Used for search results and social shares when a page has no description of its own (~150–160 characters).",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "ogImage",
      title: "Social share image",
      description:
        "Shown when pages are shared on social platforms (1200×630 recommended). Falls back to /og-image.png.",
      type: "image",
    }),
    defineField({
      name: "headerCta",
      title: "Header call to action",
      type: "ctaLink",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ctaBand",
      title: "Call to action band",
      description: "Red band near the foot of the inner pages.",
      type: "object",
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: "heading",
          title: "Heading",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({ name: "body", title: "Body", type: "text", rows: 2 }),
        defineField({
          name: "cta",
          title: "Call to action",
          type: "ctaLink",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "goDeeper",
      title: "Go deeper band",
      description:
        "Dark band before the footer. The card for the current page is hidden and the first three of the rest are shown.",
      type: "object",
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: "heading",
          title: "Heading",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "cards",
          title: "Cards",
          type: "array",
          of: [{ type: "linkCard" }],
          validation: (Rule) => Rule.required().min(4),
        }),
      ],
    }),
    defineField({
      name: "footer",
      title: "Footer",
      type: "object",
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: "heading",
          title: "Heading",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "email",
          title: "Email",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "cta",
          title: "Call to action",
          type: "ctaLink",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "columns",
          title: "Link columns",
          type: "array",
          of: [{ type: "footerColumn" }],
          validation: (Rule) => Rule.required().min(1).max(4),
        }),
        defineField({
          name: "tagline",
          title: "Tagline",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
})
