import type { DetailContent } from "./types"

// Editorial defaults for published records created before the detail fields.
// Keep keys aligned with the original service array keys and product IDs.
export const studioDetails: Record<string, DetailContent> = {
  "marketing-sites": {
    audience:
      "For teams whose website has fallen out of step with what they sell, or who need a developer every time a page changes.",
    exampleTitle: "From a Sanity edit to a live product page",
    example: [
      {
        label: "In Sanity",
        text: "Replace the lead image, edit the product description and check the search preview.",
      },
      {
        label: "On the site",
        text: "The same page structure renders the new content with responsive images and the agreed heading hierarchy.",
      },
      {
        label: "At handover",
        text: "Editors can maintain copy, imagery and existing sections. A new kind of section or integration still needs development.",
      },
    ],
    steps: [
      {
        label: "Discover",
        text: "Inventory the existing pages, search entry points and editing bottlenecks. Leave with a list of content to keep, rewrite or redirect.",
      },
      {
        label: "Shape",
        text: "Agree the page hierarchy, reusable sections and what an editor can change. Review a representative page before building the rest.",
      },
      {
        label: "Build",
        text: "Implement the site and CMS together. Verify redirects, metadata, keyboard navigation and performance on representative pages.",
      },
      {
        label: "Support",
        text: "Hand over an editing walkthrough, access and release instructions. Agree who owns future changes.",
      },
    ],
    relatedWork: ["practice-site", "product-catalogue", "launch-site"],
  },
  "software-development": {
    audience:
      "For teams whose work crosses spreadsheets, email and shared folders, and needs a clearer record of who did what.",
    exampleTitle: "A request from intake to completion",
    example: [
      {
        label: "Intake",
        text: "A requester submits the job once. The coordinator sees it in the same queue as existing requests.",
      },
      {
        label: "Review",
        text: "A named owner adds an attachment and sends the request to the reviewer. The activity log records the change.",
      },
      {
        label: "Acceptance check",
        text: "If a connection drops during submission, retrying should keep one request and preserve its history.",
      },
    ],
    steps: [
      {
        label: "Discover",
        text: "Trace a real job and its exceptions. Record the people, systems and handoffs involved.",
      },
      {
        label: "Shape",
        text: "Agree roles, the source of truth for each field, and what should happen when a dependency is unavailable.",
      },
      {
        label: "Build",
        text: "Deliver one end-to-end workflow first. Test permissions and failure paths; add offline sync where the work needs it.",
      },
      {
        label: "Support",
        text: "Hand over the workflow, integration documentation and a way to diagnose failed jobs.",
      },
    ],
  },
  "ui-ux-design": {
    audience:
      "For teams with a working product whose users hesitate, miss important information or need a colleague to show them what to do.",
    exampleTitle: "Make it easier to assign an owner",
    example: [
      {
        label: "Research",
        text: "Watch someone reassign a request. Can they tell who owns it before opening the control?",
      },
      {
        label: "Prototype",
        text: "Keep the current owner visible and test a searchable picker with people who do the task.",
      },
      {
        label: "Specification",
        text: "Describe the default and keyboard-focus states, the empty search result and what stays visible if saving fails.",
      },
    ],
    steps: [
      {
        label: "Discover",
        text: "Observe the task in context and identify where the interface creates friction.",
      },
      {
        label: "Shape",
        text: "Compare alternatives in a prototype and agree which task it needs to make easier.",
      },
      {
        label: "Build",
        text: "Turn the chosen interaction into components, content rules and implementation notes. Review the interaction in code.",
      },
      {
        label: "Support",
        text: "Check the shipped states with the team and fold new findings back into the component library.",
      },
    ],
  },
  "aec-software": {
    audience:
      "For architects and engineers who need repeatable calculations or design automation with outputs a colleague can review.",
    exampleTitle: "From load inputs to a reviewable report",
    example: [
      {
        label: "Inputs and basis",
        text: "Record the span and loads with their units, the material assumptions and the calculation basis.",
      },
      {
        label: "Verification",
        text: "Compare intermediate and final values against an independent worked example and record the tolerances.",
      },
      {
        label: "Review",
        text: "Show inputs, assumptions and the checks performed in the report. The engineer reviews whether those assumptions fit the project.",
      },
    ],
    steps: [
      {
        label: "Discover",
        text: "Collect the current calculation sheets and reports and identify which decisions require engineering judgment.",
      },
      {
        label: "Shape",
        text: "Agree the supported cases, standards basis and examples that will be used to check results.",
      },
      {
        label: "Build",
        text: "Implement and verify the engine separately from its interface. Keep the calculation trail visible in the output.",
      },
      {
        label: "Support",
        text: "Document verification and the effect of changes to standards, assumptions or supported cases.",
      },
    ],
    related: { label: "Explore Struxure", url: "/forge/struxure" },
    relatedWork: [
      "struxure",
      "structural-toolkit",
      "timber-beam-check",
      "pad-schedule",
    ],
  },
  "ai-tools": {
    audience:
      "For teams with useful information buried in documents who need answers they can check against the source.",
    exampleTitle: "Answer a policy question with evidence",
    example: [
      {
        label: "Retrieve",
        text: "Search only the documents the user can access and identify the relevant passage and version.",
      },
      {
        label: "Answer",
        text: "Summarise the passage and link back to it. If there is no supporting passage, say what could not be established.",
      },
      {
        label: "Review",
        text: "Have a person check conflicting sources. Add missing-evidence and restricted-source cases to the evaluation set.",
      },
    ],
    steps: [
      {
        label: "Discover",
        text: "Collect real questions, identify who owns the sources and map the permissions.",
      },
      {
        label: "Shape",
        text: "Define when the tool should answer, ask for clarification or send a question to a person.",
      },
      {
        label: "Build",
        text: "Implement retrieval and citations, then evaluate against answerable, ambiguous and unsupported examples.",
      },
      {
        label: "Support",
        text: "Hand over the evaluation cases and document how to refresh sources and review failures.",
      },
    ],
    related: {
      label: "See the AI-Structures experiment",
      url: "/forge/ai-structures",
    },
  },
}

