import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions"
import { AbsoluteFill } from "remotion"
import { colors, seeded } from "./theme"

type Props = { cols?: number; rows?: number }

const COLS = 24
const ROWS = 14
const BAND = 0.12

// Each tile gets a threshold: mostly a left-to-right sweep with some jitter,
// so the wipe reads as pixels stepping across, like the site's tile edges.
const rand = seeded(11)
const thresholds = Array.from({ length: COLS * ROWS }, (_, i) => {
  const col = i % COLS
  return (col / COLS) * (1 - BAND) * 0.85 + rand() * 0.15 * (1 - BAND)
})
const fills = thresholds.map(
  () =>
    [colors.red, "#9E0000", colors.coral, colors.peach][Math.floor(rand() * 4)]
)

const PixelWipe = ({
  children,
  presentationDirection,
  presentationProgress: p,
}: TransitionPresentationComponentProps<Props>) => {
  if (presentationDirection === "exiting")
    return <AbsoluteFill>{children}</AbsoluteFill>

  // Tiles whose threshold has passed show the entering scene; tiles in the
  // leading band are drawn as solid brand colours.
  const rects: string[] = []
  const band: { i: number; t: number }[] = []
  thresholds.forEach((t, i) => {
    const x = i % COLS
    const y = Math.floor(i / COLS)
    if (p >= t + BAND)
      rects.push(`<rect x='${x}' y='${y}' width='1.02' height='1.02'/>`)
    else if (p >= t) band.push({ i, t })
  })
  const mask = `url("data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${COLS} ${ROWS}' preserveAspectRatio='none'>${rects.join("")}</svg>`
  )}")`

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          maskImage: mask,
          WebkitMaskImage: mask,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }}
      >
        {children}
      </AbsoluteFill>
      {band.map(({ i }) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${((i % COLS) / COLS) * 100}%`,
            top: `${(Math.floor(i / COLS) / ROWS) * 100}%`,
            width: `calc(${100 / COLS}% + 1px)`,
            height: `calc(${100 / ROWS}% + 1px)`,
            backgroundColor: fills[i],
          }}
        />
      ))}
    </AbsoluteFill>
  )
}

export const pixelWipe = (
  props: Props = {}
): TransitionPresentation<Props> => ({
  component: PixelWipe,
  props,
})
