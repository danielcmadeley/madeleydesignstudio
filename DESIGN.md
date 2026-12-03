---
name: madeleydesignstudio
description: Software, sites and engineering tools, set on a ruled cream sheet with studio-red pixel tiles.
colors:
  studio-red: "#ba0000"
  studio-red-deep: "#9e0000"
  studio-red-bright: "#d41a1a"
  coral-tile: "#e45151"
  oxblood-edge: "#740600"
  paper-cream: "#f8eacd"
  sand-panel: "#fde9c1"
  peach-rule: "#ecaf91"
  hairline-tan: "#e2be9c"
  ink: "#353535"
  forge-black: "#2a2523"
  mute-taupe: "#7a6a5c"
  sage-ok: "#9bb58e"
typography:
  display:
    fontFamily: "Gabarito Variable, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Gabarito Variable, sans-serif"
    fontSize: "clamp(2rem, 3.5vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Gabarito Variable, sans-serif"
    fontSize: "clamp(1.75rem, 2.4vw, 2.25rem)"
    fontWeight: 500
    lineHeight: 1.15
  body:
    fontFamily: "Gabarito Variable, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Gabarito Variable, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  tag: "3px"
  control: "4px"
  card: "14px"
  pill: "9999px"
spacing:
  gutter-mobile: "24px"
  header: "50px"
  gutter: "60px"
  section-sm: "80px"
  section: "96px"
  section-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.studio-red}"
    textColor: "{colors.paper-cream}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
    typography: "{typography.body-sm}"
  button-primary-hover:
    backgroundColor: "{colors.studio-red-deep}"
  button-secondary:
    backgroundColor: "{colors.sand-panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-on-red:
    backgroundColor: "{colors.paper-cream}"
    textColor: "{colors.studio-red}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  header-cta:
    backgroundColor: "{colors.studio-red}"
    textColor: "{colors.paper-cream}"
    rounded: "{rounded.none}"
    height: "{spacing.header}"
    padding: "0 24px"
  status-tag:
    textColor: "{colors.studio-red}"
    rounded: "{rounded.tag}"
    padding: "2px 8px"
  status-pill:
    backgroundColor: "{colors.forge-black}"
    textColor: "{colors.paper-cream}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
    typography: "{typography.label}"
  cell-card:
    backgroundColor: "{colors.sand-panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
---

# Design System: madeleydesignstudio

## Overview

**Creative North Star: "Pixel Tiles on a Ruled Sheet"**

The site is a sheet of warm drafting paper, ruled into cells by hairlines. Content sits in those cells the way notes sit in the boxes of an engineering drawing: squared up, labelled and calm. Colour does not decorate the type. It arrives as **flat blocks and pixel tiles of studio red**, stepped like bricks, and as small pieces of crisp pixel art that sit on the rules and the edges of blocks. The system is adapted from mistral.ai, the user's stated reference, with Mistral's orange-and-yellow tiles swapped for the studio's reds and its off-white for a warmer cream.

The density is low and the rhythm is generous. Most sections make **one large statement** in a heavy Gabarito headline and support it with a short paragraph, a ruled grid of equal cells or a single illustration. Depth comes from flat colour fields: cream for the page, sand for raised cells, red for emphasis and charcoal for the "go deeper" bands. Shadows play no part. Corners are square; only small controls and pills soften. Motion is quiet and quick (160–200ms) and always optional: everything is visible by default, entrances only fade up when motion is allowed, and hover effects only run on fine pointers.

**Key Characteristics:**
- Warm cream canvas, ruled by 1px hairlines into equal cells; hairlines meet at small 7px square rivets.
- Studio red as flat blocks, tiles and one primary action, never as gradients.
- Crisp pixel art (bricks, anvil, hook, robot, rooms) as punctuation on rules and edges, rendered pixelated.
- Square corners; 3–4px only on tags and buttons; flat with no shadows.
- One statement per section in heavy Gabarito, with small JetBrains Mono labels for data and paths.
- Charcoal bands for "go deeper" and Forge content; a red, rounded footer card as the sign-off.

## Colors

Warm paper neutrals carry the page, and a single family of reds does all the talking.

### Primary
- **Studio Red** (`studio-red`): the brand. Use it for the primary action, the header CTA cell, the wordmark's `studio.`, the hero and header rules, the CTA band and footer card, and the flat block behind pixel art. It is the only colour that fills large areas.
- **Studio Red Deep** (`studio-red-deep`): the hover and pressed state of red fills, and the darker tiles in stepped pixel strips.
- **Studio Red Bright** (`studio-red-bright`) and **Coral Tile** (`coral-tile`): tile variation only, used inside pixel strips and stripe stacks so a red field reads as bricks rather than paint.
- **Oxblood Edge** (`oxblood-edge`): the outline and shaded side of red objects in illustrations and the logo mark. It never appears as text or as a UI fill.

