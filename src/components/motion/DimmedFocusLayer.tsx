import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

type Props = {
  start: number;
  opacity?: number;
  focus?: {x: number; y: number; w: number; h: number; r?: number};
  width?: number;
  height?: number;
};

export const DimmedFocusLayer: React.FC<Props> = ({start, opacity = 0.72, focus, width = 1080, height = 1920}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [start, start + 10], [0, opacity], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (!focus) {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `rgba(0,0,0,${o})`,
          pointerEvents: 'none',
        }}
      />
    );
  }

  const r = focus.r ?? 18;
  const hole = `${focus.x}px ${focus.y}px ${focus.w}px ${focus.h}px`;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        WebkitMaskImage: `radial-gradient(circle at 0 0, #000 0 0), linear-gradient(#000, #000)`,
      }}
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', inset: 0}}>
        <defs>
          <mask id="focus-mask">
            <rect x="0" y="0" width={width} height={height} fill="white" />
            <rect x={focus.x} y={focus.y} width={focus.w} height={focus.h} rx={r} ry={r} fill="black" />
          </mask>
        </defs>
        <rect x="0" y="0" width={width} height={height} fill={`rgba(0,0,0,${o})`} mask="url(#focus-mask)" />
      </svg>
      <div style={{position: 'absolute', left: focus.x, top: focus.y, width: focus.w, height: focus.h}} data-hole={hole} />
    </div>
  );
};
