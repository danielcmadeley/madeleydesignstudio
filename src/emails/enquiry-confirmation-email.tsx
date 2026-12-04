import {
  Body,
  Button,
  Column,
  Container,
  Font,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components"
import {
  colors,
  fontStack,
  gabaritoFont,
  monoStack,
  SITE_URL,
  stripes,
} from "./brand"

// Sent to the person who filled in the get-your-software form, as a receipt.
// The site promises "no auto-responder sales funnel", so this says plainly
// that it's automatic and that the real reply comes from a person.

export interface EnquiryConfirmationEmailProps {
  name: string
  needs: string[]
  budget: string
  timeline: string
  message: string
  bookingUrl: string
}

const label = {
  margin: 0,
  fontFamily: monoStack,
  fontSize: "11px",
  letterSpacing: "0.04em",
  color: colors.brandRed,
}

const value = {
  margin: "4px 0 0",
  fontSize: "15px",
  lineHeight: "1.5",
  color: colors.ink,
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
  needs,
  budget,
  timeline,
  message,
  bookingUrl,
}: EnquiryConfirmationEmailProps) {
  const firstName = name.split(/\s+/)[0] || name
  const summary = [
    { label: "What you need", text: needs.join(", ") },
    { label: "Rough budget", text: budget },
    { label: "When to start", text: timeline },
  ].filter((row) => row.text)

  return (
    <Html lang="en-GB">
      <Head>
        <Font {...gabaritoFont} />
        <meta name="color-scheme" content="light only" />
        <meta name="supported-color-schemes" content="light" />
      </Head>
      <Preview>
        We've got your enquiry. A person will reply within two working days.
      </Preview>
      <Body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: colors.cream,
          fontFamily: fontStack,
          color: colors.ink,
        }}
      >
        <Container style={{ maxWidth: "600px", padding: "24px 12px 0" }}>
          {/* Header bar: a cell grid with hairline borders, like the site. */}
          <Section
            style={{
              border: `1px solid ${colors.brandRed}`,
              borderBottom: "none",
              backgroundColor: colors.cream,
            }}
          >
            <Row>
              <Column
                style={{
                  padding: "12px 14px",
                  verticalAlign: "middle",
                  whiteSpace: "nowrap" as const,
                }}
              >
                <Link
                  href={SITE_URL}
                  style={{ textDecoration: "none", color: colors.ink }}
                >
                  <Img
                    src={`${SITE_URL}/apple-touch-icon.png`}
                    width="24"
                    height="24"
                    alt=""
                    style={{
                      display: "inline-block",
                      verticalAlign: "middle",
                      marginRight: "8px",
                    }}
                  />
                  <span
                    style={{
                      verticalAlign: "middle",
                      fontSize: "15px",
                      fontWeight: 700,
                      color: colors.ink,
                    }}
                  >
                    madeleydesign
                    <span style={{ color: colors.brandRed }}>studio.</span>
                  </span>
                </Link>
              </Column>
              <Column
                style={{
                  width: "124px",
                  padding: "12px 14px",
                  backgroundColor: colors.brandRed,
                  textAlign: "right" as const,
                  verticalAlign: "middle",
                }}
              >
                <Text
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    color: colors.cream,
                    textTransform: "lowercase" as const,
                  }}
                >
                  enquiry received
                </Text>
              </Column>
            </Row>
          </Section>

          {/* Statement */}
          <Section
            style={{
              border: `1px solid ${colors.brandRed}`,
              borderBottom: "none",
              padding: "40px 24px 32px",
            }}
          >
            <Heading
              as="h1"
              style={{
                margin: 0,
                fontSize: "34px",
                lineHeight: "1.08",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: colors.ink,
              }}
            >
              Thanks, {firstName}.
              <br />
              We've got it.
            </Heading>
            <Text
              style={{
                margin: "16px 0 0",
                fontSize: "17px",
                lineHeight: "1.55",
                color: colors.ink,
              }}
            >
              Your enquiry has reached the studio. You'll hear back from a
              person within two working days. If you think of anything else,
              just reply to this email.
            </Text>
          </Section>

          {/* What you sent */}
          <Section
            style={{
              border: `1px solid ${colors.brandRed}`,
              borderBottom: "none",
              backgroundColor: colors.sand,
              padding: "24px",
            }}
          >
            <Text
              style={{
                margin: "0 0 16px",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
                color: colors.ink,
              }}
            >
              What you sent
            </Text>
            {summary.map((row) => (
              <Section
                key={row.label}
                style={{
                  borderTop: `1px solid ${colors.hairline}`,
                  padding: "12px 0",
                }}
              >
                <Text style={label}>{row.label}</Text>
                <Text style={value}>{row.text}</Text>
              </Section>
            ))}
            {message ? (
              <Section
                style={{
                  borderTop: `1px solid ${colors.hairline}`,
                  padding: "12px 0 0",
                }}
              >
                <Text style={label}>What you're working around</Text>
                <Text
                  style={{
                    ...value,
                    margin: "8px 0 0",
                    paddingLeft: "12px",
                    borderLeft: `2px solid ${colors.brandRed}`,
                    whiteSpace: "pre-wrap" as const,
                  }}
                >
                  {message}
                </Text>
              </Section>
            ) : null}
          </Section>

          {/* What happens next */}
          <Section
            style={{
              border: `1px solid ${colors.brandRed}`,
              borderBottom: "none",
              padding: "28px 24px 12px",
            }}
          >
            <Text
              style={{
                margin: "0 0 8px",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
                color: colors.ink,
              }}
            >
              What happens next
            </Text>
            {steps.map((step, index) => (
              <Row key={step.title} style={{ marginBottom: "16px" }}>
                <Column style={{ width: "40px", verticalAlign: "top" }}>
                  <Text
                    style={{
                      margin: "2px 0 0",
                      width: "24px",
                      height: "24px",
                      lineHeight: "24px",
                      borderRadius: "12px",
                      border: `1px solid ${colors.brandRed}`,
                      textAlign: "center" as const,
                      fontSize: "12px",
                      color: colors.brandRed,
                    }}
                  >
                    {index + 1}
                  </Text>
                </Column>
                <Column style={{ verticalAlign: "top" }}>
                  <Text
                    style={{
                      margin: 0,
                      fontSize: "16px",
                      fontWeight: 700,
                      color: colors.ink,
                    }}
                  >
                    {step.title}
                  </Text>
                  <Text
                    style={{
                      margin: "4px 0 0",
                      fontSize: "14px",
                      lineHeight: "1.5",
                      color: colors.mute,
                    }}
                  >
                    {step.body}
                  </Text>
                </Column>
              </Row>
            ))}
          </Section>

          {/* Book a call: an edge-to-edge red cell, like the hero CTA rows. */}
          <Section
            style={{
              backgroundColor: colors.brandRed,
              border: `1px solid ${colors.brandRed}`,
              padding: "28px 24px",
            }}
          >
            <Text
              style={{
                margin: 0,
                fontSize: "22px",
                lineHeight: "1.2",
                fontWeight: 700,
                color: colors.cream,
              }}
            >
              Prefer to talk?
            </Text>
            <Text
              style={{
                margin: "8px 0 20px",
                fontSize: "15px",
                lineHeight: "1.5",
                color: colors.cream,
              }}
            >
              Book a free 30-minute call. Bring the spreadsheet — we like seeing
              how things really work.
            </Text>
            <Button
              href={bookingUrl}
              style={{
                backgroundColor: colors.cream,
                color: colors.brandRed,
                fontSize: "15px",
                fontWeight: 600,
                padding: "12px 18px",
                borderRadius: "4px",
                textDecoration: "none",
              }}
            >
              Book a call →
            </Button>
          </Section>

          {/* Small print */}
          <Section style={{ padding: "24px 4px 28px" }}>
            <Text
              style={{
                margin: 0,
                fontSize: "12px",
                lineHeight: "1.6",
                color: colors.mute,
              }}
            >
              You're getting this because you sent an enquiry on{" "}
              <Link href={SITE_URL} style={{ color: colors.brandRed }}>
                madeleydesignstudio.com
              </Link>
              . It's a one-off: we won't add you to a mailing list. Read how we
              handle your details in our{" "}
              <Link
                href={`${SITE_URL}/privacy`}
                style={{ color: colors.brandRed }}
              >
                privacy notice
              </Link>
              .
            </Text>
          </Section>
        </Container>

        {/* The site's footer stripes. */}
        <Section>
          {stripes.map((colour) => (
            <Row key={colour}>
              <Column
                style={{
                  height: "12px",
                  lineHeight: "12px",
                  backgroundColor: colour,
                }}
              >
                &nbsp;
              </Column>
            </Row>
          ))}
        </Section>
      </Body>
    </Html>
  )
}

EnquiryConfirmationEmail.PreviewProps = {
  name: "Jane Smith",
  needs: ["AEC tools", "AI tools"],
  budget: "£10k–£30k",
  timeline: "In 1–3 months",
  message:
    "We run a structural engineering practice and keep working around our analysis tooling.\n\nLooking for something that plugs into our existing workflow.",
  bookingUrl: "https://cal.com/madeleydesignstudio",
} satisfies EnquiryConfirmationEmailProps
