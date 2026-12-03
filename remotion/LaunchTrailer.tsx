import { linearTiming, TransitionSeries } from "@remotion/transitions"
import { fade } from "@remotion/transitions/fade"
import { useVideoConfig } from "remotion"
import { pixelWipe } from "./pixel-wipe"
import { EndCard } from "./scenes/EndCard"
import { Forge } from "./scenes/Forge"
import { Opening } from "./scenes/Opening"
import { Pillars } from "./scenes/Pillars"
import { Principle } from "./scenes/Principle"
import { Studio } from "./scenes/Studio"
import { Wordmark } from "./scenes/Wordmark"

// Launch trailer: seven scenes joined by pixel wipes.
// Scene total 855 frames minus 6 × 15-frame transitions = 765 frames (25.5 s).
export const LaunchTrailer = () => {
  const { fps } = useVideoConfig()
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Opening" durationInFrames={5 * fps}>
        <Opening />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={pixelWipe()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Wordmark" durationInFrames={3.5 * fps}>
        <Wordmark />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={pixelWipe()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Pillars" durationInFrames={4 * fps}>
        <Pillars />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Studio" durationInFrames={3.5 * fps}>
        <Studio />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={pixelWipe()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Forge" durationInFrames={5 * fps}>
        <Forge />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={pixelWipe()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Principle" durationInFrames={3.5 * fps}>
        <Principle />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={pixelWipe()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="End card" durationInFrames={4 * fps}>
        <EndCard />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  )
}
