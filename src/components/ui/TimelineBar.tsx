import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {colors, radius} from '../../styles/tokens';

type Props = {
  startFrame: number;
  endFrame: number;
  tone?: 'neutral' | 'green' | 'blue' | 'red';
  style?: React.CSSProperties;
};

const toneToColor: Record<NonNullable<Props['tone']>, string> = {
  neutral: 'rgba(255,255,255,0.32)',
  green: 'rgba(134,239,172,0.50)',
  blue: 'rgba(96,165,250,0.50)',
  red: 'rgba(251,113,133,0.50)',
};

export const TimelineBar: React.FC<Props> = ({startFrame, endFrame, tone = 'neutral', style}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        height: 6,
        borderRadius: 999,
        background: 'rgba(255,255,255,0.08)',
        overflow: 'hidden',
        border: `1px solid ${colors.stroke}`,
        ...style,
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${p * 100}%`,
          borderRadius: radius.md,
          background: `linear-gradient(90deg, ${toneToColor[tone]}, rgba(255,255,255,0.08))`,
        }}
      />
    </div>
  );
};

