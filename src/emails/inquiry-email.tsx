import { Link, Section } from "@react-email/components"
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

export interface InquiryEmailProps {
  name: string
  email: string
  company: string
  needs: string[]
  budget: string
  timeline: string
  message: string
}

export default function InquiryEmail({
  name,
  email,
  company,
  needs,
  budget,
  timeline,
  message,
}: InquiryEmailProps) {
  const firstName = name.split(/\s+/)[0] || name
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
    { label: "What they need", value: needs.join(", ") },
    { label: "Rough budget", value: budget },
    { label: "When to start", value: timeline },
  ].filter((row) => row.value)

  return (
    <EmailShell
      preview={`${name}: ${needs.join(", ")} enquiry via madeleydesignstudio.com`}
    >
      <Masthead status="new enquiry" />

      <Statement
        body={`${company ? `${company} · ` : ""}${needs.join(", ")}. They've been sent a receipt promising a reply within two working days.`}
      >
        {name} wants to build with you.
      </Statement>

      <DetailCell title="The enquiry" rows={rows}>
        {message ? (
          <Quote label="What they're working around" text={message} />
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
        Sent from the get-your-software form on madeleydesignstudio.com.
        Replying to this email goes straight to {firstName}.
      </FooterCard>
    </EmailShell>
  )
}

InquiryEmail.PreviewProps = {
  name: "Jane Smith",
  email: "jane@company.com",
  company: "Company Ltd",
  needs: ["AEC tools", "AI tools"],
  budget: "",
  timeline: "",
  message:
    "We run a structural engineering practice and keep working around our analysis tooling.\n\nLooking for a parametric tool that plugs into our existing workflow.",
} satisfies InquiryEmailProps
