import { createClient } from "@sanity/client"

/**
 * Worked examples for /work, in the same document shape as the Abacus studies.
 * Each one is tagged "Demonstration". The work index files that tag apart from
 * studio commissions. Re-running replaces these five documents and nothing else.
 *
 * None of these names a client, quotes a testimonial, or reports a measured
 * result. Figures in the copy are illustrative.
 */

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID ?? "a0grmhhc"
const dataset = process.env.PUBLIC_SANITY_DATASET ?? "production"
const token = process.env.SANITY_API_WRITE_TOKEN

if (!token) {
  console.error("Missing SANITY_API_WRITE_TOKEN in .env.")
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2026-03-01",
  useCdn: false,
})

const fact = (key: string, label: string, text: string) => ({
  _key: key,
  _type: "labelledText",
  label,
  text,
})

const section = (key: string, heading: string, paragraphs: string[]) => ({
  _key: key,
  _type: "narrativeSection",
  heading,
  paragraphs,
})

const row = (
  key: string,
  label: string,
  value: string,
  state: "ok" | "pending" | "none"
) => ({
  _key: key,
  _type: "reportRow",
  label,
  value,
  state,
})

const kind = fact("kind", "Kind", "Demonstration")
const clientFact = fact("client", "Client", "None")

const studies = [
  {
    _id: "case-practice-site",
    title: "Practice site: a site the team can edit.",
    slug: "practice-site",
    summary:
      "A worked example of a marketing site for a small practice: a short set of pages, edited in a CMS, handed over so the team can change the words without calling a developer.",
    tags: ["Demonstration", "Marketing sites"],
    facts: [
      kind,
      clientFact,
      fact("service", "Service", "Marketing sites"),
      fact("shows", "Shows", "Pages, editing, handover"),
    ],
    sections: [
      section("brief", "The brief", [
        "A small practice has a site that no longer matches what they sell. Changing a sentence means emailing a developer and waiting. They need the pages a visitor actually uses, and a way to edit those pages themselves.",
        "This is the shape of that job. It is not a commission, and it does not describe a real practice.",
      ]),
      section("work", "The work", [
        "The page list is agreed before anything is built: home, a page for each service, about, and contact. A link named with a service lands on that service, not on a general index.",
        "Copy, images and the sections that already exist are editable. A new kind of section, or a new integration, still needs development. That limit is written down at handover, so the team knows what they can change and what they cannot.",
      ]),
      section("example", "An editing pass", [
        "An editor replaces a lead image and rewrites a paragraph, then checks the search title before publishing. The page structure stays as agreed: the same headings, the same responsive images, the old URLs redirected.",
        "Nothing here is a timed result. It is the pass we would walk through with the team on handover day.",
      ]),
      section("role", "Our role", [
        "The studio agrees the hierarchy, builds the site and the CMS together, and hands over editing access, a short walkthrough and how a release works.",
        "The practice owns the content and the accounts. We do not stay in the middle of every sentence change.",
      ]),
    ],
  },
  {
    _id: "case-product-catalogue",
    title: "Product catalogue: pages an editor can publish.",
    slug: "product-catalogue",
    summary:
      "A worked example of a product catalogue kept as structured content: one template, many products, and an editor who can add or retire a product without a developer.",
    tags: ["Demonstration", "Marketing sites"],
    facts: [
      kind,
      clientFact,
      fact("service", "Service", "Marketing sites"),
      fact("shows", "Shows", "One template, many products"),
    ],
    sections: [
      section("brief", "The brief", [
        "A company sells a range, and the range changes. A page built by hand for every product means every addition is a development job. They need one product template and a place to add the next product.",
        "No company is named. The range below is invented so the shape of the catalogue is visible.",
      ]),
      section("work", "The work", [
        "Each product is a document: name, summary, images, a specification table and a search preview. The index lists them and can filter by group. Publishing a document adds the product. Unpublishing it removes the page, and the old address redirects.",
        "The specification is structured fields, not a spreadsheet pasted into the body, so a column stays a column when the range grows.",
      ]),
      section("example", "An example range", [
        "Say the range has twelve products in three groups. Adding the thirteenth is a new document, filled in against the same fields, then published. Retiring one is the reverse, with a redirect from its old URL.",
        "Twelve, three and thirteen are illustration. They are not a count from a project, and they are not a claim about how fast a page can be published.",
      ]),
      section("role", "Our role", [
        "We design the template and the editing model, build them, and leave a short guide: how to add a product, how to retire one, and what still needs a developer. A new field, a new layout or an integration is still development.",
        "The editor publishes the products. The studio does not have to be in that loop.",
      ]),
    ],
  },
  {
    _id: "case-launch-site",
    title: "Launch site: the same pages, on a phone and a desktop.",
    slug: "launch-site",
    summary:
      "A worked example of a launch site with one set of pages that reads clearly on a phone and on a desktop, and one obvious way to start a conversation.",
    tags: ["Demonstration", "Marketing sites"],
    facts: [
      kind,
      clientFact,
      fact("service", "Service", "Marketing sites"),
      fact("shows", "Shows", "One site, both widths"),
    ],
    sections: [
      section("brief", "The brief", [
        "A team is launching something and has a few weeks. The site has to say what it is, show the offer, and give one way to start. Most of the first visits arrive on a phone. A separate mobile site would mean two things to keep in step.",
        "This is that job as a worked example. There is no launch behind it.",
      ]),
      section("work", "The work", [
        "One site. The first screen states what it is and the next step, on a phone and on a desktop. Longer sections stack on the narrow width and sit in a grid on the wide one. The contact step is the same action in both: a form, or a link to book a call, not a different path.",
        "Type size, tap targets and images are checked at both widths before anything is called finished. The page title and the share card are part of that pass, because the launch will travel as a link.",
      ]),
      section("example", "What gets checked", [
        "The pages we would open, on a phone and then on a desktop: the first screen, one long page, and the contact step. Keyboard focus through the contact step. The title and description a search result would show. The card a shared link would show.",
        "That list is the work. It is not a set of scores, and it is not a result from a launch that happened.",
      ]),
      section("role", "Our role", [
        "The studio shapes the pages, builds them, and checks them at both sizes before handover. The team gets the site, the accounts and a note of what was checked.",
        "After handover, changing the words is theirs. Changing the structure comes back to us.",
      ]),
    ],
  },
  {
    _id: "case-timber-beam-check",
    title: "Timber beam check: a calculation a colleague can rerun.",
    slug: "timber-beam-check",
    summary:
      "A worked example of engineering software that checks a timber beam and writes the working out, so a colleague can rerun it from the inputs rather than from a spreadsheet cell.",
    tags: ["Demonstration", "AEC software"],
    facts: [
      kind,
      clientFact,
      fact("service", "Service", "AEC software"),
      fact("shows", "Shows", "Inputs, working, report"),
    ],
    sections: [
      section("brief", "The brief", [
        "An engineer sizes the same kind of timber beam often enough that a spreadsheet has become the method. The result is a utilisation. The working sits in the cells. A colleague checking it has to reconstruct the calculation before they can agree with it.",
        "The software described here does not exist as a product, and nobody commissioned it. It is an example of the job.",
      ]),
      section("work", "The work", [
        "The inputs are the ones a checker needs: span, loads and their units, material, service class, and the design basis. The check is deterministic. The sheet writes each step in order: the rule, this design’s numbers in it, the value out, and the clause it comes from.",
        "Change an input and the sheet updates together. The engineer still decides whether the assumptions fit the project. The software does not sign the calculation.",
      ]),
      section("example", "An example, with invented figures", [
        "A simply supported beam, span 6.00 m, design load 4.5 kN/m, C24 timber, service class 2, written against EN 1995-1-1. The report below shows bending, shear and deflection, and leaves fire unchecked.",
        "Those utilisations were chosen to show the shape of a report. They are not the output of a verified check, and they are not a design for a beam anyone should build.",
      ]),
      section("role", "Our role", [
        "We agree the cases the tool supports and the worked examples it will be checked against, then build the calculation separately from the page that presents it. The report keeps the inputs and the basis visible.",
        "An engineer reviews the result. Until that review, the sheet is a draft, whatever the software says.",
      ]),
    ],
    report: {
      eyebrow: "Calculation report · illustrative",
      title: "Timber beam B-01",
      basis:
        "Invented figures · EN 1995-1-1 · C24 · Service class 2 · not a design",
      rows: [
        row("span", "Span", "6.00 m", "none"),
        row("load", "Design load", "4.5 kN/m", "none"),
        row("bending", "Bending", "utilisation 0.81", "ok"),
        row("shear", "Shear", "utilisation 0.33", "ok"),
        row("deflection", "Deflection", "utilisation 0.94", "ok"),
        row("fire", "Fire", "not checked", "pending"),
      ],
      note: "Illustrative values, chosen to show the report. Not a verified calculation.",
    },
  },
  {
    _id: "case-pad-schedule",
    title: "Pad schedule: column loads to a foundation schedule.",
    slug: "pad-schedule",
    summary:
      "A worked example of engineering software that takes column loads and sets out a pad schedule a reviewer can follow, one column at a time, back to the load that sized it.",
    tags: ["Demonstration", "AEC software"],
    facts: [
      kind,
      clientFact,
      fact("service", "Service", "AEC software"),
      fact("shows", "Shows", "Loads, factors, pad size"),
    ],
    sections: [
      section("brief", "The brief", [
        "Pad sizes often start in a spreadsheet fed by someone else’s column loads. The loads arrive by email, a factor is easy to apply twice, and the schedule that reaches the drawing does not show which load it came from.",
        "This is a worked example of software for that handoff. It is not the load-takedown tool from the founder’s earlier employment, which is listed separately under prior work, and it is not a commission.",
      ]),
      section("work", "The work", [
        "Each column is a row. The row carries the load cases that reach it, the factors, the design load at the base, the bearing pressure used, and the pad size. Every pad points back to the column and the cases that sized it.",
        "A reviewer can see a missing case, or a factor applied twice, before the schedule is issued. The tool does not decide that the bearing pressure is right for the ground. That stays an engineering judgement, written next to the number.",
      ]),
      section("example", "An example, with invented loads", [
        "Three columns on an assumed bearing pressure of 150 kN/m². C1 arrives at 420 kN and is given a 1.8 m square pad. C2 arrives at 640 kN and a 2.2 m square pad. C3 arrives at 260 kN and a 1.5 m square pad.",
        "The arithmetic is only load divided by pressure, rounded up to a buildable size. It ignores the pad’s own weight, eccentricity and the ground. It is here to show the schedule, not to found a building.",
      ]),
      section("role", "Our role", [
        "We agree which cases the schedule supports, build the summation apart from the page that prints it, and keep the trail on the row. The engineer checks the pressure, the factors and whether every column is on the list.",
        "A schedule like this is ready to review. It is not, by itself, a foundation design.",
      ]),
    ],
    report: {
      eyebrow: "Pad schedule · illustrative",
      title: "Grid A · three columns",
      basis:
        "Invented loads · bearing pressure 150 kN/m² assumed · self-weight ignored · not a design",
      rows: [
        row("c1", "C1 · 420 kN", "1.8 m square", "ok"),
        row("c2", "C2 · 640 kN", "2.2 m square", "ok"),
        row("c3", "C3 · 260 kN", "1.5 m square", "ok"),
        row("bearing", "Bearing pressure", "150 kN/m², assumed", "pending"),
      ],
      note: "Illustrative schedule. Load divided by the assumed pressure and rounded up. Not a verified foundation design.",
    },
  },
]

const documents = studies.map((study) => {
  const { slug, ...rest } = study
  return {
    ...rest,
    _type: "caseStudy",
    slug: { _type: "slug", current: slug },
  }
})

for (const doc of documents) {
  await client.createOrReplace(doc)
  console.log(`replaced ${doc._id}`)
}
