import { linearTiming, TransitionSeries } from "@remotion/transitions"
import { fade } from "@remotion/transitions/fade"
import { useVideoConfig } from "remotion"
import { pixelWipe } from "../pixel-wipe"
import { Build } from "./Build"
import { Deliverables } from "./Deliverables"
import { Edit } from "./Edit"
import { Hook } from "./Hook"
import { Showcase } from "./Showcase"
import { SitesEnd } from "./SitesEnd"

// Marketing sites promo: six scenes. 795 scene frames − 5 × 15 = 720 (24 s).
export const SitesPromo = () => {
  const { fps } = useVideoConfig()
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={3.5 * fps}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={pixelWipe()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Build" durationInFrames={5 * fps}>
        <Build />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Edit" durationInFrames={5.5 * fps}>
        <Edit />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={pixelWipe()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Deliverables" durationInFrames={4 * fps}>
        <Deliverables />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={pixelWipe()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="Showcase" durationInFrames={4.5 * fps}>
        <Showcase />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={pixelWipe()}
        timing={linearTiming({ durationInFrames: 15 })}
      />
      <TransitionSeries.Sequence name="End card" durationInFrames={4 * fps}>
        <SitesEnd />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  )
}
