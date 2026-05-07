import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {CookieBannerCase} from '../data/types';
import {BrowserWindow} from '../components/ui/BrowserWindow';
import {CookieBannerMock} from '../components/ui/CookieBannerMock';
import {DimmedFocusLayer} from '../components/motion/DimmedFocusLayer';
import {HighlightRing} from '../components/motion/HighlightRing';
import {ArrowConnector} from '../components/motion/ArrowConnector';
import {Callout} from '../components/motion/Callout';
import {SectionTitle} from '../components/motion/SectionTitle';
import {CaptionLine} from '../components/motion/CaptionLine';
import {SafeArea} from '../components/layout/SafeArea';
import {spacing} from '../styles/tokens';
import {BROWSER} from './layout';

type Props = {
  data: CookieBannerCase;
};

const ACCEPT_RECT = {x: 580, y: 910, w: 320, h: 54, r: 18};

export const MechanicOneScene: React.FC<Props> = ({data}) => {
  const f = useCurrentFrame();
  const bannerP = interpolate(f, [0, 12], [1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const focusStart = 20;
  const ringStart = 26;

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: BROWSER.x, top: BROWSER.y, width: BROWSER.w}}>
        <BrowserWindow url="atlas.travel" title="Checkout" compact>
          <div style={{position: 'relative', width: '100%', height: BROWSER.contentH}}>
            <CookieBannerMock mode="banner" bannerProgress={bannerP} />
            <DimmedFocusLayer
              start={focusStart}
              opacity={0.74}
              width={BROWSER.w}
              height={BROWSER.contentH}
              focus={ACCEPT_RECT}
            />
            <HighlightRing x={ACCEPT_RECT.x - 10} y={ACCEPT_RECT.y - 10} w={ACCEPT_RECT.w + 20} h={ACCEPT_RECT.h + 20} start={ringStart} />
            <ArrowConnector
              from={{x: 320, y: 760}}
              to={{x: ACCEPT_RECT.x + 36, y: ACCEPT_RECT.y + 14}}
              start={34}
              duration={18}
              color="rgba(134,239,172,0.72)"
              viewBoxWidth={BROWSER.w}
              viewBoxHeight={BROWSER.contentH}
            />
          </div>
        </BrowserWindow>
      </div>

      <SafeArea>
        <div style={{display: 'flex', flexDirection: 'column', gap: spacing(2), maxWidth: 920}}>
          <SectionTitle kicker={data.sections[0].label} title={data.sections[0].title} start={0} />
          <CaptionLine start={18} tone="green" text={data.sections[0].captionA} />
          <CaptionLine start={44} tone="neutral" text={data.sections[0].captionB ?? ''} style={{maxWidth: 820}} />
        </div>
      </SafeArea>

      <div style={{position: 'absolute', left: 86, top: 1160, width: 380}}>
        <Callout start={36} tone="green" label="Size + contrast" detail="Primary button: bigger, brighter, closer." />
      </div>
      <div style={{position: 'absolute', left: 86, top: 1312, width: 380}}>
        <Callout start={54} tone="neutral" label="Secondary options fade" detail="Same row, less signal, less urgency." />
      </div>
    </AbsoluteFill>
  );
};

