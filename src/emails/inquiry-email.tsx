import { Link, Section } from "@react-email/components"
import { offerActive, offerPercent } from "@/lib/pricing"
import { colors } from "./brand"
import {
  DetailCell,
  EmailShell,
  FooterCard,
  Masthead,
  PrimaryButton,
  Quote,
  Statement,
} from "./parts"

// Sent to the studio for each get-your-software enquiry. Reply-To is the
// sender, so replying to this email answers them directly.

export type BriefFile = { name: string; size: number; url: string }

export interface InquiryEmailProps {
  name: string
  email: string
  company: string
  needs: string[]
  size?: string
  extras?: string
  budget: string
  timeline: string
  message: string
  country?: string
  estimate?: string
  currency?: string
  detectedCountry?: string
  route?: "project" | "question"
  files?: BriefFile[]
}

const fileSize = (bytes: number) =>
  bytes > 1024 * 1024
    ? `${(bytes / 1048576).toFixed(1)} MB`
    : `${Math.ceil(bytes / 1024)} KB`

export default function InquiryEmail({
  name,
  email,
  company,
  needs,
  size = "",
  extras = "",
  budget,
  timeline,
  message,
  country = "",
  estimate = "",
  currency = "",
  detectedCountry = "",
  route = "project",
  files = [],
}: InquiryEmailProps) {
  const firstName = name.split(/\s+/)[0] || name
  const question = route === "question"
  const based =
    country && detectedCountry && country !== detectedCountry
      ? `${country} (browsing from ${detectedCountry})`
      : country ||
        (detectedCountry ? `${detectedCountry} (from their connection)` : "")
  const rows = [
    { label: "Name", value: name },
    {
      label: "Email",
      value: (
        <Link href={`mailto:${email}`} style={{ color: colors.brandRed }}>
          {email}
        </Link>
      ),
      mono: true,
    },
    { label: "Company", value: company },
    { label: "Based in", value: based },
    { label: "Building", value: needs.join(", ") },
    { label: "Size", value: size },
    { label: "Extras", value: extras },
    {
      label: "Their estimate",
      value: estimate
        ? `${estimate}${offerActive ? ` (${offerPercent}% off list prices)` : ""}`
        : "",
      mono: true,
    },
    { label: "Budget", value: budget, mono: true },
    { label: "Currency", value: currency, mono: true },
    { label: "When to start", value: timeline },
    {
      label: files.length === 1 ? "File" : "Files",
      value: files.length ? (
        <>
          {files.map((file, index) => (
            <span key={file.url}>
              {index > 0 ? <br /> : null}
              <Link href={file.url} style={{ color: colors.brandRed }}>
                {file.name}
              </Link>{" "}
              <span style={{ color: colors.mute }}>
                ({fileSize(file.size)})
              </span>
            </span>
          ))}
        </>
      ) : (
        ""
      ),
    },
  ].filter((row) => row.value)

  const summaryLine = question
    ? "They asked a question rather than starting a project."
    : `${company ? `${company} · ` : ""}${needs.join(", ") || "Not sure yet"}${estimate ? ` · ${estimate.split(" · ")[0]}` : ""}.`

  return (
    <EmailShell
      preview={
        question
          ? `${name} has a question via madeleydesignstudio.com`
          : `${name}: ${needs.join(", ") || "new"} enquiry via madeleydesignstudio.com`
      }
    >
      <Masthead status={question ? "new question" : "new enquiry"} />

      <Statement
        body={`${summaryLine} They've been sent a receipt promising a reply within two working days.`}
      >
        {question
          ? `${name} has a question.`
          : `${name} wants to build with you.`}
      </Statement>

      <DetailCell title={question ? "The question" : "The enquiry"} rows={rows}>
        {message ? (
          <Quote
            label={question ? "What they asked" : "What they're working around"}
            text={message}
          />
        ) : null}
      </DetailCell>

      <Section style={{ paddingTop: "28px" }}>
        <PrimaryButton
          href={`mailto:${email}?subject=${encodeURIComponent("Re: your enquiry — madeleydesignstudio")}`}
        >
          Reply to {firstName}
        </PrimaryButton>
      </Section>

      <FooterCard>
        Sent from the get-your-software page on madeleydesignstudio.com.
        Replying to this email goes straight to {firstName}.
        {files.length
          ? " File links work for 30 days; the files are deleted after 12 months."
          : ""}
      </FooterCard>
    </EmailShell>
  )
}

InquiryEmail.PreviewProps = {
  name: "Jane Smith",
  email: "jane@company.com",
  company: "Smith & Co",
  needs: ["Custom software"],
  size: "Medium",
  extras: "integrations, sign-in and roles",
  budget: "£20k–£50k",
  timeline: "In 1–3 months",
  country: "United Kingdom",
  estimate: "£27k–£55k · 10–15 weeks",
  currency: "GBP",
  detectedCountry: "United Kingdom",
  route: "project",
  files: [
    {
      name: "analysis-workflow.xlsx",
      size: 188_416,
      url: "https://madeleydesignstudio.com/api/brief?key=briefs/example",
    },
  ],
  message:
    "We run a structural engineering practice and keep working around our analysis tooling.\n\nLooking for a parametric tool that plugs into our existing workflow.",
} satisfies InquiryEmailProps
