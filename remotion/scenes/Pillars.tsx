import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { easeOut, Eyebrow, Pixel, RiseWords, TileField } from "../components"
import { colors, sans } from "../theme"

const pillars = [
  {
    label: "Structures",
    body: "Engineering tools for the built environment",
    icon: "pixel/house.png",
    base: colors.red,
    shades: ["#BA0000", "#C81010", "#A80000", "#D41A1A", "#B00505"],
  },
  {
    label: "Sites",
    body: "Marketing sites your team can edit",
    icon: "pixel/mac.png",
    iconWidth: 280,
    base: colors.coral,
    shades: ["#E45151", "#E86060", "#DD4545", "#EA6B6B", "#E05050"],
  },
  {
    label: "Software",
    body: "Apps built around how you work",
    icon: "pixel/code-window.png",
    base: colors.peach,
    shades: ["#ECAF91", "#F0B99E", "#E8A585", "#F2C0A8", "#EAAA8B"],
  },
] as const

// 3 · What we build: three pillars rise like the home-page pyramid.
export const Pillars = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return (
    <AbsoluteFill
      style={{ backgroundColor: colors.cream, padding: "110px 120px" }}
    >
      <Eyebrow>What we build</Eyebrow>
      <RiseWords
        text="Structures. Sites. Software."
        delay={6}
        stagger={Math.round(0.7 * fps)}
        style={{
          marginTop: 18,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 112,
          letterSpacing: "-0.02em",
          color: colors.ink,
        }}
      />
      <div style={{ display: "flex", gap: 32, marginTop: 64, flex: 1 }}>
        {pillars.map((pillar, i) => {
          const start = 6 + i * Math.round(0.7 * fps)
          return (
            <div
              key={pillar.label}
              style={{
                position: "relative",
                flex: 1,
                overflow: "hidden",
                clipPath: `inset(${interpolate(
                  frame,
                  [start, start + 22],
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
                base={pillar.base}
                shades={[...pillar.shades]}
                cols={10}
                rows={6}
              />
              <Pixel
                src={pillar.icon}
                style={{
                  position: "absolute",
                  top: "18%",
                  left: "50%",
                  width: "iconWidth" in pillar ? pillar.iconWidth : 210,
                  translate: "-50% 0",
                  rotate: `${Math.sin((frame + i * 20) / 18) * 3}deg`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 36,
                  right: 36,
                  bottom: 32,
                  color: i === 2 ? colors.ink : colors.cream,
                }}
              >
                <div
                  style={{ fontFamily: sans, fontWeight: 700, fontSize: 56 }}
                >
                  {pillar.label}
                </div>
                <div style={{ fontFamily: sans, fontSize: 30, marginTop: 6 }}>
                  {pillar.body}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </AbsoluteFill>
  )
}
