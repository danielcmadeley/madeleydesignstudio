import { defineField, defineType } from "sanity"
import { detailField, detailSlug } from "./objects/detail"

export const product = defineType({
  name: "product",
  title: "Forge product",
  type: "document",
  fields: [
    detailSlug,
    detailField,
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      description: "Be honest: nothing is called finished until it is.",
      options: {
        list: [
          { title: "In development", value: "in development" },
          { title: "Internal · alpha", value: "internal · alpha" },
          { title: "Experiment", value: "experiment" },
          { title: "Released", value: "released" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description: "Short line under the name, e.g. Calculation software",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Forge page description",
      description: "Longer description for the Forge page card.",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "stack",
      title: "Stack",
      description: 'e.g. "Rust · TypeScript · Python"',
      type: "string",
    }),
    defineField({
      name: "nowDetail",
      title: "Working on now (long)",
      description: "Longer version for the Forge page card.",
      type: "string",
    }),
    defineField({
      name: "now",
      title: "Working on now",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "imageAlt", title: "Image alt text", type: "string" }),
    defineField({ name: "url", title: "Link", type: "string" }),
  ],
  orderings: [
    {
      title: "Order",
      name: "order",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: { select: { title: "name", subtitle: "status", media: "image" } },
})
