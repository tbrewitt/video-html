import React from 'react';
import {useCurrentFrame} from 'remotion';
import {fade, rise} from '../../lib/anim';
import {colors, radius, spacing} from '../../styles/tokens';

type Props = {
  index: number;
  label: string;
  start: number;
  tone?: 'neutral' | 'green' | 'red' | 'blue';
  style?: React.CSSProperties;
};

const toneToDot: Record<NonNullable<Props['tone']>, string> = {
  neutral: 'rgba(255,255,255,0.50)',
  green: 'rgba(134,239,172,0.88)',
  red: 'rgba(251,113,133,0.88)',
  blue: 'rgba(96,165,250,0.88)',
};

export const FlowStep: React.FC<Props> = ({index, label, start, tone = 'neutral', style}) => {
  const f = useCurrentFrame();
  const o = fade(f, start, 10);
  const y = rise(f, start, 16, 12);
  const dot = toneToDot[tone];

  return (
    <div
      style={{
        opacity: o,
        transform: `translateY(${y}px)`,
        padding: `${spacing(1.5)}px ${spacing(2)}px`,
        borderRadius: radius.lg,
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid rgba(255,255,255,0.10)`,
        display: 'flex',
        alignItems: 'center',
        gap: spacing(1.5),
        ...style,
      }}
    >
      <div
        className="mono"
        style={{
          width: 34,
          height: 34,
          borderRadius: 999,
          background: 'rgba(0,0,0,0.28)',
          border: `1px solid rgba(255,255,255,0.12)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: colors.textDim,
          fontSize: 14,
        }}
      >
        {index}
      </div>
      <div style={{flex: 1, fontSize: 18, letterSpacing: -0.25, color: colors.text}}>{label}</div>
      <div style={{width: 10, height: 10, borderRadius: 999, background: dot, boxShadow: `0 0 18px ${dot}`}} />
    </div>
  );
};

