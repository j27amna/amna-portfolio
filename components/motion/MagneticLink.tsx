"use client";
import type { PointerEvent, ReactNode } from "react";
import { LazyMotion, m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const features = () => import("@/components/ui/motionFeatures").then((r) => r.default);

export default function MagneticLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <LazyMotion features={features} strict>
      <m.a href={href} className={className} style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={leave}>
        {children}
      </m.a>
    </LazyMotion>
  );
}
