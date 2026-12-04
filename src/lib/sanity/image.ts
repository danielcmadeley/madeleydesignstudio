import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url"
import { sanityClient } from "sanity:client"

const builder = createImageUrlBuilder(sanityClient)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

export function imageUrl(
  source: SanityImageSource | null | undefined,
  width?: number,
  quality = 80
) {
  if (!source) return ""
  let image = urlFor(source).auto("format").fit("max").quality(quality)
  if (width) image = image.width(width)
  return image.url()
}

export function imageSrcSet(
  source: SanityImageSource | null | undefined,
  widths: number[],
  quality = 80
) {
  if (!source) return ""
  // fit("max") never upscales, so cap candidates at the intrinsic width:
  // otherwise e.g. "1920w" would label a 1716px file and mislead the browser.
  const intrinsic = imageDimensions(source)?.width
  const candidates = intrinsic
    ? [...new Set([...widths.filter((w) => w < intrinsic), intrinsic])]
    : widths
  return candidates
    .map((width) => `${imageUrl(source, width, quality)} ${width}w`)
    .join(", ")
}

// Social share cards are 1200×630. Photos are cropped to fit; transparent
// PNG illustrations are padded on cream instead (the builder would otherwise
// crop the top and bottom off square art). JPEG so every crawler reads it.
export const OG_IMAGE_SIZE = { width: 1200, height: 630 }

export function ogImageUrl(source: SanityImageSource | null | undefined) {
  if (!source) return undefined
  const base = urlFor(source)
  const illustration = /\.png(\?|$)/.test(base.url())
  return (
    illustration ? base.ignoreImageParams().fit("fill").bg("f8eacd") : base
  )
    .width(OG_IMAGE_SIZE.width)
    .height(OG_IMAGE_SIZE.height)
    .format("jpg")
    .quality(85)
    .url()
}

// Sanity asset filenames encode intrinsic size, e.g. …-2912x1632.png
export function imageDimensions(
  source: SanityImageSource | null | undefined
): { width: number; height: number } | undefined {
  if (!source) return undefined
  const match = urlFor(source)
    .url()
    .match(/-(\d+)x(\d+)\.\w+/)
  if (!match) return undefined
  return { width: Number(match[1]), height: Number(match[2]) }
}
