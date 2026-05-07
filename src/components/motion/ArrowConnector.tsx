import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

type Point = {x: number; y: number};

type Props = {
  from: Point;
  to: Point;
  start: number;
  duration?: number;
  color?: string;
  width?: number;
  viewBoxWidth?: number;
  viewBoxHeight?: number;
  style?: React.CSSProperties;
};

export const ArrowConnector: React.FC<Props> = ({
  from,
  to,
  start,
  duration = 18,
  color = 'rgba(255,255,255,0.62)',
  width = 2,
  viewBoxWidth = 1080,
  viewBoxHeight = 1920,
  style,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const cx = from.x + dx * 0.5;
  const cy = from.y + dy * 0.1;

  const d = `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
  const approxLen = Math.hypot(dx, dy) * 1.2;

  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'visible',
        pointerEvents: 'none',
        ...style,
      }}
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
    >
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={color} />
        </marker>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={`${approxLen}`}
        strokeDashoffset={`${approxLen * (1 - p)}`}
        markerEnd="url(#arrow)"
      />
    </svg>
  );
};
