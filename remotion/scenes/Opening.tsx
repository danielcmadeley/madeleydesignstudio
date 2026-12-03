import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { RiseWords, TypeLine } from "../components"
import { colors, sans } from "../theme"

// 1 · The origin story, in three lines (true: it is the Company page story).
export const Opening = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const lines = [
    { text: "Spreadsheets became scripts.", at: Math.round(0.9 * fps) },
    { text: "Scripts became apps.", at: Math.round(2.1 * fps) },
    { text: "The apps became a studio.", at: Math.round(3.3 * fps) },
  ]
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.cream,
        padding: "0px 160px",
        justifyContent: "center",
      }}
    >
      <TypeLine
        text="~/madeleydesignstudio $ git log --reverse"
        cps={40}
        style={{ fontSize: 30, color: colors.red, marginBottom: 48 }}
      />
      {lines.map((line, i) => (
        <div
          key={line.text}
          style={{
            opacity: interpolate(
              frame,
              [lines[2].at + 30, lines[2].at + 40],
              [1, i === 2 ? 1 : 0.25],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            ),
          }}
        >
          <RiseWords
            text={line.text}
            delay={line.at}
            colorFrom={i === 2 ? 3 : undefined}
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 118,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: colors.ink,
            }}
          />
        </div>
      ))}
    </AbsoluteFill>
  )
}
