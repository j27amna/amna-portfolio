import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextType } from "gsap/SplitText";
import type {} from "gsap/ScrambleTextPlugin";

let registered = false;

/** Text plugins are code-split: filled in by loadTextPlugins() once fonts are ready. */
export const text: { SplitText?: typeof SplitTextType } = {};

export function setupGsap() {
  if (registered || typeof window === "undefined") return gsap;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 1 });
  gsap.config({ nullTargetWarn: false });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
  return gsap;
}

export async function loadTextPlugins() {
  if (text.SplitText) return;
  const [{ SplitText }, { ScrambleTextPlugin }] = await Promise.all([import("gsap/SplitText"), import("gsap/ScrambleTextPlugin")]);
  setupGsap();
  gsap.registerPlugin(SplitText, ScrambleTextPlugin);
  text.SplitText = SplitText;
}

export { gsap, ScrollTrigger };
