import { AbsoluteFill } from "remotion"
import { Cursor, Eyebrow, FadeUp, RiseWords } from "../components"
import { colors, sans } from "../theme"

// 1 · The problem every marketing team recognises. The cursor drags a
// selection across "one sentence" — the edit the rest of the video makes easy.
export const Hook = () => (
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
      highlight={{ from: 1, to: 2, start: 48, end: 68 }}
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
    <Cursor
      points={[
        [24, 1560, 940],
        [44, 690, 470],
        [48, 690, 470],
        [68, 1385, 470],
      ]}
    />
  </AbsoluteFill>
)
