import type { APIRoute } from "astro"
import { env } from "cloudflare:workers"
import { verifyBriefLink } from "@/lib/brief-links"

export const prerender = false

// Serves a file attached to an enquiry, only through a signed, expiring link
// from the studio email.
export const GET: APIRoute = async ({ url }) => {
  const bindings = env as unknown as {
    BRIEFS?: R2Bucket
    BRIEF_LINK_SECRET?: string
  }
  if (!bindings.BRIEFS || !bindings.BRIEF_LINK_SECRET) {
    return new Response("Not available.", { status: 404 })
  }
  const key = await verifyBriefLink(
    url.searchParams,
    bindings.BRIEF_LINK_SECRET
  )
  if (!key)
    return new Response("This link has expired or isn't valid.", {
      status: 403,
    })

  const object = await bindings.BRIEFS.get(key)
  if (!object)
    return new Response("This file is no longer available.", { status: 404 })

  const name = key.split("/").pop() ?? "brief"
  const headers = new Headers()
  object.writeHttpMetadata(headers)
  headers.set(
    "Content-Disposition",
    `attachment; filename="${name.replaceAll('"', "")}"`
  )
  headers.set("Cache-Control", "private, no-store")
  headers.set("X-Content-Type-Options", "nosniff")
  return new Response(object.body, { headers })
}
