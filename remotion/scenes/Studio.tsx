import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { FadeUp, RiseWords } from "../components"
import { colors, sans } from "../theme"

// 4 · The studio: a slow push into the studio illustration.
export const Studio = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  // Scene length, not the composition's: inside a TransitionSeries
  // useVideoConfig() reports the whole video.
  const durationInFrames = Math.round(3.5 * fps)
  return (
    <AbsoluteFill style={{ backgroundColor: colors.ink }}>
      <Img
        src={staticFile("art/page-studio.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: interpolate(frame, [0, durationInFrames], [1.04, 1.16]),
          translate: interpolate(
            frame,
            [0, durationInFrames],
            ["0px 0px", "-40px -20px"]
          ),
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(53,53,53,0.92) 0%, rgba(53,53,53,0.6) 48%, rgba(53,53,53,0) 75%)",
          justifyContent: "center",
          padding: "0px 140px",
        }}
      >
        <RiseWords
          text="Software that fits how your team actually works."
          delay={8}
          stagger={3}
          style={{
            maxWidth: 1000,
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 96,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: colors.cream,
          }}
        />
        <FadeUp delay={Math.round(1.6 * fps)} style={{ marginTop: 32 }}>
          <div style={{ fontFamily: sans, fontSize: 44, color: colors.peach }}>
            Built by the people you talk to.
          </div>
        </FadeUp>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
