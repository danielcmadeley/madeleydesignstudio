import {
  Body,
  Column,
  Container,
  Font,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components"
import type { ReactNode } from "react"
import {
  colors,
  company,
  fontStack,
  gabaritoFont,
  monoFontFace,
  monoStack,
  SITE_URL,
  stripes,
} from "./brand"

// Shared pieces of the studio's emails, following DESIGN.md: a cream sheet
// ruled into cells, flat red blocks, square corners, drawn arrows (PNG, since
// email clients don't render SVG) and the red footer card as the sign-off.

export const WIDTH = 600

export function EmailShell({
  preview,
  children,
}: {
  preview: string
  children: ReactNode
}) {
  return (
    <Html lang="en-GB">
      <Head>
        <Font {...gabaritoFont} />
        {/* Not a second <Font>: that component also sets a global
            "* { font-family }" rule, which would override Gabarito. */}
        <style>{monoFontFace}</style>
        <meta name="color-scheme" content="light only" />
        <meta name="supported-color-schemes" content="light" />
      </Head>
      <Preview>{preview}</Preview>
      <Body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: colors.cream,
          fontFamily: fontStack,
          color: colors.ink,
        }}
      >
        {/* Font set on the container table too: in quirks mode (and some
            clients) tables don't inherit the font from <body>. */}
        <Container
          style={{
            maxWidth: `${WIDTH}px`,
            padding: "24px 12px 32px",
            fontFamily: fontStack,
            color: colors.ink,
          }}
        >
          {children}
        </Container>
        <Stripes />
      </Body>
    </Html>
  )
}

// The site header in miniature: logo mark and wordmark in a cream cell, with
// the last cell in solid studio red.
export function Masthead({ status }: { status: string }) {
  return (
    <Section
      style={{
        borderTop: `1px solid ${colors.brandRed}`,
        borderBottom: `1px solid ${colors.brandRed}`,
      }}
    >
      <Row>
        <Column
          style={{
            padding: "11px 8px 11px 0",
            verticalAlign: "middle",
            whiteSpace: "nowrap" as const,
          }}
        >
          <Link href={SITE_URL} style={{ textDecoration: "none" }}>
            <Img
              src={`${SITE_URL}/apple-touch-icon.png`}
              width="24"
              height="24"
              alt=""
              style={{
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: "7px",
              }}
            />
            <span
              style={{
                verticalAlign: "middle",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "-0.01em",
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
            width: "1%",
            padding: "0 12px",
            backgroundColor: colors.brandRed,
            verticalAlign: "middle",
            whiteSpace: "nowrap" as const,
          }}
        >
          <Text
            style={{
              margin: 0,
              fontSize: "12px",
              fontWeight: 500,
              lineHeight: "48px",
              color: colors.cream,
            }}
          >
            {status}
          </Text>
        </Column>
      </Row>
    </Section>
  )
}

// One statement per email, in heavy Gabarito.
export function Statement({
  children,
  body,
}: {
  children: ReactNode
  body?: ReactNode
}) {
  return (
    <Section style={{ padding: "48px 0 40px" }}>
      <Text
        style={{
          margin: 0,
          fontSize: "38px",
          lineHeight: "1.02",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          color: colors.ink,
        }}
      >
        {children}
      </Text>
      {body ? (
        <Text
          style={{
            margin: "18px 0 0",
            maxWidth: "52ch",
            fontSize: "17px",
            lineHeight: "1.6",
            color: colors.ink,
          }}
        >
          {body}
        </Text>
      ) : null}
    </Section>
  )
}

