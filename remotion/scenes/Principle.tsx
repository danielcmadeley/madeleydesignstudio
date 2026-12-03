import { AbsoluteFill, useVideoConfig } from "remotion"
import { FadeUp, Pixel, RiseWords } from "../components"
import { colors, sans } from "../theme"

// 6 · The studio principle Struxure is built around.
export const Principle = () => {
  const { fps } = useVideoConfig()
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.red,
        padding: "0px 160px",
        flexDirection: "row",
        alignItems: "center",
        gap: 80,
      }}
    >
      <div style={{ flex: 1 }}>
        <RiseWords
          text="“AI can draft the calculation. It never signs it.”"
          delay={6}
          stagger={3}
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 112,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: colors.cream,
          }}
        />
        <FadeUp delay={Math.round(1.4 * fps)} style={{ marginTop: 36 }}>
          <div
            style={{
              fontFamily: sans,
              fontSize: 40,
              color: colors.cream,
              opacity: 0.9,
            }}
          >
            — A studio principle. Every number comes from tested code.
          </div>
        </FadeUp>
      </div>
      <FadeUp delay={10}>
        <Pixel src="pixel/robot.png" style={{ width: 230 }} />
      </FadeUp>
    </AbsoluteFill>
  )
}
