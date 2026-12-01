"use client";
import { useEffect, useState, type ReactNode } from "react";
import { LazyMotion, m, useReducedMotion } from "framer-motion";

const features = () => import("./motionFeatures").then((r) => r.default);

/** Hides on scroll down, shows on scroll up or keyboard focus. */
export default function HeaderShell({ children, className }: { children: ReactNode; className?: string }) {
  const [hidden, setHidden] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <LazyMotion features={features} strict>
      <m.header
        className={className}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
        onFocusCapture={() => setHidden(false)}
      >
        {children}
      </m.header>
    </LazyMotion>
  );
}
