import { defineArrayMember, defineField, defineType } from "sanity"

// Singleton documents for the inner pages. Each field is one section of the
// Figma page, in order.

export const studioPage = defineType({
  name: "studioPage",
  title: "Studio page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "pageHero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "servicesIntro",
      title: "Services — intro",
      description: "The services themselves come from the Home page.",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "processIntro",
      title: "Process — intro",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "processSteps",
      title: "Process — steps",
      type: "array",
      of: [{ type: "labelledText" }],
      validation: (Rule) => Rule.required().length(4),
    }),
    defineField({
      name: "workIntro",
      title: "Selected work — intro",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "work",
      title: "Selected work",
      type: "array",
      of: [{ type: "workItem" }],
      validation: (Rule) => Rule.required().min(1).max(4),
    }),
  ],
  preview: { prepare: () => ({ title: "Studio page" }) },
})

export const forgePage = defineType({
  name: "forgePage",
  title: "Forge page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "pageHero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "productsIntro",
      title: "Projects — intro",
      description: "The projects come from the Forge products.",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pathIntro",
      title: "The path — intro",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pathSteps",
      title: "The path — steps",
      type: "array",
      of: [{ type: "labelledText" }],
      validation: (Rule) => Rule.required().length(4),
    }),
    defineField({
      name: "labNotesIntro",
      title: "Lab notes — intro",
      description:
        "Lists the latest Journal posts; hidden while there are none.",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "Forge page" }) },
})

export const companyPage = defineType({
  name: "companyPage",
  title: "Company page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "pageHero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "storyIntro",
      title: "Story — heading",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "story",
      title: "Story — paragraphs",
      type: "array",
      of: [{ type: "text", rows: 4 }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "principlesIntro",
      title: "Principles — intro",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "principles",
      title: "Principles",
      type: "array",
      of: [{ type: "labelledText" }],
      validation: (Rule) => Rule.required().length(4),
    }),
    defineField({
      name: "toolkitIntro",
      title: "Toolkit — intro",
      description: "The tools come from the Home page tool strip.",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "careers",
      title: "Founder",
      description:
        "The closing band on the company page. Name the person who does the work.",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "Company page" }) },
})

export const enquiryPage = defineType({
  name: "enquiryPage",
  title: "Get your software page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "pageHero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "needs",
      title: "What do you need? — options",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(2),
    }),
    defineField({
      name: "budgets",
      title: "Rough budget — options",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(2),
    }),
    defineField({
      name: "timelines",
      title: "When would you like to start? — options",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required().min(2),
    }),
    defineField({
      name: "talk",
      title: "Prefer to talk?",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "nextSteps",
      title: "What happens next",
      type: "array",
      of: [{ type: "labelledText" }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "flow",
      title: "Enquiry conversation",
      description:
        "One question per screen. Kinds of project, sizes and extras come from Pricing below.",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        ...(
          [
            ["hello", "1. Hello (start a project / question / call)"],
            ["name", "2. Name"],
            ["company", "3. Company and where they're based"],
            ["type", "4. What are we building?"],
            ["size", "5. How big is it?"],
            ["extras", "6. Anything else?"],
            ["budget", "7. Budget"],
            ["timing", "8. Timing"],
            ["brief", "9. The brief"],
            ["email", "10. Email"],
            ["question", "Just a question: the message"],
            ["sent", "After sending"],
          ] as const
        ).map(([name, title]) =>
          defineField({ name, title, type: "flowStep" })
        ),
        defineField({
          name: "briefTips",
          title: "What makes a good brief? (points)",
          type: "array",
          of: [{ type: "string" }],
        }),
      ],
    }),
    defineField({
      name: "pricing",
      title: "Pricing",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "heading", type: "string" }),
        defineField({ name: "body", type: "text", rows: 2 }),
        defineField({
          name: "stages",
          title: "Shape, Build, Support",
          type: "array",
          of: [{ type: "pricingStage" }],
        }),
        defineField({
          name: "projectTypes",
          title: "Kinds of project",
          type: "array",
          of: [{ type: "projectType" }],
        }),
        defineField({
          name: "extras",
          type: "array",
          of: [{ type: "pricingExtra" }],
        }),
        defineField({
          name: "dayRate",
          title: "Day rate (outside a fixed scope)",
          description: "Fills {dayRate} in the table note.",
          type: "money",
        }),
        defineField({
          name: "tableNote",
          title: "Note under the price table",
          type: "text",
          rows: 2,
        }),
        defineField({
          name: "smallPrint",
          title: "Small print",
          type: "array",
          of: [{ type: "labelledText" }],
        }),
        defineField({
          name: "estimateNote",
          title: "Note under the estimate",
          description: "e.g. “A range, not a quote. No VAT is added.”",
          type: "string",
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Get your software page" }) },
})

export const journalPage = defineType({
  name: "journalPage",
  title: "Journal page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "pageHero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "emptyState",
      title: "Empty state",
      description: "Shown while no posts are published.",
      type: "sectionIntro",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "Journal page" }) },
})

export const privacyPage = defineType({
  name: "privacyPage",
  title: "Privacy notice",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "pageHero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "lastUpdated",
      title: "Last updated",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Subheading", value: "h3" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "Privacy notice" }) },
})
