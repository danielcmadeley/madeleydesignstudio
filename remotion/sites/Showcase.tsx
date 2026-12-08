import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { FadeUp, RiseWords } from "../components"
import { colors, mono, sans } from "../theme"
import { Browser } from "./Browser"

// 5 · Proof: a scroll through a real page of this site.
export const Showcase = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  // Scene length, not the composition's: inside a TransitionSeries
  // useVideoConfig() reports the whole video.
  const durationInFrames = Math.round(4.5 * fps)
  // The capture is 1441 × 5786; shown 1020px wide inside the browser.
  const shownHeight = (5786 / 1441) * 1020
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.ink,
        padding: "90px 120px",
        flexDirection: "row",
        alignItems: "center",
        gap: 80,
      }}
    >
      <div style={{ flex: 1 }}>
        <RiseWords
          text="Built like this one."
          delay={4}
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 104,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            color: colors.cream,
          }}
        />
        <FadeUp delay={Math.round(0.9 * fps)} style={{ marginTop: 30 }}>
          <div
            style={{
              fontFamily: sans,
              fontSize: 40,
              lineHeight: 1.3,
              color: colors.peach,
            }}
          >
            Our own site: Astro, Sanity and Cloudflare. Every word on it is
            edited in the CMS.
          </div>
        </FadeUp>
        <FadeUp delay={Math.round(1.5 * fps)} style={{ marginTop: 30 }}>
          <div
            style={{
              fontFamily: mono,
              fontSize: 26,
              color: colors.cream,
              opacity: 0.7,
            }}
          >
            madeleydesignstudio.com/studio
          </div>
        </FadeUp>
      </div>
      <Browser
        url="madeleydesignstudio.com/studio"
        style={{ width: 1024, height: 860 }}
      >
        <Img
          src={staticFile("sites/site-studio-full.jpg")}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1020,
            // Scroll to "What we build", hold so it can be read, then run
            // down to the footer wordmark.
            translate: interpolate(
              frame,
              [10, 34, 64, durationInFrames - 18],
              [
                "0px 0px",
                "0px -960px",
                "0px -960px",
                `0px ${-(shownHeight - 800)}px`,
              ],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.inOut(Easing.cubic),
              }
            ),
          }}
        />
      </Browser>
    </AbsoluteFill>
  )
}
