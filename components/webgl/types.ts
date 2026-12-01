import type { Group } from "three";

export type Layer = {
  /** chapter slug this layer belongs to */
  slug: string;
  group: Group;
  mix: { value: number };
  /** noise amplitude multiplier (particles only) */
  amp?: { value: number };
  update?: (t: number) => void;
  setQuality?: (factor: number) => void;
  dispose: () => void;
};
