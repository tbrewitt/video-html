import React from 'react';
import {colors, radius, spacing} from '../../styles/tokens';

type Props = {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'lg';
  rightSlot?: React.ReactNode;
  style?: React.CSSProperties;
};

export const UIButton: React.FC<Props> = ({
  label,
  variant = 'secondary',
  size = 'md',
  rightSlot,
  style,
}) => {
  const height = size === 'lg' ? 54 : 44;
  const padX = size === 'lg' ? spacing(3) : spacing(2.5);
  const fontSize = size === 'lg' ? 18 : 16;

  const base: React.CSSProperties = {
    height,
    paddingLeft: padX,
    paddingRight: rightSlot ? spacing(2) : padX,
    borderRadius: radius.md,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing(1.5),
    fontSize,
    letterSpacing: -0.2,
    userSelect: 'none',
  };

  const variants: Record<NonNullable<Props['variant']>, React.CSSProperties> = {
    primary: {
      background: `linear-gradient(180deg, rgba(134,239,172,0.18), rgba(134,239,172,0.10))`,
      border: `1px solid rgba(134,239,172,0.38)`,
      color: colors.text,
      boxShadow: '0 0 0 1px rgba(134,239,172,0.16), 0 18px 38px rgba(0,0,0,0.5)',
    },
    secondary: {
      background: 'rgba(255,255,255,0.08)',
      border: `1px solid ${colors.stroke}`,
      color: colors.text,
    },
    ghost: {
      background: 'rgba(255,255,255,0.02)',
      border: `1px solid rgba(255,255,255,0.06)`,
      color: colors.textDim,
    },
  };

  return (
    <div style={{...base, ...variants[variant], ...style}}>
      <span style={{whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{label}</span>
      {rightSlot ? <span style={{opacity: 0.8}}>{rightSlot}</span> : null}
    </div>
  );
};

