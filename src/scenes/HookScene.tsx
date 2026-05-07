import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {CookieBannerCase} from '../data/types';
import {BrowserWindow} from '../components/ui/BrowserWindow';
import {CookieBannerMock} from '../components/ui/CookieBannerMock';
import {CaptionLine} from '../components/motion/CaptionLine';
import {SafeArea} from '../components/layout/SafeArea';
import {pop} from '../lib/anim';
import {BROWSER} from './layout';

type Props = {
  data: CookieBannerCase;
};

export const HookScene: React.FC<Props> = ({data}) => {
  const f = useCurrentFrame();
  const inP = pop(f, 0, {damping: 18, stiffness: 160});
  const bannerP = interpolate(f, [10, 34], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: BROWSER.x,
          top: BROWSER.y,
          width: BROWSER.w,
          transform: `translateY(${(1 - inP) * 18}px) scale(${0.985 + inP * 0.015})`,
          transformOrigin: '50% 35%',
        }}
      >
        <BrowserWindow url="atlas.travel" title="Checkout" compact>
          <CookieBannerMock mode="banner" bannerProgress={bannerP} />
        </BrowserWindow>
      </div>

      <SafeArea>
        <CaptionLine
          start={4}
          tone="red"
          text={data.hook}
          style={{maxWidth: 720}}
        />
      </SafeArea>
    </AbsoluteFill>
  );
};

