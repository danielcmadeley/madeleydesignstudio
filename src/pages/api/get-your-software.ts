import type { APIRoute } from "astro"
import { RESEND_API_KEY } from "astro:env/server"
import { env } from "cloudflare:workers"
import { Resend } from "resend"
import EnquiryConfirmationEmail from "@/emails/enquiry-confirmation-email"
import InquiryEmail, { type BriefFile } from "@/emails/inquiry-email"
import { signBriefLink } from "@/lib/brief-links"
import { countryName } from "@/lib/countries"
import { isCurrency } from "@/lib/pricing"

export const prerender = false

const TO_EMAIL = "daniel@madeleydesignstudio.com"
// From-address domain must stay verified in Resend (resend.com/domains).
const FROM_EMAIL = "madeleydesignstudio <daniel@madeleydesignstudio.com>"
const BOOKING_URL = "https://cal.com/madeleydesignstudio"

// Options are edited in Sanity, so the API checks shape and length rather
// than a fixed list.
const MAX_OPTION_LENGTH = 80
const MAX_FILES = 3
const MAX_FILE_BYTES = 10 * 1024 * 1024
const FILE_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  csv: "text/csv",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
}

type Bindings = { BRIEFS?: R2Bucket; BRIEF_LINK_SECRET?: string }

class InputError extends Error {}

// Fetch from the page asks for JSON; a form posted without JavaScript gets a
// page back instead.
const wantsJson = (request: Request) =>
  (request.headers.get("Accept") ?? "").includes("application/json")

