"use client";
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMotion } from "@/lib/useMotion";

/** Reveals `[data-gsap]` children in batches as they enter the viewport. */
export default function BatchReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, (el) => {
    const items = el.querySelectorAll("[data-gsap]");
    gsap.set(items, { autoAlpha: 0, y: 24 });
    ScrollTrigger.batch(items, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, stagger: 0.1, overwrite: true }),
    });
  });

  return <div ref={ref}>{children}</div>;
}
