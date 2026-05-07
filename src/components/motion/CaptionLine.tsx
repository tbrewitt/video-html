import React from 'react';
import {useCurrentFrame} from 'remotion';
import {fade, rise} from '../../lib/anim';
import {colors, radius, spacing} from '../../styles/tokens';

type Props = {
  text: string;
  start: number;
  tone?: 'neutral' | 'green' | 'blue' | 'red';
  style?: React.CSSProperties;
};

const toneToBorder: Record<NonNullable<Props['tone']>, string> = {
  neutral: 'rgba(255,255,255,0.12)',
  green: 'rgba(134,239,172,0.26)',
  blue: 'rgba(96,165,250,0.26)',
  red: 'rgba(251,113,133,0.26)',
};

export const CaptionLine: React.FC<Props> = ({text, start, tone = 'neutral', style}) => {
  const f = useCurrentFrame();
  const o = fade(f, start, 12);
  const y = rise(f, start, 16, 14);

  return (
    <div
      style={{
        opacity: o,
        transform: `translateY(${y}px)`,
        padding: `${spacing(1.5)}px ${spacing(2)}px`,
        borderRadius: radius.lg,
        background: 'rgba(0,0,0,0.32)',
        border: `1px solid ${toneToBorder[tone]}`,
        color: colors.text,
        fontSize: 22,
        letterSpacing: -0.35,
        lineHeight: 1.18,
        maxWidth: 920,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

