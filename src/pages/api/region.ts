import type { APIRoute } from "astro"
import { currencyForCountry } from "@/lib/pricing"

export const prerender = false

// The visitor's country, from Cloudflare's IP lookup, so /get-your-software
// can show prices in their currency. Nothing is stored.
export const GET: APIRoute = ({ request }) => {
  const cf = (request as Request & { cf?: { country?: string } }).cf
  const country = typeof cf?.country === "string" ? cf.country : ""
  return new Response(
    JSON.stringify({ country, currency: currencyForCountry(country) }),
    {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "private, no-store",
      },
    }
  )
}
