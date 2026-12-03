import { Composition, Folder } from "remotion"
import { LaunchTrailer } from "./LaunchTrailer"
import { Build } from "./sites/Build"
import { Deliverables } from "./sites/Deliverables"
import { Edit } from "./sites/Edit"
import { Hook } from "./sites/Hook"
import { Showcase } from "./sites/Showcase"
import { SitesEnd } from "./sites/SitesEnd"
import { SitesPromo } from "./sites/SitesPromo"
import { EndCard } from "./scenes/EndCard"
import { Forge } from "./scenes/Forge"
import { Opening } from "./scenes/Opening"
import { Pillars } from "./scenes/Pillars"
import { Principle } from "./scenes/Principle"
import { Studio } from "./scenes/Studio"
import { Wordmark } from "./scenes/Wordmark"

export const RemotionRoot = () => (
  <>
    <Composition
      id="LaunchTrailer"
      component={LaunchTrailer}
      durationInFrames={765}
      fps={30}
      width={1920}
      height={1080}
    />
    <Folder name="Scenes">
      <Composition
        id="Opening"
        component={Opening}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Wordmark"
        component={Wordmark}
        durationInFrames={105}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Pillars"
        component={Pillars}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Studio"
        component={Studio}
        durationInFrames={105}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Forge"
        component={Forge}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Principle"
        component={Principle}
        durationInFrames={105}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="EndCard"
        component={EndCard}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
    <Composition
      id="SitesPromo"
      component={SitesPromo}
      durationInFrames={720}
      fps={30}
      width={1920}
      height={1080}
    />
    <Folder name="Sites-scenes">
      <Composition
        id="SitesHook"
        component={Hook}
        durationInFrames={105}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SitesBuild"
        component={Build}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SitesEdit"
        component={Edit}
        durationInFrames={165}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SitesDeliverables"
        component={Deliverables}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SitesShowcase"
        component={Showcase}
        durationInFrames={135}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SitesEnd"
        component={SitesEnd}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
  </>
)
