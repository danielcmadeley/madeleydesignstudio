import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { Eyebrow, FadeUp, Pixel, RiseWords } from "../components"
import { colors, sans } from "../theme"

// 1 · The problem every marketing team recognises.
export const Hook = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.cream,
        justifyContent: "center",
        padding: "0 160px",
      }}
    >
      <FadeUp>
        <Eyebrow>Marketing sites</Eyebrow>
      </FadeUp>
      <RiseWords
        text="Changing one sentence shouldn't need a developer."
        delay={8}
        stagger={3}
        style={{
          marginTop: 24,
          maxWidth: 1450,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 124,
          lineHeight: 1.04,
          letterSpacing: "-0.03em",
          color: colors.ink,
        }}
      />
      <Pixel
        src="pixel/cursor.png"
        style={{
          position: "absolute",
          right: 220,
          bottom: 180,
          width: 120,
          opacity: interpolate(frame, [1.6 * fps, 1.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(
            frame,
            [1.6 * fps, 2.6 * fps],
            ["160px 120px", "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          ),
        }}
      />
    </AbsoluteFill>
  )
}
