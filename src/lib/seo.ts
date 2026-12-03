// Shared SEO strings. The visual wordmark is the lowercase "madeleydesignstudio."
// (split in the header), but search and social surfaces use the human-readable
// brand name so titles read naturally in results and share cards.
export const BRAND_NAME = "Madeley Design Studio"

export const HOMEPAGE_TITLE = `${BRAND_NAME} — Software, sites and AI tools for the AEC industry`

// Build a page title. Homepage (no page title) leads with the brand; every other
// page puts its specific title first so it reads clearly in a truncated tab.
export function pageTitle(title: string | undefined): string {
  return title ? `${title} — ${BRAND_NAME}` : HOMEPAGE_TITLE
}

// Keep the meta description inside the ~158 characters search engines surface
// before truncating, without cutting a word in half.
export function truncateDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim()
  if (clean.length <= max) return clean
  return clean.slice(0, max).replace(/\s+\S*$/, "") + "…"
}