### Neutral
- **Paper Cream** (`paper-cream`): the page canvas and the header, and the text colour on red and charcoal.
- **Sand Panel** (`sand-panel`): raised cells, cards and the right-hand panel of the hero. It is one step warmer than the canvas, so a cell reads as a separate box without a shadow.
- **Peach Rule** (`peach-rule`): hairlines on sand cards, step markers in pipelines, and the occasional top tile in a red strip.
- **Hairline Tan** (`hairline-tan`): the default 1px rule between cells on cream, and quiet borders on secondary buttons.
- **Ink** (`ink`): all body text and headings on cream. The same value also forms the charcoal "go deeper" and Forge bands.
- **Forge Black** (`forge-black`): code panels and dark status pills. It is reserved for things that are literally code or machine state.
- **Mute Taupe** (`mute-taupe`): secondary text on cream (inactive tabs, captions). On charcoal, use cream at 70% instead.
- **Sage OK** (`sage-ok`): the "released" or healthy status dot only.

### Named Rules
**The One Red Family Rule.** Accents come only from the red family: studio red, red deep, red bright, coral and the oxblood edge, plus peach as its warm highlight. Purple, pink or green accents are off-system; sage exists only as a status dot.

**The Flat Field Rule.** Red arrives as solid blocks and stepped tiles, never as a gradient, a glow or tinted text across a paragraph. If you need emphasis, use a red block, not a red gradient.

## Typography

**Display, headline and body font:** Gabarito Variable (with sans-serif)
**Label and data font:** JetBrains Mono Variable (with ui-monospace, monospace)

**Character:** Gabarito is geometric and friendly but heavy at display sizes. It does the persuading in large, tight, bold statements. JetBrains Mono is the engineer's handwriting, kept small and used only for real data: paths, counts, statuses, code and illustrative calculation values.

### Hierarchy
- **Display** (700, `clamp(3rem, 7vw, 6rem)`, 0.95): one per page at most, for a section's name-as-statement such as "The Forge". It is capped at 6rem.
- **Headline** (700, `clamp(2rem, 3.5vw, 3rem)`, 1.1): the one statement each section makes, such as "Go deeper." or "Out of the Forge".
- **Title** (500, `clamp(1.75rem, 2.4vw, 2.25rem)`, 1.15): cell and card titles, and pillar headings. It is lighter than the headline so a grid of cells doesn't shout.
- **Body** (400, 1.125rem, 1.625): section introductions and descriptions. Keep the measure at 60ch or less.
- **Body small** (400, 0.875rem, 1.5): card copy, captions, nav and button labels.
- **Label** (mono 400, 12px, 0.08em tracking): paths (`/forge`), statuses and code. Uppercase is reserved for footer column headings.

### Named Rules
**The No Eyebrow Rule.** A heading carries itself. Don't put a small uppercase kicker or a "01 / 03" counter above it.

**The Mono Means Data Rule.** Monospace appears only where the content is genuinely code, a path, a status or a measurement. It is never a "technical" costume on ordinary labels.

## Layout

The page is a **ruled grid of cells**. Sections are full-bleed colour bands (cream, sand, charcoal or red), and the content inside them sits in a `max-w-[1716px]` container with **60px gutters** on desktop and **24px** on mobile. Inside a section, related items share one bordered grid of equal cells: the hero's 3 × 2 split, Go deeper's three routes, the services bento and the Forge pipeline. The cells are divided by 1px hairlines rather than separated by gaps. Where hairlines cross, a **7px rivet** can mark the joint (the `.rivet` class), but only on cream sections with an established grid.

The header is fixed at **50px**, divided into hairline cells, with the red CTA as the last cell. The first section of every page clears it with `mt-header` and fills `min-h-[calc(100svh-50px)]`.

Section rhythm is generous and asymmetric. Use 80–112px vertical padding, with more space above a heading than below it, and 48–80px between a section's statement and its grid. Equal cells stack on mobile with gaps between them, so any pixel art sitting on a cell's top rule never overlaps the cell above.

### Named Rules
**The One Statement Rule.** Each section makes one statement, which is its headline, and the rest supports it. If a section has two competing focal points, cut one.

**The Shared Rule Rule.** Cells in a grid share their borders, using one hairline and never a double border or a gap with two borders. Stagger the borders (`md:border-l`, `md:border-r-0`) rather than outlining each cell twice.

## Elevation & Depth

The system is **flat**. Depth comes from tonal layering of flat fields: cream for the canvas, sand for raised cells, then red and charcoal for full bands. Hairlines and rivets draw structure without lifting anything off the page. The only shadow belongs to illustrative app-window mockups (`ui-window`), where it depicts a real window on a desktop. The shadow is part of the illustration, not the UI.

### Shadow Vocabulary
- **Mockup window** (`box-shadow: 0 8px 24px rgba(0,0,0,0.18)`): only on illustrated app windows inside visuals.

### Named Rules
**The Flat Sheet Rule.** Interactive surfaces are flat at rest and flat on hover. State is shown by a fill change (sand to cream, or red to red deep) or by a red rule drawing across an edge, never by lifting the element on a shadow.

