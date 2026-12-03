// Deterministic tile shading for the Mistral-style panels: one base colour,
// five shades, and a seeded pattern so a panel looks the same on every build.

function hexToRgb(hex: string) {
  const value = hex.replace("#", "")
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16))
}

function rgbToHex(rgb: number[]) {
  return (
    "#" +
    rgb
      .map((v) =>
        Math.round(Math.max(0, Math.min(255, v)))
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  )
}

export function mix(a: string, b: string, t: number) {
  const A = hexToRgb(a)
  const B = hexToRgb(b)
  return rgbToHex(A.map((v, i) => v + (B[i] - v) * t))
}

export function tileShades(base: string) {
  return [
    mix(base, "#ffffff", 0.42),
    mix(base, "#ffffff", 0.25),
    mix(base, "#ffffff", 0.12),
    base,
    mix(base, "#000000", 0.1),
  ]
}

export function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

export type Tile = { x: number; y: number; fill: string }

/** Tiles of `size` px covering cols×rows, weighted toward the lighter shades. */
export function tileGrid(
  base: string,
  cols: number,
  rows: number,
  seed: number,
  size = 48
): Tile[] {
  const shades = tileShades(base)
  const rand = seededRandom(seed)
  const tiles: Tile[] = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const r = rand()
      const shade =
        r < 0.38 ? 2 : r < 0.62 ? 1 : r < 0.78 ? 0 : r < 0.92 ? 3 : 4
      tiles.push({ x: col * size, y: row * size, fill: shades[shade] })
    }
  }
  return tiles
}
