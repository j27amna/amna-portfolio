"use client";
import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, loadTextPlugins, setupGsap } from "./gsap";


/** Runs `setup` after fonts settle, only when motion is allowed (and `query` matches). Auto-reverts on unmount. */
export function useMotion<T extends Element>(scope: RefObject<T | null>, setup: (el: T) => void | (() => void), query?: string) {
  useGSAP(
    () => {
      let dead = false;
      let mm: gsap.MatchMedia | undefined;
      document.fonts.ready.then(loadTextPlugins).then(() => {
        if (dead || !scope.current) return;
        setupGsap();
        mm = gsap.matchMedia();
        mm.add(`(prefers-reduced-motion: no-preference)${query ? ` and ${query}` : ""}`, () => setup(scope.current!));
      });
      return () => {
        dead = true;
        mm?.revert();
      };
    },
    { scope },
  );
}
