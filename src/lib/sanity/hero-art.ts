import sites from "@/assets/hero/sites.webp"
import software from "@/assets/hero/software.svg"
import structures from "@/assets/hero/structures.svg"
import type { ImageMetadata } from "astro"
import { getImage } from "astro:assets"

interface ReplacementArt {
  image: ImageMetadata
  alt: string
}

// The original seeded PNGs still exist in Sanity. Replace those six assets
// while honoring any new image an editor selects for either placement. Each
// replacement carries a descriptive alt for the screen-reader and image-SEO
// text, since the seeded alts were generic.
const replacements = new Map<string, ReplacementArt>([
  [
    "70d7f640818d700c9f0c4b14bef1bc6f2c7d5334-3432x1024.png",
    {
      image: structures,
      alt: "A steel frame model alongside its grid elevation and a beam-to-column connection detail.",
    },
  ],
  [
    "ace5a52a94a8a2c46d0529c3c6917adaa2b71ce1-3432x1024.png",
    {
      image: structures,
      alt: "A steel frame model alongside its grid elevation and a beam-to-column connection detail.",
    },
  ],
  [
    "683a48858d94050f3518753e50f3e7df662dcba4-3432x1024.png",
    {
      image: sites,
      alt: "A furniture product page shown in a desktop browser and on a phone.",
    },
  ],
  [
    "17d15ddcc83b9b20aecd3544c94523eadb0799c0-3432x1024.png",
    {
      image: sites,
      alt: "A furniture product page shown in a desktop browser and on a phone.",
    },
  ],
  [
    "e4320094d925328ef931df77973ee5ae60bf2c3c-3432x1024.png",
    {
      image: software,
      alt: "A software request queue with an open workshop job and its review history.",
    },
  ],
  [
    "35eb64c21617dc24b14e08f61e8c51f0dda02509-3432x1024.png",
    {
      image: software,
      alt: "A software request queue with an open workshop job and its review history.",
    },
  ],
])

export interface ResolvedHeroArt extends ImageMetadata {
  srcSet?: string
  alt?: string
}

export async function replacementHeroArt(
  sanityUrl: string
): Promise<ResolvedHeroArt | undefined> {
  const filename = sanityUrl.split("?")[0].split("/").pop()
  const replacement = filename && replacements.get(filename)
  if (!replacement) return undefined
  const { image: art, alt } = replacement
  if (art.format === "svg") return { ...art, alt }

  const image = await getImage({
    src: art,
    width: art.width,
    widths: [384, 640, 960, 1440, art.width],
    format: "webp",
    quality: 86,
  })
  return { ...art, src: image.src, srcSet: image.srcSet.attribute, alt }
}
