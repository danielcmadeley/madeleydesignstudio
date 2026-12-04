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
        defineField({
          name: "legal",
          title: "Legal details",
          description:
            "Shown in the small print at the foot of every page. The company line appears once the registered name and number are filled in.",
          type: "object",
          fields: [
            defineField({
              name: "companyName",
              title: "Registered company name",
              type: "string",
              description:
                "Exactly as on Companies House, e.g. Madeley Design Studio Ltd",
            }),
            defineField({
              name: "companyNumber",
              title: "Company number",
              type: "string",
              validation: (Rule) =>
                Rule.regex(/^[A-Z0-9]{8}$/, {
                  name: "Companies House number",
                }).warning(
                  "Companies House numbers are 8 characters, e.g. 12345678"
                ),
            }),
            defineField({
              name: "registeredIn",
              title: "Registered in",
              type: "string",
              initialValue: "England and Wales",
            }),
            defineField({
              name: "registeredOffice",
              title: "Registered office address",
              type: "string",
              description: "One line, comma-separated",
            }),
            defineField({
              name: "vatNumber",
              title: "VAT number",
              type: "string",
              description: "Leave empty if not VAT registered",
            }),
            defineField({
              name: "privacyLink",
              title: "Privacy notice link",
              type: "ctaLink",
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
})
