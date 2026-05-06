import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {CookieBannerCase} from '../data/types';
import {BrowserWindow} from '../components/ui/BrowserWindow';
import {CookieBannerMock} from '../components/ui/CookieBannerMock';
import {SectionTitle} from '../components/motion/SectionTitle';
import {CaptionLine} from '../components/motion/CaptionLine';
import {Callout} from '../components/motion/Callout';
import {MetricBadge} from '../components/ui/MetricBadge';
import {SafeArea} from '../components/layout/SafeArea';
import {spacing} from '../styles/tokens';
import {BROWSER} from './layout';

type Props = {
  data: CookieBannerCase;
};

export const MechanicThreeScene: React.FC<Props> = ({data}) => {
  const f = useCurrentFrame();
  const panelP = interpolate(f, [6, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const nudge = interpolate(f, [0, 90], [0, -22], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: BROWSER.x, top: BROWSER.y, width: BROWSER.w, transform: `translateY(${nudge}px)`}}>
        <BrowserWindow url="atlas.travel" title="Cookie preferences" compact>
          <CookieBannerMock mode="overload" panelProgress={panelP} />
        </BrowserWindow>
      </div>

      <SafeArea>
        <div style={{display: 'flex', flexDirection: 'column', gap: spacing(2), maxWidth: 920}}>
          <SectionTitle kicker={data.sections[2].label} title={data.sections[2].title} start={0} />
          <CaptionLine start={18} tone="neutral" text={data.sections[2].captionA} style={{maxWidth: 900}} />
        </div>

        <div style={{marginTop: spacing(3), display: 'flex', gap: spacing(1.25), flexWrap: 'wrap', maxWidth: 920}}>
          <MetricBadge label="categories" value="12" tone="amber" />
          <MetricBadge label="toggles" value="40+" tone="amber" />
          <MetricBadge label="vendors" value="300+" tone="amber" />
        </div>
      </SafeArea>

      <div style={{position: 'absolute', left: 86, top: 1200, width: 400}}>
        <Callout start={30} tone="amber" label="Overload by design" detail="Too many switches = decision fatigue." />
      </div>
      <div style={{position: 'absolute', left: 86, top: 1356, width: 400}}>
        <Callout start={48} tone="neutral" label="Default wins" detail="When it’s messy, people pick the obvious path." />
      </div>
    </AbsoluteFill>
  );
};

