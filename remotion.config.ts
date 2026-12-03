// Remotion CLI config. The trailer lives in remotion/ with its own public
// folder, so its assets never ship with the Astro site's public/.
import { Config } from "@remotion/cli/config"

Config.setEntryPoint("./remotion/index.ts")
Config.setPublicDir("./remotion/public")
Config.setVideoImageFormat("jpeg")
