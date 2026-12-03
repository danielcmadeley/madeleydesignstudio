import type { ImageMetadata } from "astro"
import anvil from "@/assets/pixel/anvil.png"
import brick from "@/assets/pixel/brick.png"
import codeWindow from "@/assets/pixel/code-window.png"
import house from "@/assets/pixel/house.png"
import mac from "@/assets/pixel/mac.png"
import robot from "@/assets/pixel/robot.png"
import studioRoom from "@/assets/pixel/studio-room.png"
import beam from "@/assets/stickers/beam.png"
import blueprint from "@/assets/stickers/blueprint.png"
import bolt from "@/assets/stickers/bolt.png"
import chat from "@/assets/stickers/chat.png"
import compass from "@/assets/stickers/compass.png"
import cursor from "@/assets/stickers/cursor.png"
import database from "@/assets/stickers/database.png"
import hardhat from "@/assets/stickers/hardhat.png"
import hook from "@/assets/stickers/hook.png"
import ibeam from "@/assets/stickers/ibeam.png"
import laptop from "@/assets/stickers/laptop.png"
import ruler from "@/assets/stickers/ruler.png"
import type { PIXEL_ICON_NAMES } from "../../sanity/schemaTypes/iconOptions"

export type PixelIconName = (typeof PIXEL_ICON_NAMES)[number]

// Static pixel art. The names are also the options of the Sanity icon field.
export const pixelIcons: Record<PixelIconName, ImageMetadata> = {
  anvil,
  beam,
  blueprint,
  bolt,
  brick,
  chat,
  "code-window": codeWindow,
  compass,
  cursor,
  database,
  hardhat,
  hook,
  house,
  ibeam,
  laptop,
  mac,
  robot,
  ruler,
  "studio-room": studioRoom,
}