export const forgeDetails: Record<string, DetailContent> = {
  struxure: {
    audience:
      "For structural engineers reviewing calculations who need to trace the report back to its inputs and checks.",
    exampleTitle: "One timber beam, from input to report",
    example: [
      {
        label: "Input",
        text: "Record the beam geometry, loads and assumptions alongside the calculation basis.",
      },
      {
        label: "Check",
        text: "The deterministic engine runs the checks. An independent worked example provides a comparison for the expected values.",
      },
      {
        label: "Output",
        text: "The report shows the stages of the calculation. AI can help explain them, but does not run or sign the check.",
      },
    ],
    steps: [
      {
        label: "Engine and interfaces",
        text: "The project is designed around one Rust calculation engine shared by web, desktop and terminal interfaces.",
      },
      {
        label: "What is being tested",
        text: "The timber-beam specification is being checked against independent worked examples, including intermediate values that can explain a disagreement.",
      },
      {
        label: "Next question",
        text: "Can an engineer use the report alone to reconstruct a check and see why a result differs from a reference example?",
      },
    ],
    limitations:
      "The first scope is a Eurocode 5 timber beam. This walkthrough illustrates the workflow and is not an approved engineering result.",
    related: { label: "Read the Struxure case study", url: "/work/struxure" },
  },
  okuluz: {
    audience:
      "For people comparing UK neighbourhoods who want to know where the data came from and when it changed.",
    exampleTitle: "From an open dataset to a neighbourhood alert",
    example: [
      {
        label: "Map",
        text: "Imagine opening a UK public dataset on a map, with its source, geography and publication date visible.",
      },
      {
        label: "Area",
        text: "Draw an area around the streets you care about. Compare that area with another using the same dataset and reporting period.",
      },
      {
        label: "Alert",
        text: "When a new dataset version arrives, check whether the selected area is affected before sending an update.",
      },
    ],
    steps: [
      {
        label: "Data and geography",
        text: "Comparisons need compatible boundaries and reporting dates. The source and publication date give readers a way to check the comparison.",
      },
      {
        label: "What is being tested",
        text: "The development slice ties dataset ingestion, mapped data, saved areas and notifications together.",
      },
      {
        label: "Next question",
        text: "Can a notification distinguish a change in the data from a change in the source’s reporting boundaries?",
      },
    ],
    limitations:
      "The example describes the development slice. Coverage and update cadence depend on the source dataset.",
  },
  madeleydesignos: {
    audience:
      "An internal studio tool for getting from a note or a task to a usable plan for today.",
    exampleTitle: "From a quick capture to the weekly review",
    example: [
      {
        label: "Capture",
        text: "Save a follow-up about a project without interrupting the work in front of you.",
      },
      {
        label: "Today",
        text: "Decide whether the follow-up needs action today or belongs with work already tracked in Linear.",
      },
      {
        label: "Weekly review",
        text: "Check which follow-ups are still open and keep useful project notes with the rest of the context in Obsidian.",
      },
    ],
    steps: [
      {
        label: "Notes and tasks",
        text: "Obsidian holds notes and context; Linear tracks project work. The studio tool brings that context into daily planning.",
      },
      {
        label: "What is being tested",
        text: "The alpha focuses on the Today view and the bridge to Obsidian. The weekly review example describes the broader workflow.",
      },
      {
        label: "Next question",
        text: "Can a follow-up stay easy to find without copying the same information into a note, a task and a daily plan?",
      },
    ],
    limitations:
      "This is an internal alpha. The Today view and Obsidian bridge are the published focus; the wider workflow shows where the tool is headed.",
  },
  "ai-structures": {
    audience:
      "A research test bench for checking how AI assistants handle questions about structural engineering references.",
    exampleTitle: "Find the clause behind a steel-design answer",
    example: [
      {
        label: "Question",
        text: "Ask which Eurocode 3 passage discusses the limit state you are reviewing.",
      },
      {
        label: "Citation",
        text: "Compare the retrieved passage with the answer and check that the reference matches the edition and situation.",
      },
      {
        label: "Review",
        text: "Record missing, irrelevant or contradictory references. An unsupported answer belongs in the evaluation set, not the report.",
      },
    ],
    steps: [
      {
        label: "Retrieval",
        text: "The prototype tests whether a question can find the relevant source passage. The answer is reviewed alongside the passage, not in isolation.",
      },
      {
        label: "What is being tested",
        text: "Check whether the citation supports the claim and whether the assistant recognises missing evidence. The findings can inform Struxure’s AI assistance.",
      },
      {
        label: "Next question",
        text: "When a passage is relevant but does not settle the question, can the prototype explain what is missing without giving an engineering conclusion?",
      },
    ],
    limitations:
      "Experimental steel calculations are separate from verified engineering software. A cited answer still needs engineering review.",
    related: { label: "Explore Struxure", url: "/forge/struxure" },
  },
}
