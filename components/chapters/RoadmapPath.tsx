"use client";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMotion } from "@/lib/useMotion";
import styles from "./RoadmapPath.module.scss";

const W = 800;
const H = 200;

/** Branching path whose stroke is drawn by scroll (stroke-dashoffset). Decorative: the table carries the content. */
export default function RoadmapPath({ horizons }: { horizons: string[] }) {
  const ref = useRef<SVGSVGElement>(null);
  const n = horizons.length;
  const xs = horizons.map((_, i) => 60 + ((W - 120) * i) / Math.max(n - 1, 1));
  const y = (i: number) => H / 2 + (i % 2 ? -34 : 34) * (1 - i / n);
  const main = xs.map((x, i) => `${i ? "S" : "M"}${i ? `${(xs[i - 1] + x) / 2} ${y(i - 1)} ` : ""}${x} ${y(i)}`).join(" ");
  const branches = xs.slice(0, -1).map((x, i) => `M${x} ${y(i)} Q${x + 50} ${i % 2 ? H - 20 : 20} ${x + 90} ${i % 2 ? H - 10 : 10}`);

  useMotion(ref, (el) => {
    const paths = el.querySelectorAll("path");
    gsap.set(paths, { strokeDashoffset: 1 });
    gsap.to(paths, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.6 },
    });
  });

  return (
    <svg ref={ref} className={styles.svg} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" data-gsap>
      {[main, ...branches].map((d) => (
        <path key={d} d={d} pathLength={1} strokeDasharray={1} />
      ))}
      {xs.map((x, i) => (
        <g key={horizons[i]}>
          <circle cx={x} cy={y(i)} r={5} />
          <text x={x} y={y(i) + (i % 2 ? -14 : 24)} textAnchor="middle">
            {horizons[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}
