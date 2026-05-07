import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

type Props = {
  x: number;
  y: number;
  w: number;
  h: number;
  start: number;
  duration?: number;
  color?: string;
  radius?: number;
  style?: React.CSSProperties;
};

export const HighlightRing: React.FC<Props> = ({
  x,
  y,
  w,
  h,
  start,
  duration = 18,
  color = 'rgba(134,239,172,0.92)',
  radius = 18,
  style,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const o = interpolate(p, [0, 0.15, 1], [0, 1, 1]);
  const s = interpolate(p, [0, 1], [0.96, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        borderRadius: radius,
        boxShadow: `0 0 0 1px rgba(255,255,255,0.06), 0 0 0 2px ${color}, 0 0 40px rgba(134,239,172,0.18)`,
        outline: `1px solid rgba(0,0,0,0.22)`,
        opacity: o,
        transform: `scale(${s})`,
        ...style,
      }}
    />
  );
};