// A raised sand cell of label/value rows divided by shared peach rules.
export function DetailCell({
  title,
  rows,
  children,
}: {
  title: string
  rows: { label: string; value: ReactNode; mono?: boolean }[]
  children?: ReactNode
}) {
  return (
    <Section
      style={{
        backgroundColor: colors.sand,
        border: `1px solid ${colors.hairline}`,
        padding: "24px 24px 8px",
      }}
    >
      <Text
        style={{
          margin: "0 0 16px",
          fontSize: "22px",
          lineHeight: "1.15",
          fontWeight: 500,
          letterSpacing: "-0.01em",
          color: colors.ink,
        }}
      >
        {title}
      </Text>
      {rows.map((row) => (
        <Row key={row.label} style={{ borderTop: `1px solid ${colors.peach}` }}>
          <Column
            style={{
              width: "150px",
              padding: "12px 12px 12px 0",
              verticalAlign: "top",
            }}
          >
            <Text
              style={{
                margin: 0,
                fontSize: "14px",
                lineHeight: "1.5",
                color: colors.mute,
              }}
            >
              {row.label}
            </Text>
          </Column>
          <Column style={{ padding: "12px 0", verticalAlign: "top" }}>
            <Text
              style={{
                margin: 0,
                fontSize: row.mono ? "14px" : "16px",
                lineHeight: "1.5",
                fontFamily: row.mono ? monoStack : fontStack,
                color: colors.ink,
              }}
            >
              {row.value}
            </Text>
          </Column>
        </Row>
      ))}
      {children}
    </Section>
  )
}

// A quoted message: a studio red rule down the left edge.
export function Quote({ label, text }: { label: string; text: string }) {
  return (
    <Section
      style={{ borderTop: `1px solid ${colors.peach}`, padding: "12px 0 16px" }}
    >
      <Text
        style={{
          margin: 0,
          fontSize: "14px",
          lineHeight: "1.5",
          color: colors.mute,
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          margin: "10px 0 0",
          padding: "2px 0 2px 14px",
          borderLeft: `2px solid ${colors.brandRed}`,
          fontSize: "16px",
          lineHeight: "1.6",
          color: colors.ink,
          whiteSpace: "pre-wrap" as const,
        }}
      >
        {text}
      </Text>
    </Section>
  )
}

// Primary button: studio red, cream text, 4px corners and a drawn arrow.
export function PrimaryButton({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      style={{
        display: "inline-block",
        backgroundColor: colors.brandRed,
        color: colors.cream,
        borderRadius: "4px",
        padding: "11px 16px",
        fontSize: "15px",
        fontWeight: 500,
        lineHeight: "24px",
        textDecoration: "none",
      }}
    >
      <span style={{ verticalAlign: "middle" }}>{children}</span>
      <Img
        src={`${SITE_URL}/email/arrow-cream.png`}
        width="20"
        height="20"
        alt=""
        style={{
          display: "inline-block",
          verticalAlign: "middle",
          marginLeft: "10px",
        }}
      />
    </Link>
  )
}

// The site's red footer card: wordmark, small print and the registered details.
export function FooterCard({ children }: { children: ReactNode }) {
  const small = {
    margin: "0 0 10px",
    fontSize: "13px",
    lineHeight: "1.6",
    color: colors.cream,
  }
  return (
    <Section
      style={{
        marginTop: "32px",
        backgroundColor: colors.brandRed,
        borderRadius: "14px",
        padding: "32px 24px 24px",
      }}
    >
      <Text
        style={{
          margin: "0 0 20px",
          fontSize: "34px",
          lineHeight: "1",
          fontWeight: 700,
          letterSpacing: "-0.035em",
          color: colors.cream,
        }}
      >
        madeleydesign
        <wbr />
        studio.
      </Text>
      <Text style={small}>{children}</Text>
      <Text
        style={{
          ...small,
          margin: "18px 0 0",
          fontFamily: monoStack,
          fontSize: "11px",
          lineHeight: "1.7",
        }}
      >
        {company.name} · Registered in {company.registeredIn}, company no.{" "}
        {company.number} · Registered office: {company.registeredOffice}
        <br />
        <Link
          href={`${SITE_URL}/privacy`}
          style={{ color: colors.cream, textDecoration: "underline" }}
        >
          Privacy notice
        </Link>
      </Text>
    </Section>
  )
}

export function Stripes() {
  return (
    <Section>
      {stripes.map((colour) => (
        <Row key={colour}>
          <Column
            style={{
              height: "12px",
              lineHeight: "12px",
              fontSize: "1px",
              backgroundColor: colour,
            }}
          >
            &nbsp;
          </Column>
        </Row>
      ))}
    </Section>
  )
}
