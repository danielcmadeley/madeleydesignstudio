// Files sent with an enquiry live in a private R2 bucket. The studio email
// links to them through /api/brief with a signature that expires, so a
// forwarded email doesn't leave the files open for ever.

export const LINK_LIFETIME_SECONDS = 60 * 60 * 24 * 30

const encoder = new TextEncoder()

async function hmac(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  )
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(message)
  )
  return btoa(String.fromCharCode(...new Uint8Array(signature)))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "")
}

export async function signBriefLink(
  origin: string,
  key: string,
  secret: string,
  now = Date.now()
): Promise<string> {
  const exp = Math.floor(now / 1000) + LINK_LIFETIME_SECONDS
  const sig = await hmac(secret, `${key}.${exp}`)
  const params = new URLSearchParams({ key, exp: String(exp), sig })
  return `${origin}/api/brief?${params}`
}

export async function verifyBriefLink(
  params: URLSearchParams,
  secret: string,
  now = Date.now()
): Promise<string | null> {
  const key = params.get("key") ?? ""
  const exp = Number(params.get("exp"))
  const sig = params.get("sig") ?? ""
  if (!key.startsWith("briefs/") || !Number.isFinite(exp) || !sig) return null
  if (exp < Math.floor(now / 1000)) return null
  const expected = await hmac(secret, `${key}.${exp}`)
  if (expected.length !== sig.length) return null
  let diff = 0
  for (let i = 0; i < sig.length; i++)
    diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i)
  return diff === 0 ? key : null
}
