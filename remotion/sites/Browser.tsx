import type { CSSProperties, ReactNode } from "react"
import { colors, mono } from "../theme"

/** A simple browser window: title bar with dots and a URL pill. */
export function Browser({
  url,
  children,
  style,
}: {
  url: string
  children: ReactNode
  style?: CSSProperties
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        borderRadius: 14,
        border: `2px solid ${colors.ink}`,
        backgroundColor: colors.cream,
        boxShadow: "0 30px 80px rgba(53,53,53,0.25)",
        ...style,
      }}
    >
      <div
        style={{
          height: 56,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 20px",
          backgroundColor: colors.ink,
        }}
      >
        {[colors.red, colors.peach, colors.cream].map((c) => (
          <div
            key={c}
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: c,
            }}
          />
        ))}
        <div
          style={{
            marginLeft: 24,
            flex: 1,
            maxWidth: 620,
            padding: "6px 18px",
            borderRadius: 8,
            backgroundColor: "rgba(248,234,205,0.12)",
            color: colors.cream,
            fontFamily: mono,
            fontSize: 20,
          }}
        >
          {url}
        </div>
      </div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        {children}
      </div>
    </div>
  )
}
