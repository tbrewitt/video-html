import React from 'react';
import {colors, radius, shadow, spacing} from '../../styles/tokens';

type Props = React.PropsWithChildren<{
  title?: string;
  style?: React.CSSProperties;
}>;

export const PhoneFrame: React.FC<Props> = ({children, title, style}) => {
  return (
    <div
      style={{
        width: 760,
        height: 1440,
        borderRadius: 60,
        background: colors.bg2,
        border: '1px solid rgba(255,255,255,0.14)',
        boxShadow: shadow.lift,
        padding: spacing(2),
        position: 'relative',
        ...style,
      }}
    >
      <div
        style={{
          height: 40,
          padding: `0 ${spacing(2)}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: colors.textFaint,
          fontSize: 13,
        }}
      >
        <div className="mono">09:41</div>
        {title ? <div style={{opacity: 0.9}}>{title}</div> : <div />}
        <div className="mono" style={{display: 'flex', gap: 10}}>
          <span>5G</span>
          <span>▮▮▮</span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 52,
          left: spacing(2),
          right: spacing(2),
          bottom: spacing(2),
          borderRadius: radius.xl,
          overflow: 'hidden',
          background: 'rgba(0,0,0,0.22)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: 'absolute',
          top: 14,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 210,
          height: 28,
          borderRadius: 999,
          background: 'rgba(0,0,0,0.42)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      />
    </div>
  );
};

