import { defineField, defineType } from "sanity"

// Prices on /get-your-software. Each amount is set by hand in every currency
// (not converted live), so a visitor sees a clean list price in their own
// money. Amounts are whole units: 3000 means £3,000 / $3,000 / €3,000.

const amount = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "number",
    validation: (Rule) => Rule.required().min(0).integer(),
  })

export const money = defineType({
  name: "money",
  title: "Amount",
  type: "object",
  options: { columns: 3 },
  fields: [
    amount("gbp", "GBP (£)"),
    amount("usd", "USD ($)"),
    amount("eur", "EUR (€)"),
  ],
})

export const pricingStage = defineType({
  name: "pricingStage",
  title: "Stage",
  type: "object",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "duration",
      title: "Duration",
      description: "Small label, e.g. “2 weeks” or “monthly”.",
      type: "string",
    }),
    defineField({
      name: "from",
      title: "Starting price?",
      description: "Shows “from” before the amount.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "price", type: "money" }),
    defineField({
      name: "unit",
      description: "After the amount, e.g. “fixed” or “a month”.",
      type: "string",
    }),
    defineField({ name: "body", type: "text", rows: 3 }),
  ],
  preview: { select: { title: "title", subtitle: "duration" } },
})

export const projectSize = defineType({
  name: "projectSize",
  title: "Size",
  type: "object",
  fields: [
    defineField({
      name: "key",
      type: "string",
      options: { list: ["small", "medium", "large"] },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      description: "What this size means for this kind of project.",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "weeksMin",
      title: "Weeks (min)",
      type: "number",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "weeksMax",
      title: "Weeks (max)",
      type: "number",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({ name: "min", title: "Price (min)", type: "money" }),
    defineField({ name: "max", title: "Price (max)", type: "money" }),
    defineField({
      name: "openEnded",
      title: "Open-ended?",
      description: "Shows the maximum with a “+”.",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: { select: { title: "key", subtitle: "description" } },
})

export const projectType = defineType({
  name: "projectType",
  title: "Kind of project",
  type: "object",
  fields: [
    defineField({
      name: "label",
      description:
        "As it appears in the conversation and the price table, e.g. “Custom software”.",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "budgetBands",
      title: "Budget bands",
      description:
        "Where the budget options split, in thousands, e.g. 10, 20, 40 gives “Under 10k / 10k–20k / 20k–40k / 40k+” in the visitor’s currency.",
      type: "array",
      of: [{ type: "number" }],
      validation: (Rule) => Rule.required().min(2).max(5),
    }),
    defineField({
      name: "sizes",
      type: "array",
      of: [{ type: "projectSize" }],
      validation: (Rule) => Rule.required().length(3),
    }),
  ],
  preview: { select: { title: "label" } },
})

export const pricingExtra = defineType({
  name: "pricingExtra",
  title: "Extra",
  type: "object",
  fields: [
    defineField({
      name: "label",
      description: "As a tick box, e.g. “Connects to systems you already use”.",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "short",
      title: "Short label",
      description: "For the summary, e.g. “integrations”.",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "min", title: "Adds (min)", type: "money" }),
    defineField({ name: "max", title: "Adds (max)", type: "money" }),
    defineField({
      name: "weeks",
      title: "Adds up to (weeks)",
      type: "number",
      initialValue: 1,
    }),
  ],
  preview: { select: { title: "label" } },
})

// One question in the enquiry conversation.
export const flowStep = defineType({
  name: "flowStep",
  title: "Question",
  type: "object",
  fields: [
    defineField({
      name: "lead",
      title: "Lead-in",
      description:
        "Small line above the question. {name}, {type} and {estimate} are filled in from earlier answers.",
      type: "string",
    }),
    defineField({
      name: "question",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "body", title: "Helper text", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "question", subtitle: "lead" } },
})
