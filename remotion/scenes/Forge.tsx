import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion"
import { easeOut, Eyebrow, Pixel, RiseWords } from "../components"
import { colors, mono, sans } from "../theme"

// Statuses match the Forge page exactly: nothing is called finished.
const products = [
  {
    name: "Struxure",
    status: "In development",
    image: "art/product-struxure.png",
  },
  { name: "Okuluz", status: "In development", image: "art/product-okuluz.png" },
  {
    name: "madeleydesignOS",
    status: "Internal · alpha",
    image: "art/product-os.png",
  },
  {
    name: "AI-Structures",
    status: "Experiment",
    image: "art/product-aistructures.png",
  },
]

const sparks = [
  { x: -90, y: -70, c: colors.peach },
  { x: -130, y: -20, c: colors.red },
  { x: -50, y: -110, c: colors.cream },
  { x: -150, y: -90, c: colors.peach },
]

// 5 · The Forge: the hammer strikes, then four honest status cards.
export const Forge = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const strike = (frame % 36) / 36
  const cardsAt = Math.round(1.8 * fps)
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.ink,
        padding: "100px 120px",
        color: colors.cream,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <Eyebrow color={colors.peach}>The Forge</Eyebrow>
          <RiseWords
            text="Where ideas get tested."
            delay={4}
            style={{
              marginTop: 16,
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 120,
              letterSpacing: "-0.03em",
            }}
          />
          <div
            style={{
              marginTop: 18,
              fontFamily: mono,
              fontSize: 28,
              color: colors.peach,
            }}
          >
            ~/forge $ ls --status
          </div>
        </div>
        <div style={{ position: "relative", width: 400, marginTop: -40 }}>
          <Pixel
            src="pixel/anvil.png"
            style={{
              width: 400,
              translate: `0 ${strike < 0.08 ? 6 : 0}px`,
            }}
          />
          {sparks.map((spark, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "34%",
                left: "28%",
                width: 14,
                height: 14,
                backgroundColor: spark.c,
                opacity: interpolate(strike, [0.02, 0.5], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: `${spark.x * Easing.out(Easing.quad)(Math.min(strike * 2, 1))}px ${spark.y * Easing.out(Easing.quad)(Math.min(strike * 2, 1))}px`,
              }}
            />
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 28, marginTop: 48, flex: 1 }}>
        {products.map((product, i) => {
          const start = cardsAt + i * 6
          return (
            <div
              key={product.name}
              style={{
                flex: "1 1 0",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                backgroundColor: colors.sand,
                color: colors.ink,
                border: `2px solid ${colors.peach}`,
                opacity: interpolate(frame, [start, start + 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: interpolate(
                  frame,
                  [start, start + 22],
                  ["0px 80px", "0px 0px"],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: easeOut,
                  }
                ),
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderBottom: `2px solid ${colors.hairline}`,
                }}
              >
                <Img
                  src={staticFile(product.image)}
                  style={{ height: 300, maxWidth: "90%", objectFit: "contain" }}
                />
              </div>
              <div style={{ padding: "22px 26px 28px" }}>
                <span
                  style={{
                    display: "inline-block",
                    border: `2px solid ${colors.red}`,
                    color: colors.red,
                    fontFamily: sans,
                    fontSize: 26,
                    padding: "4px 12px",
                  }}
                >
                  {product.status}
                </span>
                <div
                  style={{
                    fontFamily: sans,
                    fontWeight: 700,
                    fontSize: 44,
                    marginTop: 14,
                  }}
                >
                  {product.name}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </AbsoluteFill>
  )
}
