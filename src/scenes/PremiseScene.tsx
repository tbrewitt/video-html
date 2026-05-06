import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {CookieBannerCase} from '../data/types';
import {BrowserWindow} from '../components/ui/BrowserWindow';
import {CookieBannerMock} from '../components/ui/CookieBannerMock';
import {Panel} from '../components/ui/Panel';
import {FlowStep} from '../components/motion/FlowStep';
import {SafeArea} from '../components/layout/SafeArea';
import {spacing} from '../styles/tokens';
import {BROWSER} from './layout';

type Props = {
  data: CookieBannerCase;
};

export const PremiseScene: React.FC<Props> = ({data}) => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 50], [1.02, 1.09], {extrapolateRight: 'clamp'});
  const panY = interpolate(f, [0, 50], [0, -34], {extrapolateRight: 'clamp'});
  const bannerP = interpolate(f, [0, 16], [1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: BROWSER.x,
          top: BROWSER.y,
          width: BROWSER.w,
          transform: `translateY(${panY}px) scale(${zoom})`,
          transformOrigin: '50% 80%',
          opacity: 0.98,
        }}
      >
        <BrowserWindow url="atlas.travel" title="Checkout" compact>
          <CookieBannerMock mode="banner" bannerProgress={bannerP} />
        </BrowserWindow>
      </div>

      <SafeArea>
        <Panel
          kicker="Case file"
          title="3 tricks this banner uses on you"
          tone="blue"
          style={{maxWidth: 920, marginTop: spacing(1)}}
        >
          <div style={{display: 'grid', gridTemplateColumns: '1fr', gap: spacing(1.5)}}>
            <FlowStep index={1} label={data.sections[0].title} start={14} tone="blue" />
            <FlowStep index={2} label={data.sections[1].title} start={22} tone="blue" />
            <FlowStep index={3} label={data.sections[2].title} start={30} tone="blue" />
          </div>
        </Panel>
      </SafeArea>
    </AbsoluteFill>
  );
};

