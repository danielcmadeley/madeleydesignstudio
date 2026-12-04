import type { StructureResolver } from "sanity/structure"

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site settings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings")
        ),
      S.listItem()
        .title("Home page")
        .child(S.document().schemaType("homePage").documentId("homePage")),
      ...(
        [
          ["studioPage", "Studio page"],
          ["forgePage", "Forge page"],
          ["companyPage", "Company page"],
          ["enquiryPage", "Get your software page"],
          ["journalPage", "Journal page"],
          ["privacyPage", "Privacy notice"],
        ] as const
      ).map(([type, title]) =>
        S.listItem()
          .title(title)
          .child(S.document().schemaType(type).documentId(type))
      ),
      S.divider(),
      S.documentTypeListItem("product").title("Forge products"),
      S.documentTypeListItem("caseStudy").title("Case studies"),
      S.documentTypeListItem("post").title("Journal"),
    ])
