import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { Cursor, easeOut, FadeUp, RiseWords } from "../components"
import { colors, mono, sans } from "../theme"
import { Browser } from "./Browser"

const before = "We design and build software that fits."
const after = "Sites your team can edit themselves."

// 3 · The CMS: edit a field, publish, the page updates. This mirrors how this
// site works — every word on it lives in Sanity.
export const Edit = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const deleteStart = Math.round(1.2 * fps)
  const typeStart = deleteStart + 20
  const publishAt = typeStart + Math.round((after.length / 28) * fps) + 8
  const liveAt = publishAt + 12

  const deleted = Math.min(
    before.length,
    Math.max(0, Math.floor((frame - deleteStart) * 2.4))
  )
  const typed = Math.max(0, Math.floor(((frame - typeStart) / fps) * 28))
  const field =
    frame < typeStart
      ? before.slice(0, before.length - deleted)
      : after.slice(0, typed)
  const live = frame >= liveAt ? after : before
  const pressed = frame >= publishAt && frame < publishAt + 6

  return (
    <AbsoluteFill
      style={{ backgroundColor: colors.cream, padding: "80px 110px" }}
    >
      <RiseWords
        text="Change the words without calling us."
        delay={2}
        style={{
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 84,
          letterSpacing: "-0.02em",
          color: colors.ink,
        }}
      />
      <div style={{ display: "flex", gap: 40, marginTop: 50, flex: 1 }}>
        {/* Editor panel (Sanity-style, illustrative) */}
        <FadeUp delay={6} style={{ width: 640, display: "flex" }}>
          <div
            style={{
              flex: 1,
              border: `2px solid ${colors.hairline}`,
              backgroundColor: "#FFFAF0",
              borderRadius: 14,
              padding: 36,
              fontFamily: sans,
            }}
          >
            <div style={{ fontFamily: mono, fontSize: 22, color: colors.red }}>
              Studio page · Hero
            </div>
            <div
              style={{
                marginTop: 30,
                fontSize: 26,
                fontWeight: 500,
                color: colors.ink,
              }}
            >
              Heading
            </div>
            <div
              style={{
                marginTop: 12,
                minHeight: 120,
                padding: "16px 20px",
                border: `2px solid ${frame >= deleteStart && frame < publishAt ? colors.red : colors.hairline}`,
                borderRadius: 8,
                backgroundColor: colors.sand,
                fontSize: 36,
                lineHeight: 1.3,
                color: colors.ink,
              }}
            >
              {field}
              <span
                style={{
                  opacity: Math.floor(frame / 12) % 2 ? 0 : 1,
                  color: colors.red,
                }}
              >
                |
              </span>
            </div>
            <div
              style={{
                marginTop: 26,
                fontSize: 26,
                fontWeight: 500,
                color: colors.ink,
              }}
            >
              Eyebrow
            </div>
            <div
              style={{
                marginTop: 12,
                padding: "14px 20px",
                border: `2px solid ${colors.hairline}`,
                borderRadius: 8,
                backgroundColor: colors.sand,
                fontSize: 30,
                color: colors.ink,
              }}
            >
              Studio
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginTop: 34,
              }}
            >
              <div
                style={{
                  padding: "14px 30px",
                  backgroundColor: frame >= liveAt ? colors.ok : colors.red,
                  color: colors.cream,
                  fontSize: 30,
                  fontWeight: 700,
                  borderRadius: 8,
                  scale: pressed ? 0.94 : 1,
                }}
              >
                {frame >= liveAt ? "Published ✓" : "Publish"}
              </div>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 20,
                  color: colors.ink,
                  opacity: 0.6,
                }}
              >
                illustrative
              </div>
            </div>
          </div>
        </FadeUp>

        {/* Live page preview */}
        <Browser url="madeleydesignstudio.com/studio" style={{ flex: 1 }}>
          <div style={{ padding: "60px 56px", fontFamily: sans }}>
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: colors.red,
              }}
            >
              STUDIO
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                color: colors.ink,
                opacity: interpolate(
                  frame,
                  [liveAt - 4, liveAt, liveAt + 8],
                  [1, 0.2, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }
                ),
                translate: interpolate(
                  frame,
                  [liveAt, liveAt + 14],
                  ["0px 24px", "0px 0px"],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: easeOut,
                  }
                ),
              }}
            >
              {live}
            </div>
            <div
              style={{
                marginTop: 30,
                fontSize: 30,
                lineHeight: 1.35,
                color: colors.ink,
                maxWidth: 640,
              }}
            >
              Sites, apps and engineering tools — built by the people you talk
              to.
            </div>
            <div
              style={{
                position: "absolute",
                right: 30,
                bottom: 30,
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: colors.code,
                color: colors.cream,
                fontFamily: mono,
                fontSize: 20,
                opacity: interpolate(frame, [liveAt, liveAt + 8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              ● live
            </div>
          </div>
        </Browser>
      </div>
      <Cursor
        points={[
          [publishAt - 26, 640, 980],
          [publishAt - 5, 205, 722],
        ]}
        clickAt={publishAt}
      />
    </AbsoluteFill>
  )
}
