import type { CSSProperties, ReactNode } from "react"
import {
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { colors, mono, sans, seeded } from "./theme"

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1)

/** Words that rise out of a mask one after another, like the site headings. */
export function RiseWords({
  text,
  delay = 0,
  stagger = 3,
  style,
  colorFrom,
  highlight,
}: {
  text: string
  delay?: number
  stagger?: number
  style?: CSSProperties
  /** Index of the first word to colour brand red (e.g. "studio."). */
  colorFrom?: number
  /** Words `from`–`to` get a text-selection highlight swept across them
   * between frames `start` and `end`. */
  highlight?: { from: number; to: number; start: number; end: number }
}) {
  const frame = useCurrentFrame()
  const words = text.split(" ")
  const swept = highlight
    ? interpolate(
        frame,
        [highlight.start, highlight.end],
        [0, highlight.to - highlight.from + 1],
        clamp
      )
    : 0
  const fillOf = (i: number) =>
    highlight && i >= highlight.from && i <= highlight.to
      ? Math.min(1, Math.max(0, swept - (i - highlight.from)))
      : 0
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        columnGap: "0.25em",
        ...style,
      }}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          style={{
            display: "inline-block",
            overflow: "hidden",
            paddingBottom: "0.08em",
          }}
        >
          <span
            style={{
              display: "inline-block",
              color:
                fillOf(i) > 0.5
                  ? colors.cream
                  : colorFrom !== undefined && i >= colorFrom
                    ? colors.red
                    : undefined,
              backgroundImage: `linear-gradient(${colors.red}, ${colors.red})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: `${fillOf(i) * 100}% 100%`,
              translate: interpolate(
                frame,
                [delay + i * stagger, delay + i * stagger + 18],
                ["0px 110%", "0px 0%"],
                { ...clamp, easing: easeOut }
              ),
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </div>
  )
}

/** Fades and lifts its children in at `delay`. */
export function FadeUp({
  delay = 0,
  children,
  style,
}: {
  delay?: number
  children: ReactNode
  style?: CSSProperties
}) {
  const frame = useCurrentFrame()
  return (
    <div
      style={{
        opacity: interpolate(frame, [delay, delay + 15], [0, 1], clamp),
        translate: interpolate(
          frame,
          [delay, delay + 20],
          ["0px 30px", "0px 0px"],
          {
            ...clamp,
            easing: easeOut,
          }
        ),
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/** A pixel-art image (keeps hard edges when scaled). */
export function Pixel({ src, style }: { src: string; style?: CSSProperties }) {
  return (
    <Img
      src={staticFile(src)}
      style={{ imageRendering: "pixelated", display: "block", ...style }}
    />
  )
}

/**
 * The pixel cursor, moving through `points` ([frame, x, y] of its tip, in
 * frame pixels) and dipping as it clicks at `clickAt`.
 */
export function Cursor({
  points,
  clickAt,
  width = 90,
}: {
  points: [number, number, number][]
  clickAt?: number
  width?: number
}) {
  const frame = useCurrentFrame()
  const frames = points.map((p) => p[0])
  const move = { ...clamp, easing: Easing.inOut(Easing.cubic) }
  const press =
    clickAt === undefined
      ? 1
      : interpolate(
          frame,
          [clickAt - 3, clickAt, clickAt + 5],
          [1, 0.82, 1],
          clamp
        )
  return (
    <Pixel
      src="pixel/cursor.png"
      style={{
        position: "absolute",
        left: interpolate(frame, frames, points.map((p) => p[1]), move),
        top: interpolate(frame, frames, points.map((p) => p[2]), move),
        width,
        opacity: interpolate(frame, [frames[0], frames[0] + 6], [0, 1], clamp),
        scale: press,
        transformOrigin: "0 0",
      }}
    />
  )
}

/**
 * The stepped strip of red tiles from the site's pixel edge. Tiles pop in
 * from the bottom row up, left to right, starting at `delay`.
 */
export function PixelEdge({
  delay = 0,
  cols = 32,
  height = 180,
  profile,
  style,
}: {
  delay?: number
  cols?: number
  height?: number
  profile?: number[]
  style?: CSSProperties
}) {
  const frame = useCurrentFrame()
  const rand = seeded(7)
  const reds = [
    colors.red,
    "#9E0000",
    "#D41A1A",
    colors.red,
    colors.coral,
    "#C81010",
  ]
  const heights =
    profile ??
    Array.from({ length: cols }, (_, c) => {
      const edge = Math.min(c, cols - 1 - c)
      return edge < 5 ? 3 : edge < 7 ? 2 : 1 + Math.round(rand())
    })
  const tile = 100 / cols
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height,
        ...style,
      }}
    >
      {heights.flatMap((h, col) =>
        Array.from({ length: h }, (_, row) => {
          const r = rand()
          const start = delay + row * 6 + col * 0.6
          const top = row === h - 1 && row > 0
          return (
            <div
              key={`${col}-${row}`}
              style={{
                position: "absolute",
                left: `${col * tile}%`,
                bottom: `${(row / 3) * 100}%`,
                width: `calc(${tile}% + 1px)`,
                height: `calc(${100 / 3}% + 1px)`,
                backgroundColor:
                  top && r < 0.3
                    ? colors.peach
                    : reds[Math.floor(r * reds.length)],
                scale: interpolate(
                  frame,
                  [start, start + 6],
                  ["1 0", "1 1"],
                  clamp
                ),
                transformOrigin: "50% 100%",
              }}
            />
          )
        })
      )}
    </div>
  )
}

/** A field of seeded tile shades — the site's panel texture. */
export function TileField({
  base,
  shades,
  cols = 16,
  rows = 9,
  style,
}: {
  base: string
  shades: string[]
  cols?: number
  rows?: number
  style?: CSSProperties
}) {
  const rand = seeded(base.length * 31 + cols)
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        backgroundColor: base,
        ...style,
      }}
    >
      {Array.from({ length: cols * rows }, (_, i) => (
        <div
          key={i}
          style={{
            backgroundColor: shades[Math.floor(rand() * shades.length)],
          }}
        />
      ))}
    </div>
  )
}

export function Chip({
  children,
  tone = "outline",
  style,
}: {
  children: ReactNode
  tone?: "outline" | "solid" | "cream"
  style?: CSSProperties
}) {
  const tones = {
    outline: { border: `2px solid ${colors.red}`, color: colors.red },
    solid: {
      border: `2px solid ${colors.red}`,
      background: colors.red,
      color: colors.cream,
    },
    cream: {
      border: `2px solid ${colors.cream}`,
      background: colors.cream,
      color: colors.red,
    },
  }
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "14px 26px",
        fontFamily: sans,
        fontSize: 36,
        fontWeight: 500,
        ...tones[tone],
        ...style,
      }}
    >
      {children}
    </span>
  )
}

export function Eyebrow({
  children,
  color = colors.red,
}: {
  children: ReactNode
  color?: string
}) {
  return (
    <div
      style={{
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 26,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color,
      }}
    >
      {children}
    </div>
  )
}

/** A terminal-style line that types itself out. */
export function TypeLine({
  text,
  delay = 0,
  cps = 30,
  style,
}: {
  text: string
  delay?: number
  /** Characters per second. */
  cps?: number
  style?: CSSProperties
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const shown = Math.max(0, Math.floor(((frame - delay) / fps) * cps))
  const cursorOn = Math.floor(frame / 15) % 2 === 0
  return (
    <div style={{ fontFamily: mono, whiteSpace: "pre", ...style }}>
      {text.slice(0, shown)}
      <span style={{ opacity: cursorOn ? 1 : 0 }}>▍</span>
    </div>
  )
}
