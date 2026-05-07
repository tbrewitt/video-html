export const BROWSER = {
  x: 80,
  y: 520,
  w: 920,
  chromeH: 62,
  contentH: 1060,
  get h() {
    return this.chromeH + this.contentH;
  },
} as const;

