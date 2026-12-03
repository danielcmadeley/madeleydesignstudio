import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { easeOut, FadeUp, RiseWords } from "../components"
import { colors, sans } from "../theme"
import { Browser } from "./Browser"

// Wireframe blocks that sketch the Studio page layout before it resolves.
const blocks = [
  { x: 4, y: 9, w: 46, h: 8 },
  { x: 4, y: 19, w: 30, h: 8 },
  { x: 64, y: 12, w: 32, h: 10 },
  { x: 4, y: 33, w: 92, h: 60 },
]

// 2 · Designed, then built: wireframe → the real page.
export const Build = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const resolveAt = Math.round(2.2 * fps)
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.sand,
        padding: "90px 120px",
        flexDirection: "row",
        gap: 80,
        alignItems: "center",
      }}
    >
      <div style={{ width: 560 }}>
        <RiseWords
          text="Designed around your brand."
          delay={4}
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 92,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: colors.ink,
          }}
        />
        <FadeUp delay={resolveAt}>
          <div
            style={{
              marginTop: 28,
              fontFamily: sans,
              fontSize: 40,
              lineHeight: 1.3,
              color: colors.ink,
            }}
          >
            Then built properly — fast, and easy to find.
          </div>
        </FadeUp>
      </div>
      <Browser
        url="madeleydesignstudio.com/studio"
        style={{
          flex: 1,
          height: 740,
          translate: interpolate(frame, [0, 20], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeOut,
          }),
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {blocks.map((b, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${b.x}%`,
              top: `${b.y}%`,
              width: `${b.w}%`,
              height: `${b.h}%`,
              border: `3px dashed ${colors.red}`,
              backgroundColor: "rgba(186,0,0,0.06)",
              scale: interpolate(
                frame,
                [10 + i * 6, 24 + i * 6],
                ["1 0", "1 1"],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: easeOut,
                }
              ),
              transformOrigin: "50% 0%",
            }}
          />
        ))}
        <Img
          src={staticFile("sites/site-studio.jpg")}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            clipPath: `inset(0 0 ${interpolate(
              frame,
              [resolveAt, resolveAt + 24],
              [100, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: easeOut,
              }
            )}% 0)`,
          }}
        />
      </Browser>
    </AbsoluteFill>
  )
}