function reply(request: Request, status: number, error?: string): Response {
  if (wantsJson(request)) {
    return new Response(JSON.stringify(error ? { error } : { ok: true }), {
      status,
      headers: { "Content-Type": "application/json" },
    })
  }
  if (!error) {
    return new Response(null, {
      status: 303,
      headers: { Location: "/get-your-software/sent" },
    })
  }
  const safe = error.replace(/[<>&]/g, "")
  return new Response(
    `<!doctype html><meta charset="utf-8"><title>Enquiry not sent</title><body style="font-family:sans-serif;max-width:560px;margin:4rem auto;padding:0 1.5rem;line-height:1.6;color:#353535;background:#f8eacd"><h1>Your enquiry wasn't sent</h1><p>${safe}</p><p><a href="javascript:history.back()" style="color:#ba0000">Go back and try again</a>, or email <a href="mailto:${TO_EMAIL}" style="color:#ba0000">${TO_EMAIL}</a>.</p></body>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } }
  )
}

type Fields = {
  get: (name: string) => unknown
  getAll: (name: string) => unknown[]
}

async function readFields(
  request: Request
): Promise<{ fields: Fields; files: File[] }> {
  const type = request.headers.get("Content-Type") ?? ""
  if (type.includes("application/json")) {
    const body: unknown = await request.json()
    if (typeof body !== "object" || body === null || Array.isArray(body))
      throw new InputError("Invalid request body.")
    const record = body as Record<string, unknown>
    return {
      fields: {
        get: (name) => record[name],
        getAll: (name) => {
          const v = record[name]
          return Array.isArray(v) ? v : v == null ? [] : [v]
        },
      },
      files: [],
    }
  }
  const data = await request.formData()
  const files = data
    .getAll("files")
    .filter(
      (f): f is File =>
        typeof f === "object" &&
        f !== null &&
        "arrayBuffer" in f &&
        (f as File).size > 0
    )
  return { fields: data as unknown as Fields, files }
}

const safeName = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/[^\w.\- ]+/g, "")
    .replace(/\s+/g, "-")
    .slice(-100) || "file"

export const POST: APIRoute = async ({ request, url }) => {
  let fields: Fields
  let incoming: File[]
  try {
    ;({ fields, files: incoming } = await readFields(request))
  } catch {
    return reply(request, 400, "Invalid request body.")
  }

  // Honeypot: real users never fill this hidden field.
  if (fields.get("website")) return reply(request, 200)

  const text = (name: string, max = 5000) => {
    const v = fields.get(name)
    return typeof v === "string" ? v.trim().slice(0, max) : ""
  }
  const option = (name: string) => {
    const v = text(name, MAX_OPTION_LENGTH + 1)
    return v.length <= MAX_OPTION_LENGTH ? v : ""
  }

  const route = text("route") === "question" ? "question" : "project"
  const name = text("name", 201)
  const email = text("email", 321)
  const company = text("company", 200)
  const message = text("message", 5001) || text("question", 5001)
  const type = option("type")
  // Older clients sent several "needs"; the conversation sends one type.
  const needs = type
    ? [type]
    : fields
        .getAll("needs")
        .filter(
          (v): v is string =>
            typeof v === "string" && v.length <= MAX_OPTION_LENGTH
        )
        .slice(0, 8)
  const sizeRaw = option("size")
  const size =
    sizeRaw === "unsure"
      ? "Not sure"
      : sizeRaw
        ? sizeRaw[0].toUpperCase() + sizeRaw.slice(1)
        : ""
  const extras = text("extrasLabels", 300)
  const budget = option("budget")
  const timeline = option("timeline")
  const estimate = text("estimate", 40)
  const estimateWeeks = text("estimateWeeks", 40)
  const currencyRaw = text("currency", 3)
  const currency = isCurrency(currencyRaw) ? currencyRaw : ""
  const countryCode = text("country", 2).toUpperCase()
  const country = text("countryName", 80) || countryName(countryCode)
  const detected = countryName(text("detectedCountry", 2))

  if (!name || name.length > 200)
    return reply(request, 400, "Please provide your name.")
  if (!email || email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return reply(request, 400, "Please provide a valid email address.")
  if (message.length > 5000) return reply(request, 400, "Message is too long.")
  if (route === "question" && !message)
    return reply(request, 400, "Please write your question.")

  if (incoming.length > MAX_FILES)
    return reply(request, 400, `Please send up to ${MAX_FILES} files.`)
  for (const file of incoming) {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? ""
    if (!FILE_TYPES[ext])
      return reply(
        request,
        400,
        `${file.name} isn't a PDF, Word, Excel or image file.`
      )
    if (file.size > MAX_FILE_BYTES)
      return reply(request, 400, `${file.name} is over 10 MB.`)
  }

  if (!RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not configured.")
    return reply(
      request,
      500,
      "Email is not configured yet. Please try again later."
    )
  }

  // Store files first, so the studio email can link to them.
  const briefFiles: BriefFile[] = []
  if (incoming.length) {
    const bindings = env as unknown as Bindings
    if (!bindings.BRIEFS || !bindings.BRIEF_LINK_SECRET) {
      console.error("BRIEFS bucket or BRIEF_LINK_SECRET is not configured.")
      return reply(
        request,
        500,
        `File uploads aren't available right now. Please send without files, or email them to ${TO_EMAIL}.`
      )
    }
    const month = new Date().toISOString().slice(0, 7)
    const folder = `briefs/${month}/${crypto.randomUUID()}`
    try {
      for (const file of incoming) {
        const ext = file.name.split(".").pop()!.toLowerCase()
        const key = `${folder}/${safeName(file.name)}`
        await bindings.BRIEFS.put(key, await file.arrayBuffer(), {
          httpMetadata: { contentType: FILE_TYPES[ext] },
          customMetadata: { enquiryFrom: email },
        })
        briefFiles.push({
          name: file.name,
          size: file.size,
          url: await signBriefLink(url.origin, key, bindings.BRIEF_LINK_SECRET),
        })
      }
    } catch (error) {
      console.error("R2 upload failed:", error)
      return reply(
        request,
        500,
        "We couldn't upload your files. Please try again, or send without them."
      )
    }
  }

  const resend = new Resend(RESEND_API_KEY)
  const details = {
    name,
    company,
    needs,
    size,
    extras,
    budget,
    timeline,
    message,
    country,
    estimate: estimate
      ? `${estimate}${estimateWeeks ? ` · ${estimateWeeks}` : ""}`
      : "",
  }

  const subject =
    route === "question"
      ? `New question — ${name}`
      : `New enquiry — ${needs.join(", ") || "not sure yet"} — ${name}`
  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: [TO_EMAIL],
    replyTo: email,
    subject,
    react: InquiryEmail({
      ...details,
      email,
      route,
      files: briefFiles,
      currency: currency ? currency.toUpperCase() : "",
      detectedCountry: detected,
    }),
  })

  if (error) {
    console.error("Resend error:", error)
    return reply(
      request,
      500,
      "Something went wrong sending your enquiry. Please try again."
    )
  }

  // Receipt for the sender. Best effort: the enquiry has already reached the
  // studio, so a failure here is logged rather than shown as an error.
  const receipt = await resend.emails.send({
    from: FROM_EMAIL,
    to: [email],
    replyTo: TO_EMAIL,
    subject:
      route === "question"
        ? "We've got your question — madeleydesignstudio"
        : "We've got your enquiry — madeleydesignstudio",
    react: EnquiryConfirmationEmail({
      ...details,
      route,
      fileNames: briefFiles.map((f) => f.name),
      bookingUrl: BOOKING_URL,
    }),
  })
  if (receipt.error) console.error("Resend receipt error:", receipt.error)

  return reply(request, 200)
}
