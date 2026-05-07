import React from 'react';
import {colors, radius, spacing} from '../../styles/tokens';

type Props = {
  label: string;
  value: string;
  tone?: 'neutral' | 'green' | 'blue' | 'red' | 'amber';
  style?: React.CSSProperties;
};

const toneColor: Record<NonNullable<Props['tone']>, string> = {
  neutral: colors.textDim,
  green: colors.accent,
  blue: colors.accent2,
  red: colors.warn,
  amber: colors.amber,
};

export const MetricBadge: React.FC<Props> = ({label, value, tone = 'neutral', style}) => {
  const c = toneColor[tone];
  return (
    <div
      style={{
        padding: `${spacing(1)}px ${spacing(1.5)}px`,
        borderRadius: radius.md,
        background: 'rgba(0,0,0,0.26)',
        border: `1px solid rgba(255,255,255,0.10)`,
        display: 'inline-flex',
        alignItems: 'baseline',
        gap: spacing(1),
        ...style,
      }}
    >
      <span className="mono" style={{fontSize: 12, color: colors.textFaint}}>
        {label}
      </span>
      <span className="mono" style={{fontSize: 14, color: c}}>
        {value}
      </span>
    </div>
  );
};

