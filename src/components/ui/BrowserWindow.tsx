import React from 'react';
import {colors, radius, shadow, spacing} from '../../styles/tokens';

type Props = React.PropsWithChildren<{
  url?: string;
  title?: string;
  compact?: boolean;
  style?: React.CSSProperties;
}>;

export const BrowserWindow: React.FC<Props> = ({children, url, title, compact = false, style}) => {
  return (
    <div
      style={{
        width: '100%',
        borderRadius: radius.xl,
        overflow: 'hidden',
        border: `1px solid rgba(255,255,255,0.12)`,
        background: colors.bg2,
        boxShadow: shadow.lift,
        ...style,
      }}
    >
      <div
        style={{
          height: compact ? 54 : 62,
          padding: `0 ${spacing(2.5)}px`,
          display: 'flex',
          alignItems: 'center',
          gap: spacing(2),
          background: 'rgba(255,255,255,0.04)',
          borderBottom: `1px solid rgba(255,255,255,0.10)`,
        }}
      >
        <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
          <Dot color="rgba(251,113,133,0.9)" />
          <Dot color="rgba(251,191,36,0.9)" />
          <Dot color="rgba(134,239,172,0.9)" />
        </div>
        <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: spacing(1.5)}}>
          <div
            style={{
              flex: 1,
              height: compact ? 34 : 38,
              borderRadius: 999,
              background: 'rgba(0,0,0,0.35)',
              border: `1px solid rgba(255,255,255,0.10)`,
              padding: `0 ${spacing(2)}px`,
              display: 'flex',
              alignItems: 'center',
              gap: spacing(1.25),
            }}
          >
            <div style={{width: 10, height: 10, borderRadius: 999, background: 'rgba(96,165,250,0.65)'}} />
            <div className="mono" style={{fontSize: 13, color: colors.textDim, whiteSpace: 'nowrap'}}>
              {url ?? 'example.com'}
            </div>
          </div>
          {title ? (
            <div style={{fontSize: 14, color: colors.textFaint, whiteSpace: 'nowrap'}}>{title}</div>
          ) : null}
        </div>
      </div>
      <div style={{position: 'relative'}}>{children}</div>
    </div>
  );
};

const Dot: React.FC<{color: string}> = ({color}) => {
  return (
    <div
      style={{
        width: 10,
        height: 10,
        borderRadius: 999,
        background: color,
        boxShadow: '0 0 0 1px rgba(0,0,0,0.35)',
      }}
    />
  );
};

