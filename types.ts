export enum DotShape {
  Circle = "CIRCLE",
  Square = "SQUARE",
  Diamond = "DIAMOND",
}

export enum PatternType {
  Wave = "WAVE",
  Ripples = "RIPPLES",
  Kaleidoscope = "KALEIDOSCOPE",
  HeartBurst = "HEART_BURST",
  Pentagram = "PENTAGRAM",
}

export interface AnimationParams {
  // Grid settings
  cols: number;
  rows: number;
  gap: number;

  // Dot appearance
  baseSize: number;
  colorStart: string;
  colorEnd: string;
  shape: DotShape;
  pattern: PatternType;

  // Wave mathematics
  frequencyX: number; // Controls the "tightness" of the horizontal waves
  frequencyY: number; // Controls the "tightness" of the vertical waves
  amplitude: number; // How big the dots get
  speed: number; // Animation speed
}

export const DEFAULT_PARAMS: AnimationParams = {
  cols: 46,
  rows: 36,
  gap: 15,
  baseSize: 0.5,
  colorStart: "#ff00f7", // Magenta/Purple
  colorEnd: "#ffffff", // White (for dark background)
  shape: DotShape.Square,
  pattern: PatternType.HeartBurst,
  frequencyX: 0.05,
  frequencyY: 0.05,
  amplitude: 3.7,
  speed: 0.02,
};
