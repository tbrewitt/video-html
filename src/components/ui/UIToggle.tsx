import React from 'react';
import {colors, radius, spacing} from '../../styles/tokens';

type Props = {
  label: string;
  checked: boolean;
  emphasis?: 'normal' | 'dim';
  style?: React.CSSProperties;
};

export const UIToggle: React.FC<Props> = ({label, checked, emphasis = 'normal', style}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing(2),
        padding: `${spacing(1.5)}px ${spacing(2)}px`,
        borderRadius: radius.md,
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid rgba(255,255,255,0.08)`,
        ...style,
      }}
    >
      <div style={{fontSize: 16, color: emphasis === 'dim' ? colors.textDim : colors.text}}>{label}</div>
      <div
        style={{
          width: 42,
          height: 24,
          borderRadius: 999,
          background: checked ? 'rgba(134,239,172,0.22)' : 'rgba(255,255,255,0.10)',
          border: checked ? '1px solid rgba(134,239,172,0.40)' : '1px solid rgba(255,255,255,0.16)',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 3,
            left: checked ? 22 : 3,
            width: 18,
            height: 18,
            borderRadius: 999,
            background: checked ? 'rgba(134,239,172,0.85)' : 'rgba(255,255,255,0.65)',
            boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
          }}
        />
      </div>
    </div>
  );
};

