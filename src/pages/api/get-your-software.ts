import type { APIRoute } from "astro"
import { RESEND_API_KEY } from "astro:env/server"
import { Resend } from "resend"
import EnquiryConfirmationEmail from "@/emails/enquiry-confirmation-email"
import InquiryEmail from "@/emails/inquiry-email"

export const prerender = false

const TO_EMAIL = "daniel@madeleydesignstudio.com"
// From-address domain must stay verified in Resend (resend.com/domains).
const FROM_EMAIL = "madeleydesignstudio <daniel@madeleydesignstudio.com>"
const BOOKING_URL = "https://cal.com/madeleydesignstudio"

// The chip options are edited in Sanity (Get your software page), so the
// API checks shape and length rather than a fixed list.
const MAX_OPTION_LENGTH = 60

interface InquiryPayload {
  name?: unknown
  email?: unknown
  company?: unknown
  needs?: unknown
  budget?: unknown
  timeline?: unknown
  message?: unknown
  website?: unknown
}

function jsonResponse(body: object, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  })
}

export const POST: APIRoute = async ({ request }) => {
  let payload: InquiryPayload
  try {
    const body: unknown = await request.json()
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return jsonResponse({ error: "Invalid request body." }, 400)
    }
    payload = body
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400)
  }

  // Honeypot: real users never fill this hidden field.
  if (payload.website) {
    return jsonResponse({ ok: true }, 200)
  }

  const text = (value: unknown) =>
    typeof value === "string" ? value.trim() : ""
  const name = text(payload.name)
  const email = text(payload.email)
  const company = text(payload.company)
  const message = text(payload.message)

  const option = (value: unknown) =>
    typeof value === "string" && value.trim().length <= MAX_OPTION_LENGTH
      ? value.trim()
      : ""
  const needs = Array.isArray(payload.needs)
    ? payload.needs.map(option).filter(Boolean).slice(0, 8)
    : []
  const budget = option(payload.budget)
  const timeline = option(payload.timeline)

  if (!name || name.length > 200) {
    return jsonResponse({ error: "Please provide your name." }, 400)
  }
  if (
    !email ||
    email.length > 320 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return jsonResponse({ error: "Please provide a valid email address." }, 400)
  }
  if (needs.length === 0) {
    return jsonResponse({ error: "Please tell us what you need." }, 400)
  }
  if (message.length > 5000) {
    return jsonResponse({ error: "Message is too long." }, 400)
  }

  if (!RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not configured.")
    return jsonResponse(
      { error: "Email is not configured yet. Please try again later." },
      500
    )
  }

  const resend = new Resend(RESEND_API_KEY)

  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: [TO_EMAIL],
    replyTo: email,
    subject: `New enquiry — ${needs.join(", ")} — ${name}`,
    react: InquiryEmail({
      name,
      email,
      company,
      needs,
      budget,
      timeline,
      message,
    }),
  })

  if (error) {
    console.error("Resend error:", error)
    return jsonResponse(
      { error: "Something went wrong sending your enquiry. Please try again." },
      500
    )
  }

  // Receipt for the sender. Best effort: the enquiry has already reached the
  // studio, so a failure here is logged rather than shown as an error.
  const receipt = await resend.emails.send({
    from: FROM_EMAIL,
    to: [email],
    replyTo: TO_EMAIL,
    subject: "We've got your enquiry — madeleydesignstudio",
    react: EnquiryConfirmationEmail({
      name,
      needs,
      budget,
      timeline,
      message,
      bookingUrl: BOOKING_URL,
    }),
  })
  if (receipt.error) console.error("Resend receipt error:", receipt.error)

  return jsonResponse({ ok: true }, 200)
}
