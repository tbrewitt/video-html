import {Easing, interpolate, spring, type SpringConfig} from 'remotion';

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

export const fade = (frame: number, start: number, duration: number) => {
  return interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
};

export const rise = (frame: number, start: number, duration: number, distance = 16) => {
  const p = fade(frame, start, duration);
  return (1 - p) * distance;
};

export const pop = (frame: number, start: number, config?: Partial<SpringConfig>) => {
  return spring({
    frame: frame - start,
    fps: 30,
    config: {damping: 16, stiffness: 180, mass: 0.8, ...config},
  });
};
