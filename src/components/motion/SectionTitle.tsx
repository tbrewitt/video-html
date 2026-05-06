import React from 'react';
import {useCurrentFrame} from 'remotion';
import {fade, rise} from '../../lib/anim';
import {colors, spacing} from '../../styles/tokens';

type Props = {
  kicker: string;
  title: string;
  start: number;
  style?: React.CSSProperties;
};

export const SectionTitle: React.FC<Props> = ({kicker, title, start, style}) => {
  const f = useCurrentFrame();
  const o = fade(f, start, 14);
  const y = rise(f, start, 18, 18);

  return (
    <div style={{opacity: o, transform: `translateY(${y}px)`, ...style}}>
      <div className="kicker mono" style={{color: colors.textFaint}}>
        {kicker}
      </div>
      <div style={{marginTop: spacing(1), fontSize: 54, letterSpacing: -1.2, lineHeight: 1.03}}>
        {title}
      </div>
    </div>
  );
};

