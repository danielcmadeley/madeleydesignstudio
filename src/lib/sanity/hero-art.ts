import sites from "@/assets/hero/sites.webp"
import software from "@/assets/hero/software.svg"
import structures from "@/assets/hero/structures.webp"
import type { ImageMetadata } from "astro"
import { getImage } from "astro:assets"

// The original seeded PNGs still exist in Sanity. Replace those six assets
// while honoring any new image an editor selects for either placement.
const replacements = new Map<string, ImageMetadata>([
  ["70d7f640818d700c9f0c4b14bef1bc6f2c7d5334-3432x1024.png", structures],
  ["ace5a52a94a8a2c46d0529c3c6917adaa2b71ce1-3432x1024.png", structures],
  ["683a48858d94050f3518753e50f3e7df662dcba4-3432x1024.png", sites],
  ["17d15ddcc83b9b20aecd3544c94523eadb0799c0-3432x1024.png", sites],
  ["e4320094d925328ef931df77973ee5ae60bf2c3c-3432x1024.png", software],
  ["35eb64c21617dc24b14e08f61e8c51f0dda02509-3432x1024.png", software],
])

export async function replacementHeroArt(
  sanityUrl: string
): Promise<(ImageMetadata & { srcSet?: string }) | undefined> {
  const filename = sanityUrl.split("?")[0].split("/").pop()
  const art = filename && replacements.get(filename)
  if (!art) return undefined
  if (art.format === "svg") return art

  const image = await getImage({
    src: art,
    width: art.width,
    widths: [384, 640, 960, 1440, art.width],
    format: "webp",
    quality: 86,
  })
  return { ...art, src: image.src, srcSet: image.srcSet.attribute }
}
