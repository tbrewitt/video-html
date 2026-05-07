import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import type {CookieBannerCase} from '../data/types';
import {SafeArea} from '../components/layout/SafeArea';
import {Panel} from '../components/ui/Panel';
import {colors, spacing} from '../styles/tokens';

type Props = {
  data: CookieBannerCase;
};

export const EndCardScene: React.FC<Props> = ({data}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const y = interpolate(f, [0, 18], [18, 0], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <SafeArea>
        <div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Panel
            tone="neutral"
            style={{
              width: '100%',
              maxWidth: 920,
              padding: spacing(4),
              opacity: o,
              transform: `translateY(${y}px)`,
            }}
          >
            <div style={{fontSize: 50, letterSpacing: -1.1, lineHeight: 1.06}}>{data.endThesis}</div>
            <div style={{marginTop: spacing(2), fontSize: 16, color: colors.textFaint}} className="mono">
              Part 2: hotel booking urgency
            </div>
          </Panel>
        </div>
      </SafeArea>
    </AbsoluteFill>
  );
};

