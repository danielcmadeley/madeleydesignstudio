// Names of the pixel icons shipped in src/assets (see src/lib/pixel-icons.ts).
// Keep the two lists in step when adding art.
export const PIXEL_ICON_NAMES = [
  "anvil",
  "beam",
  "blueprint",
  "bolt",
  "brick",
  "chat",
  "code-window",
  "compass",
  "cursor",
  "database",
  "hardhat",
  "hook",
  "house",
  "ibeam",
  "laptop",
  "mac",
  "robot",
  "ruler",
  "studio-room",
] as const

export const pixelIconField = {
  name: "icon" as const,
  title: "Pixel icon",
  type: "string" as const,
  options: { list: [...PIXEL_ICON_NAMES] },
}
