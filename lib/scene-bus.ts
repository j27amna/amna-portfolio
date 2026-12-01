import { gsap, ScrollTrigger } from "./gsap";
import { getLenis } from "./lenis";

export const bus = {
  progress: 0,
  velocity: 0,
  pointer: { x: 10, y: 10 },
  chapter: 0,
  chapterF: 0,
  /** index of the highlighted constellation node, -1 for none (Laboratory cards set this) */
  active: -1,
  lastActive: 0,
};

/** Scroll progress, velocity, pointer and chapter position → plain object read by the render loop. */
export function startSceneBus(slugs: string[]) {
  let tops: number[] = [];
  const measure = () => {
    tops = slugs.map((s) => {
      const el = document.getElementById(s);
      return el ? el.getBoundingClientRect().top + window.scrollY : 0;
    });
  };
  measure();
  ScrollTrigger.addEventListener("refresh", measure);

  let last = 0;
  let target = { x: 10, y: 10 };
  let seen = false;

  const tick = () => {
    const l = getLenis();
    const y = l ? l.scroll : window.scrollY;
    const limit = l ? l.limit : document.documentElement.scrollHeight - innerHeight;
    const dv = y - last;
    last = y;
    if (dv !== 0) bus.lastActive = performance.now();

    bus.progress = limit > 0 ? Math.min(Math.max(y / limit, 0), 1) : 0;
    bus.velocity += (Math.min(Math.abs(dv) / 60, 1) - bus.velocity) * 0.12;
    bus.pointer.x += (target.x - bus.pointer.x) * 0.08;
    bus.pointer.y += (target.y - bus.pointer.y) * 0.08;

    const mid = y + innerHeight * 0.5;
    let i = 0;
    while (i < tops.length - 1 && tops[i + 1] <= mid) i++;
    const span = (tops[i + 1] ?? tops[i] + 1) - tops[i];
    bus.chapter = i;
    bus.chapterF = i + (i < tops.length - 1 ? Math.min(Math.max((mid - tops[i]) / span, 0), 1) : 0);
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    target = { x: (e.clientX / innerWidth) * 2 - 1, y: -((e.clientY / innerHeight) * 2 - 1) };
    if (!seen) {
      bus.pointer.x = target.x;
      bus.pointer.y = target.y;
      seen = true;
    }
    bus.lastActive = performance.now();
  };
  const onLeave = () => {
    target = { x: 10, y: 10 };
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", onLeave);
  gsap.ticker.add(tick);

  return () => {
    gsap.ticker.remove(tick);
    ScrollTrigger.removeEventListener("refresh", measure);
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("mouseleave", onLeave);
  };
}
