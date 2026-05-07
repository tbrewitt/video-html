import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import './styles/global.css';
import {cookieBannerCase} from './data/cookie-banner-case';
import {AudioTracks} from './components/motion/AudioTracks';
import {SFX_CUES, VOICEOVER_FILE} from './config/audioConfig';
import {HookScene} from './scenes/HookScene';
import {PremiseScene} from './scenes/PremiseScene';
import {MechanicOneScene} from './scenes/MechanicOneScene';
import {MechanicTwoScene} from './scenes/MechanicTwoScene';
import {MechanicThreeScene} from './scenes/MechanicThreeScene';
import {SummaryScene} from './scenes/SummaryScene';
import {EndCardScene} from './scenes/EndCardScene';

export const Video: React.FC = () => {
  const t = cookieBannerCase.timing;
  return (
    <AbsoluteFill className="v-root">
      <div className="v-grain" />
      <AudioTracks voiceoverFile={VOICEOVER_FILE} sfx={SFX_CUES} />

      <Sequence from={t.hook.start} durationInFrames={t.hook.duration}>
        <HookScene data={cookieBannerCase} />
      </Sequence>
      <Sequence from={t.premise.start} durationInFrames={t.premise.duration}>
        <PremiseScene data={cookieBannerCase} />
      </Sequence>
      <Sequence from={t.mechanicOne.start} durationInFrames={t.mechanicOne.duration}>
        <MechanicOneScene data={cookieBannerCase} />
      </Sequence>
      <Sequence from={t.mechanicTwo.start} durationInFrames={t.mechanicTwo.duration}>
        <MechanicTwoScene data={cookieBannerCase} />
      </Sequence>
      <Sequence from={t.mechanicThree.start} durationInFrames={t.mechanicThree.duration}>
        <MechanicThreeScene data={cookieBannerCase} />
      </Sequence>
      <Sequence from={t.summary.start} durationInFrames={t.summary.duration}>
        <SummaryScene data={cookieBannerCase} />
      </Sequence>
      <Sequence from={t.endCard.start} durationInFrames={t.endCard.duration}>
        <EndCardScene data={cookieBannerCase} />
      </Sequence>
    </AbsoluteFill>
  );
};
