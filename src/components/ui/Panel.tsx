import React from 'react';
import {colors, radius, shadow, spacing} from '../../styles/tokens';

type Props = React.PropsWithChildren<{
  title?: string;
  kicker?: string;
  tone?: 'neutral' | 'green' | 'blue' | 'red' | 'amber';
  style?: React.CSSProperties;
}>;

const toneToGlow: Record<NonNullable<Props['tone']>, string> = {
  neutral: '0 0 0 1px rgba(255,255,255,0.10), 0 18px 60px rgba(0,0,0,0.55)',
  green: shadow.glowGreen,
  blue: shadow.glowBlue,
  red: shadow.glowRed,
  amber: '0 0 0 1px rgba(251,191,36,0.18), 0 0 36px rgba(251,191,36,0.16)',
};

export const Panel: React.FC<Props> = ({children, title, kicker, tone = 'neutral', style}) => {
  return (
    <div
      style={{
        borderRadius: radius.lg,
        background: colors.panel,
        border: `1px solid ${colors.stroke}`,
        boxShadow: toneToGlow[tone],
        backdropFilter: 'blur(18px)',
        padding: spacing(3),
        ...style,
      }}
    >
      {(title || kicker) && (
        <div style={{marginBottom: spacing(2)}}>
          {kicker ? <div className="kicker mono">{kicker}</div> : null}
          {title ? (
            <div style={{fontSize: 30, letterSpacing: -0.6, lineHeight: 1.08}}>{title}</div>
          ) : null}
        </div>
      )}
      {children}
    </div>
  );
};
