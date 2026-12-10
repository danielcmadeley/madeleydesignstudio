import { Column, Img, Link, Row, Section, Text } from "@react-email/components"
import { offerActive, offerPercent } from "@/lib/pricing"
import { colors, pipelineTones, SITE_URL } from "./brand"
import {
  DetailCell,
  EmailShell,
  FooterCard,
  Masthead,
  PrimaryButton,
  Quote,
  Statement,
} from "./parts"

// Sent to the person who filled in the get-your-software form, as a receipt.
// The site promises "no auto-responder sales funnel", so this says plainly
// that it's automatic and that the real reply comes from a person.

export interface EnquiryConfirmationEmailProps {
  name: string
  company?: string
  needs: string[]
  size?: string
  extras?: string
  budget: string
  timeline: string
  message: string
  country?: string
  estimate?: string
  route?: "project" | "question"
  fileNames?: string[]
  bookingUrl: string
}

const steps = [
  {
    title: "We read it properly",
    body: "This receipt is automatic, so you know your enquiry arrived. Everything after it comes from a person.",
  },
  {
    title: "We reply within two working days",
    body: "Usually with a few questions, sometimes with a frank “you don't need us”.",
  },
  {
    title: "A short call to shape it",
    body: "If it's a fit, we agree scope in writing before any work starts.",
  },
]

export default function EnquiryConfirmationEmail({
  name,
  company = "",
  needs,
  size = "",
  extras = "",
  budget,
  timeline,
  message,
  country = "",
  estimate = "",
  route = "project",
  fileNames = [],
  bookingUrl,
}: EnquiryConfirmationEmailProps) {
  const firstName = name.split(/\s+/)[0] || name
  const question = route === "question"
  const rows = [
    { label: "Company", value: company },
    { label: "Based in", value: country },
    { label: "Building", value: needs.join(", ") },
    { label: "Size", value: size },
    { label: "Extras", value: extras },
    { label: "Rough estimate", value: estimate, mono: true },
    { label: "Your budget", value: budget, mono: true },
    { label: "When to start", value: timeline },
    {
      label: fileNames.length === 1 ? "File" : "Files",
      value: fileNames.join(", "),
    },
  ].filter((row) => row.value)

  return (
    <EmailShell preview="We've got your enquiry. A person will reply within two working days.">
      <Masthead status="enquiry received" />

      <Statement body="Your enquiry has reached the studio. You'll hear back from a person within two working days. If you think of anything else, just reply to this email.">
        Thanks, {firstName}.
        <br />
        We've got it.
      </Statement>

      <DetailCell title="What you sent" rows={rows}>
        {message ? (
          <Quote
            label={question ? "Your question" : "What you're working around"}
            text={message}
          />
        ) : null}
        {estimate ? (
          <Text
            style={{
              margin: "4px 0 16px",
              fontSize: "13px",
              lineHeight: "1.5",
              color: colors.mute,
            }}
          >
            {`The estimate is a range, not a quote.${offerActive ? ` It includes ${offerPercent}% off list prices.` : ""} No VAT is added. A short Shape sprint turns it into a fixed price.`}
          </Text>
        ) : null}
      </DetailCell>

      {/* What happens next: the Forge band's pipeline on charcoal. The bar
          fills stage by stage and the last stage is studio red. */}
      <Section
        style={{
          marginTop: "32px",
          backgroundColor: colors.charcoal,
          padding: "36px 20px 12px",
        }}
      >
        <Text
          style={{
            margin: "0 0 28px",
            fontSize: "30px",
            lineHeight: "1.1",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            color: colors.cream,
          }}
        >
          What happens next.
        </Text>
        {steps.map((step, index) => {
          const last = index === steps.length - 1
          return (
            <Section key={step.title} style={{ marginBottom: "24px" }}>
              <Section
                style={{
                  height: "8px",
                  lineHeight: "8px",
                  fontSize: "1px",
                  backgroundColor: last
                    ? colors.brandRed
                    : pipelineTones[index],
                }}
              >
                &nbsp;
              </Section>
              <Text
                style={{
                  margin: "14px 0 0",
                  fontSize: "19px",
                  lineHeight: "1.25",
                  fontWeight: 500,
                  color: last ? colors.cream : colors.peach,
                }}
              >
                {step.title}
              </Text>
              <Text
                style={{
                  margin: "6px 0 0",
                  fontSize: "15px",
                  lineHeight: "1.55",
                  color: colors.creamOnCharcoal,
                }}
              >
                {step.body}
              </Text>
            </Section>
          )
        })}

        {/* Prefer to talk? A sand card like Go deeper's featured route, with
            the one piece of pixel art. */}
        <Section
          style={{
            backgroundColor: colors.sand,
            margin: "8px 0 20px",
            padding: "20px",
          }}
        >
          <Row>
            <Column
              style={{
                width: "72px",
                verticalAlign: "top",
                paddingRight: "18px",
              }}
            >
              <Img
                src={`${SITE_URL}/email/chat.png`}
                width="72"
                height="60"
                alt=""
                style={{ imageRendering: "pixelated" as const }}
              />
            </Column>
            <Column style={{ verticalAlign: "top" }}>
              <Text
                style={{
                  margin: 0,
                  fontSize: "24px",
                  lineHeight: "1.1",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: colors.ink,
                }}
              >
                Prefer to talk?
              </Text>
              <Text
                style={{
                  margin: "8px 0 20px",
                  fontSize: "15px",
                  lineHeight: "1.55",
                  color: colors.ink,
                }}
              >
                Book a free 30-minute call. Bring the spreadsheet: we like
                seeing how things really work.
              </Text>
              <PrimaryButton href={bookingUrl}>Book a call</PrimaryButton>
            </Column>
          </Row>
        </Section>
      </Section>

      <FooterCard>
        You're getting this because you sent an enquiry on{" "}
        <Link
          href={SITE_URL}
          style={{ color: colors.cream, textDecoration: "underline" }}
        >
          madeleydesignstudio.com
        </Link>
        . It's a one-off: we won't add you to a mailing list.
      </FooterCard>
    </EmailShell>
  )
}

EnquiryConfirmationEmail.PreviewProps = {
  name: "Jane Smith",
  company: "Smith & Co",
  needs: ["Custom software"],
  size: "Medium",
  extras: "integrations, sign-in and roles",
  estimate: "£27k–£55k · 10–15 weeks",
  country: "United Kingdom",
  fileNames: ["analysis-workflow.xlsx"],
  budget: "£20k–£50k",
  timeline: "In 1–3 months",
  message:
    "We run a structural engineering practice and keep working around our analysis tooling.\n\nLooking for something that plugs into our existing workflow.",
  bookingUrl: "https://cal.com/madeleydesignstudio",
} satisfies EnquiryConfirmationEmailProps
