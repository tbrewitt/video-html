import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {CookieBannerCase} from '../data/types';
import {BrowserWindow} from '../components/ui/BrowserWindow';
import {CookieBannerMock} from '../components/ui/CookieBannerMock';
import {Panel} from '../components/ui/Panel';
import {FlowStep} from '../components/motion/FlowStep';
import {SectionTitle} from '../components/motion/SectionTitle';
import {CaptionLine} from '../components/motion/CaptionLine';
import {MetricBadge} from '../components/ui/MetricBadge';
import {SafeArea} from '../components/layout/SafeArea';
import {Grid} from '../components/layout/Grid';
import {Stack} from '../components/layout/Stack';
import {spacing} from '../styles/tokens';
import {BROWSER} from './layout';

type Props = {
  data: CookieBannerCase;
};

export const MechanicTwoScene: React.FC<Props> = ({data}) => {
  const f = useCurrentFrame();
  const bgScale = interpolate(f, [0, 70], [1.0, 1.06], {extrapolateRight: 'clamp'});
  const bgO = interpolate(f, [0, 20], [0.14, 0.10], {extrapolateRight: 'clamp'});
  const panelIn = interpolate(f, [8, 26], [24, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: BROWSER.x,
          top: BROWSER.y + 40,
          width: BROWSER.w,
          transform: `scale(${bgScale})`,
          transformOrigin: '50% 80%',
          filter: 'blur(1.2px)',
          opacity: bgO,
        }}
      >
        <BrowserWindow url="atlas.travel" title="Checkout" compact>
          <CookieBannerMock mode="banner" bannerProgress={1} />
        </BrowserWindow>
      </div>

      <SafeArea>
        <div style={{display: 'flex', flexDirection: 'column', gap: spacing(2), maxWidth: 920}}>
          <SectionTitle kicker={data.sections[1].label} title={data.sections[1].title} start={0} />
          <CaptionLine start={14} tone="green" text={data.sections[1].captionA} />
          <CaptionLine start={32} tone="red" text={data.sections[1].captionB ?? ''} />
        </div>

        <div style={{marginTop: spacing(4), transform: `translateY(${panelIn}px)`}}>
          <Grid columns={2} gap={2}>
            <Panel kicker="Path A" title="Accept → Done" tone="green">
              <Stack gap={1.25}>
                <MetricBadge label="taps" value="1" tone="green" />
                <FlowStep start={18} index={1} label="Accept all" tone="green" />
                <FlowStep start={26} index={2} label="Back to checkout" tone="green" />
              </Stack>
            </Panel>
            <Panel kicker="Path B" title="Reject → Work" tone="red">
              <Stack gap={1.25}>
                <MetricBadge label="taps" value="4–6" tone="red" />
                <FlowStep start={22} index={1} label="Manage" tone="red" />
                <FlowStep start={30} index={2} label="Preferences" tone="red" />
                <FlowStep start={38} index={3} label="Partners" tone="red" />
                <FlowStep start={46} index={4} label="Save" tone="red" />
              </Stack>
            </Panel>
          </Grid>
        </div>
      </SafeArea>
    </AbsoluteFill>
  );
};

