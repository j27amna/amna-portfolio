"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { SceneCounts } from "./SceneCanvas";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false });

type Props = { slugs: string[]; counts: SceneCounts };

/** Mounts the WebGL chunk after idle or the first LCP entry, whichever comes first. */
export default function SceneMount(props: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;
    const go = () => {
      if (!done) {
        done = true;
        setReady(true);
      }
    };
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle ? window.requestIdleCallback(go, { timeout: 2500 }) : window.setTimeout(go, 1200);
    let po: PerformanceObserver | undefined;
    try {
      po = new PerformanceObserver((l) => l.getEntries().length && go());
      po.observe({ type: "largest-contentful-paint", buffered: true });
    } catch {}
    return () => {
      done = true;
      po?.disconnect();
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  return ready ? <SceneCanvas {...props} /> : null;
}