## Shapes

The form language is **square**, like cut paper and bricks. Cells, bands, panels, the header and the CTA blocks all have 0px corners. Small controls soften slightly: tags use 3px and buttons and chips use 4px. Pills (`rounded-full`) are only for status pills and slide indicators. The one large rounded shape is the **footer card** (14px). It is a deliberate sign-off object: a red card resting on the cream page.

Pixel art keeps hard pixel edges (`image-rendering: pixelated`) and sits on straight rules and block edges. Isometric illustrations (the hero assembly, the structural frame study) use one shared 2:1 axonometric projection with flat three-tone faces: light top, mid left, dark right.

## Components

### Buttons
Buttons are compact, flat and squared off. They read as cut labels, not pills.
- **Shape:** slightly softened corners (4px) for the standard chip-button. CTAs on red bands and the header cell are fully square.
- **Primary:** studio red fill, paper cream text, 10px × 16px, body-small at weight 500, with a trailing chevron in the same colour.
- **Secondary:** sand fill, ink text and a hairline-tan border, with a studio red chevron. On hover the border turns studio red.
- **On red:** paper cream block, studio red text, 12px × 20px, square. On hover it goes to white.
- **Arrow block:** a 40px square with a hairline border and a drawn arrow. Hovering the parent card fills it with studio red and nudges the arrow 2px right (200ms).
- **Focus:** a 2px studio red outline offset by 2px. Focus repeats the hover cue, so keyboard users see the same red rule and red fill.

### Tags and status
- **Status tag:** a 1px studio red border, studio red text, 3px corners and 12px medium text. The wording is exact: `In development`, `Internal · Alpha`, `Experiment` or `Released`.
- **Status pill:** a forge-black pill with cream mono 11px text and a coloured dot. It is used only for live or machine state.

### Cells and cards
- **Corner style:** square (0px).
- **Background:** sand on cream sections; transparent with a 4% cream tint on hover in charcoal bands.
- **Border:** a 1px hairline (hairline-tan on cream, peach on sand, or cream at 15% on charcoal) shared with neighbouring cells.
- **Internal padding:** 24px on mobile and 32px on desktop. Titles sit with their description directly below them; the action row is pushed to the bottom.
- **Hover:** a 2px studio red rule draws across the cell's top edge from the left (300ms, ease-out), and the arrow block fills red.

### Navigation
- **Header:** paper cream, 50px tall and fixed, with a studio red bottom rule. On the left is the logo mark (the portal-frame "m") plus the wordmark `madeley design` in ink and `studio.` in red. On the right, the nav links are lowercase cells divided by red hairlines. The active and hovered cell fills sand with red text. The last cell is the solid red "get your software" CTA with a drawn arrow.
- **Mobile:** the cells compress. The logo mark hides below 420px so the wordmark and three links still fit.

### Pixel-art punctuation (signature)
Small pieces of pixel art sit on the system's lines. They include a brick and robot on the hero's corner, an icon block straddling a cell's top rule, an anvil standing in a red block, and stepped red tile strips (`pixel-edge`) under inner-page heroes. Each is one moment per section, sized as an accent rather than a scene, on a contrasting field so it reads.

### Ruled pipeline
A sequence such as Sketch → Prototype → Studio tool → Product is drawn as one hairline with square markers. Earlier stages have a peach outline; the final stage is a solid studio red square. The track runs horizontally on desktop and vertically on mobile. It replaces arrows and numbering.

## Do's and Don'ts

### Do:
- **Do** rule content into equal cells with 1px hairlines that neighbouring cells share.
- **Do** use studio red as solid blocks and tiles, and keep it for the one primary action per view.
- **Do** keep corners square: 0px for cells and bands, 3–4px for tags and buttons, and pills only for status.
- **Do** place one piece of crisp pixel art per section on a rule or block edge, rendered pixelated, on a field it contrasts with.
- **Do** make one statement per section in Gabarito 700, with the display size capped at 6rem.
- **Do** show interaction with a fill change or a red rule drawing across an edge, at 160–300ms with `cubic-bezier(0.23, 1, 0.32, 1)`.
- **Do** keep all content visible without motion, gate hover effects behind fine pointers, and respect reduced motion.

### Don't:
- **Don't** add drop shadows, glows or blurred colour halos to UI. The site is a flat sheet.
- **Don't** introduce accents outside the red family, such as purple, pink, green or blue tags, or gradients of any hue.
- **Don't** put an eyebrow, kicker or "01 / 03" counter above a heading.
- **Don't** use monospace as decoration. It is for paths, statuses, code and measurements only.
- **Don't** use Unicode arrows or emoji as icons. Draw arrows as SVG at one stroke weight.
- **Don't** fill a section with several competing illustrations, badges and decorative rivets. One pixel-art moment, one statement.
- **Don't** show photoreal renders or soft 3D in the studies. Illustrations are flat vector or pixel art in the system palette.
