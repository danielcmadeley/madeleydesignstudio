import type { SceneSticker } from "@/components/universal/ui-scene.astro"
import type { CodeLine } from "@/lib/ui-types"
import type { ServiceVisual } from "@/lib/sanity/types"

// Illustrative interface furniture for the service panels: the code peeking
// out behind each window, a status pill and the stickers scattered on top.
// These are decorative, so they live here rather than in Sanity.

export type PanelContent = {
  code: { title: string; lines: CodeLine[] }
  status: string
  stickers: SceneSticker[]
}

export const panelContent: Record<ServiceVisual, PanelContent> = {
  site: {
    code: {
      title: "sanity/schemas/hero.ts",
      lines: [
        { text: "export default defineType({" },
        { text: "  name: 'hero',", tone: "key" },
        { text: "  fields: [" },
        { text: "    { name: 'title' },", tone: "ok" },
        { text: "    { name: 'image' },", tone: "ok" },
        { text: "    { name: 'cta' },", tone: "ok" },
        { text: "  ]," },
        { text: "})" },
        { text: "// your team edits, we ship", tone: "mute" },
      ],
    },
    status: "published",
    stickers: [
      {
        icon: "cursor",
        width: 64,
        position: "right-[30%] top-[8%]",
        rotate: 8,
      },
      {
        icon: "compass",
        width: 56,
        position: "left-[5%] bottom-[14%]",
        rotate: -10,
      },
    ],
  },
  board: {
    code: {
      title: "sync.log",
      lines: [
        { text: "▸ device  android   ok", tone: "ok" },
        { text: "▸ device  macbook   ok", tone: "ok" },
        { text: "▸ push    14 changes" },
        { text: "▸ pull     3 changes" },
        { text: "▸ merge   no conflicts", tone: "ok" },
        { text: "▸ latency 214ms", tone: "key" },
        { text: "" },
        { text: "// works offline first", tone: "mute" },
      ],
    },
    status: "synced · 3 devices",
    stickers: [
      {
        icon: "database",
        width: 58,
        position: "right-[4%] top-[6%]",
        rotate: 6,
      },
      {
        icon: "laptop",
        width: 68,
        position: "left-[3%] bottom-[6%]",
        rotate: -6,
      },
    ],
  },
  components: {
    code: {
      title: "tokens.css",
      lines: [
        { text: "@theme {" },
        { text: "  --color-red: #BA0000;", tone: "key" },
        { text: "  --color-cream: #F8E9CD;", tone: "key" },
        { text: "  --color-ink: #353535;", tone: "key" },
        { text: "  --font-display:" },
        { text: "    Gabarito;", tone: "ok" },
        { text: "  --spacing-header: 50px;", tone: "key" },
        { text: "}" },
      ],
    },
    status: "tokens exported",
    stickers: [
      {
        icon: "ruler",
        width: 64,
        position: "right-[24%] top-[6%]",
        rotate: -8,
      },
      {
        icon: "cursor",
        width: 50,
        position: "left-[6%] bottom-[4%]",
        rotate: 0,
      },
    ],
  },
  calc: {
    code: {
      title: "src/timber/beam.rs",
      lines: [
        { text: "fn bending_util(" },
        { text: "  m_ed: f64, w_y: f64,", tone: "key" },
        { text: "  f_md: f64,", tone: "key" },
        { text: ") -> f64 {" },
        { text: "  (m_ed / w_y) / f_md", tone: "ok" },
        { text: "}" },
        { text: "" },
        { text: "test worked_ex_1 ... ok", tone: "ok" },
        { text: "test worked_ex_2 ... ok", tone: "ok" },
      ],
    },
    status: "2/2 worked examples pass",
    stickers: [
      {
        icon: "ibeam",
        width: 68,
        position: "right-[4%] top-[6%]",
        rotate: 8,
      },
      {
        icon: "beam",
        width: 72,
        position: "left-[3%] bottom-[6%]",
        rotate: -4,
      },
      {
        icon: "hardhat",
        width: 54,
        position: "right-[4%] bottom-[16%]",
        rotate: 10,
      },
    ],
  },
  chat: {
    code: {
      title: "retrieval.trace",
      lines: [
        { text: 'query  "lateral torsional buckling"' },
        { text: "  → 6 chunks retrieved", tone: "mute" },
        { text: "  EN 1993-1-1 §6.3.2   0.91", tone: "ok" },
        { text: "  your-notes.pdf p.4   0.84", tone: "ok" },
        { text: "  EN 1993-1-1 §6.3.1   0.79", tone: "ok" },
        { text: "draft  answer + inputs" },
        { text: "cite   2 sources", tone: "key" },
        { text: "status needs engineer sign-off", tone: "key" },
        { text: "" },
        { text: "// the AI drafts. a human signs.", tone: "mute" },
      ],
    },
    status: "awaiting sign-off",
    stickers: [
      {
        icon: "chat",
        width: 72,
        position: "left-[4%] top-[12%]",
        rotate: -8,
      },
      {
        icon: "blueprint",
        width: 66,
        position: "left-[3%] bottom-[16%]",
        rotate: 6,
      },
      {
        icon: "bolt",
        width: 46,
        position: "right-[8%] bottom-[14%]",
        rotate: 10,
      },
      {
        icon: "robot",
        width: 52,
        position: "right-[12%] top-[2%]",
        rotate: 0,
      },
    ],
  },
}
