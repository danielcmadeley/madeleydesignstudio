import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { Chip, Cursor, easeOut, FadeUp, PixelEdge, RiseWords } from "../components"
import { colors, sans } from "../theme"

// 6 · Call to action.
export const SitesEnd = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.cream,
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 120,
      }}
    >
      <RiseWords
        text="Your next site, designed and built in one place."
        delay={4}
        stagger={3}
        style={{
          maxWidth: 1500,
          justifyContent: "center",
          textAlign: "center",
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 104,
          lineHeight: 1.04,
          letterSpacing: "-0.03em",
          color: colors.ink,
        }}
      />
      <FadeUp
        delay={Math.round(1.2 * fps)}
        style={{
          marginTop: 44,
          display: "flex",
          gap: 30,
          alignItems: "center",
        }}
      >
        <Chip
          tone="solid"
          style={{
            scale: interpolate(frame, [73, 76, 81], [1, 0.94, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          get your software ⟶
        </Chip>
        <div style={{ fontFamily: sans, fontSize: 40, color: colors.ink }}>
          madeleydesign<span style={{ color: colors.red }}>studio.</span>com
        </div>
      </FadeUp>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(frame, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: easeOut,
          }),
        }}
      >
        <PixelEdge delay={Math.round(0.6 * fps)} height={150} />
      </div>
      <Cursor
        points={[
          [52, 1240, 1000],
          [72, 760, 625],
        ]}
        clickAt={76}
      />
    </AbsoluteFill>
  )
}
