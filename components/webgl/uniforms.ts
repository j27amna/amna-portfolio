import { Color, LinearSRGBColorSpace, Vector2 } from "three";

const c = (hex: number) => new Color().setHex(hex, LinearSRGBColorSpace);

/** Shared uniforms: one object per name, referenced by every material. */
export const shared = {
  uTime: { value: 0 },
  uProgress: { value: 0 },
  uChapter: { value: 0 },
  uVelocity: { value: 0 },
  uPointer: { value: new Vector2(10, 10) },
  uResolution: { value: new Vector2(1, 1) },
  uPixelRatio: { value: 1 },
  uPalette: { value: [c(0x5a42d6), c(0xa996ff), c(0x35e0ff)] },
};
