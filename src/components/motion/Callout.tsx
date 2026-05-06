import React from 'react';
import {useCurrentFrame} from 'remotion';
import {fade, rise} from '../../lib/anim';
import {colors, radius, spacing} from '../../styles/tokens';

type Props = {
  label: string;
  detail?: string;
  start: number;
  tone?: 'neutral' | 'green' | 'blue' | 'red' | 'amber';
  style?: React.CSSProperties;
};

const toneToAccent: Record<NonNullable<Props['tone']>, string> = {
  neutral: 'rgba(255,255,255,0.44)',
  green: 'rgba(134,239,172,0.85)',
  blue: 'rgba(96,165,250,0.85)',
  red: 'rgba(251,113,133,0.85)',
  amber: 'rgba(251,191,36,0.88)',
};

export const Callout: React.FC<Props> = ({label, detail, start, tone = 'neutral', style}) => {
  const f = useCurrentFrame();
  const o = fade(f, start, 12);
  const y = rise(f, start, 18, 14);
  const a = toneToAccent[tone];

  return (
    <div
      style={{
        opacity: o,
        transform: `translateY(${y}px)`,
        padding: `${spacing(1.5)}px ${spacing(2)}px`,
        borderRadius: radius.lg,
        background: 'rgba(0,0,0,0.38)',
        border: `1px solid rgba(255,255,255,0.12)`,
        boxShadow: `0 0 0 1px rgba(0,0,0,0.25), 0 20px 50px rgba(0,0,0,0.55)`,
        ...style,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: spacing(1.25)}}>
        <div style={{width: 10, height: 10, borderRadius: 999, background: a, boxShadow: `0 0 26px ${a}`}} />
        <div style={{fontSize: 18, letterSpacing: -0.2, color: colors.text}}>{label}</div>
      </div>
      {detail ? (
        <div style={{marginTop: 8, fontSize: 14, lineHeight: 1.2, color: colors.textDim}}>{detail}</div>
      ) : null}
    </div>
  );
};
