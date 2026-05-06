export const font = {
  sans:
    'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
  mono:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
} as const;

export const colors = {
  bg0: '#07080b',
  bg1: '#0b0c10',
  bg2: '#0f1218',
  panel: 'rgba(255,255,255,0.06)',
  panelStrong: 'rgba(255,255,255,0.10)',
  stroke: 'rgba(255,255,255,0.10)',
  strokeStrong: 'rgba(255,255,255,0.18)',
  text: 'rgba(255,255,255,0.92)',
  textDim: 'rgba(255,255,255,0.66)',
  textFaint: 'rgba(255,255,255,0.44)',
  accent: '#86efac',
  accent2: '#60a5fa',
  warn: '#fb7185',
  amber: '#fbbf24',
} as const;

export const radius = {
  sm: 12,
  md: 18,
  lg: 28,
  xl: 36,
} as const;

export const shadow = {
  soft: '0 14px 44px rgba(0,0,0,0.46)',
  lift: '0 26px 70px rgba(0,0,0,0.58)',
  glowGreen: '0 0 0 1px rgba(134,239,172,0.22), 0 0 36px rgba(134,239,172,0.22)',
  glowBlue: '0 0 0 1px rgba(96,165,250,0.22), 0 0 36px rgba(96,165,250,0.18)',
  glowRed: '0 0 0 1px rgba(251,113,133,0.22), 0 0 36px rgba(251,113,133,0.18)',
} as const;

export const spacing = (n: number) => n * 8;

