import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { easeOut, FadeUp, Pixel, PixelEdge } from "../components"
import { colors, sans } from "../theme"

// 2 · The name lands: a brick drops, the crane hook lowers, tiles build.
export const Wordmark = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const letters = "madeleydesignstudio.".split("")
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.cream,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* crane line and hook */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "71%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transformOrigin: "50% 0%",
          rotate: `${Math.sin(frame / 14) * 2.5}deg`,
          translate: interpolate(
            frame,
            [0, 1.2 * fps],
            ["0px -420px", "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.33, 1, 0.68, 1),
            }
          ),
        }}
      >
        <div style={{ width: 3, height: 260, backgroundColor: colors.ink }} />
        <Pixel src="pixel/hook.png" style={{ width: 64, marginTop: -6 }} />
      </div>

      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "flex-end",
        }}
      >
        <Pixel
          src="pixel/brick.png"
          style={{
            position: "absolute",
            left: 40,
            top: -170,
            width: 120,
            translate: interpolate(frame, [6, 26], ["0px -700px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bounce,
            }),
          }}
        />
        <div
          style={{
            fontFamily: sans,
            fontWeight: 800,
            fontSize: 196,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            display: "flex",
          }}
        >
          {letters.map((letter, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                overflow: "hidden",
                paddingBottom: 30,
                marginBottom: -30,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  color: i >= 13 ? colors.red : colors.ink,
                  translate: interpolate(
                    frame,
                    [12 + i * 1.2, 30 + i * 1.2],
                    ["0px 110%", "0px 0%"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: easeOut,
                    }
                  ),
                }}
              >
                {letter}
              </span>
            </span>
          ))}
        </div>
      </div>

      <FadeUp delay={Math.round(1.6 * fps)} style={{ marginTop: 40 }}>
        <div style={{ fontFamily: sans, fontSize: 52, color: colors.ink }}>
          Proud designers of the future.
        </div>
      </FadeUp>

      <PixelEdge delay={Math.round(1.2 * fps)} height={150} />
    </AbsoluteFill>
  )
}
