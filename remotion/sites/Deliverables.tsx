import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { easeOut, Eyebrow, Pixel, RiseWords, TileField } from "../components"
import { colors, sans } from "../theme"

// The three deliverables listed for Marketing Sites on the home page.
const items = [
  {
    title: "Astro + Sanity CMS",
    body: "A fast site, with every word editable by your team.",
    icon: "pixel/mac.png",
    iconWidth: 300,
    base: colors.red,
    shades: ["#BA0000", "#C81010", "#A80000", "#D41A1A"],
    ink: colors.cream,
  },
  {
    title: "Design systems",
    body: "Components and tokens, so new pages stay on brand.",
    icon: "pixel/blueprint.png",
    iconWidth: 230,
    base: colors.coral,
    shades: ["#E45151", "#E86060", "#DD4545", "#EA6B6B"],
    ink: colors.cream,
  },
  {
    title: "SEO & performance",
    body: "Resized images, clean markup and the right meta tags.",
    icon: "pixel/bolt.png",
    base: colors.peach,
    shades: ["#ECAF91", "#F0B99E", "#E8A585", "#F2C0A8"],
    ink: colors.ink,
  },
]

// 4 · What you get.
export const Deliverables = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return (
    <AbsoluteFill
      style={{ backgroundColor: colors.cream, padding: "100px 120px" }}
    >
      <Eyebrow>What you get</Eyebrow>
      <RiseWords
        text="Everything a marketing site needs."
        delay={4}
        style={{
          marginTop: 16,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 100,
          letterSpacing: "-0.02em",
          color: colors.ink,
        }}
      />
      <div style={{ display: "flex", gap: 32, marginTop: 60, flex: 1 }}>
        {items.map((item, i) => {
          const start = 12 + i * Math.round(0.4 * fps)
          return (
            <div
              key={item.title}
              style={{
                position: "relative",
                flex: "1 1 0",
                overflow: "hidden",
                clipPath: `inset(${interpolate(
                  frame,
                  [start, start + 20],
                  [100, 0],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: easeOut,
                  }
                )}% 0 0 0)`,
              }}
            >
              <TileField
                base={item.base}
                shades={item.shades}
                cols={9}
                rows={6}
              />
              <Pixel
                src={item.icon}
                style={{
                  position: "absolute",
                  top: "14%",
                  left: "50%",
                  width: "iconWidth" in item ? item.iconWidth : 180,
                  translate: "-50% 0px",
                  rotate: `${Math.sin((frame + i * 25) / 18) * 3}deg`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 36,
                  right: 36,
                  bottom: 34,
                  color: item.ink,
                  fontFamily: sans,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 50 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 30, lineHeight: 1.3, marginTop: 8 }}>
                  {item.body}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </AbsoluteFill>
  )
}
