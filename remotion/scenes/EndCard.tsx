import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { Chip, easeOut, FadeUp, Pixel, RiseWords } from "../components"
import { colors, sans } from "../theme"

const stripes = [colors.peach, colors.coral, colors.red, colors.redDark]

// 7 · Call to action. Only claims that are true on launch day.
export const EndCard = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.cream,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <FadeUp delay={2}>
        <div
          style={{
            fontFamily: sans,
            fontSize: 44,
            color: colors.ink,
            textAlign: "center",
          }}
        >
          Let's build the thing you've been working around.
        </div>
      </FadeUp>
      <RiseWords
        text="madeleydesign studio."
        delay={10}
        stagger={4}
        colorFrom={1}
        style={{
          marginTop: 24,
          columnGap: 0,
          fontFamily: sans,
          fontWeight: 800,
          fontSize: 176,
          letterSpacing: "-0.04em",
          color: colors.ink,
          justifyContent: "center",
        }}
      />
      <FadeUp
        delay={Math.round(1.2 * fps)}
        style={{
          marginTop: 36,
          display: "flex",
          gap: 28,
          alignItems: "center",
        }}
      >
        <Chip tone="solid">get your software ⟶</Chip>
        <div style={{ fontFamily: sans, fontSize: 36, color: colors.ink }}>
          madeleydesignstudio.com
        </div>
      </FadeUp>

      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
        <Pixel
          src="pixel/robot.png"
          style={{
            position: "absolute",
            right: 220,
            bottom: 152,
            width: 70,
            translate: `0 ${Math.floor(frame / 8) % 2 === 0 ? 0 : -6}px`,
          }}
        />
        {stripes.map((color, i) => (
          <div
            key={color}
            style={{
              height: 38,
              backgroundColor: color,
              scale: interpolate(
                frame,
                [4 + i * 4, 24 + i * 4],
                ["0 1", "1 1"],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: easeOut,
                }
              ),
              transformOrigin: i % 2 ? "100% 50%" : "0% 50%",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  )
}
