"use client";
import { useEffect, useRef } from "react";
import { Group, PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { gsap } from "@/lib/gsap";
import { bus, startSceneBus } from "@/lib/scene-bus";
import { shared } from "./uniforms";
import { createParticles } from "./scenes/Particles";
import { createConstellation } from "./scenes/Constellation";
import { createFilament } from "./scenes/Filament";
import { createOrbit } from "./scenes/Orbit";
import { createLattice } from "./scenes/Lattice";
import { createNeural } from "./scenes/Neural";
import { createBeacon } from "./scenes/Beacon";
import type { Layer } from "./types";
import styles from "./SceneCanvas.module.scss";

export type SceneCounts = { experiments: number; milestones: number; interests: number; horizons: number };
type Props = { slugs: string[]; counts: SceneCounts };

const QUALITY = [1, 0.5, 0.25];

export default function SceneCanvas({ slugs, counts }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
    } catch {
      document.documentElement.dataset.noGl = "1"; // static SVG constellation fallback
      return;
    }

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = matchMedia("(pointer: coarse)").matches || innerWidth < 768;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    let level = navigator.hardwareConcurrency <= 4 || mem <= 4 ? 1 : 0;

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 12;

    const particles = createParticles(mobile ? 12000 : 40000);
    const layers: Layer[] = [
      particles,
      createFilament(counts.milestones),
      createConstellation(counts.experiments),
      createOrbit(counts.interests),
      createLattice(),
      createNeural(counts.horizons),
      createBeacon(),
    ];
    const root = new Group();
    layers.forEach((l) => root.add(l.group));
    scene.add(root);

    const apply = (chapter: number, instant: boolean) => {
      const slug = slugs[chapter];
      const calm = slug === "contact";
      layers.forEach((l) => {
        const t = l === particles ? (slug === "observation" || calm ? 1 : 0.3) : l.slug === slug ? 1 : 0;
        if (instant) l.mix.value = t;
        else gsap.to(l.mix, { value: t, duration: 1.2, overwrite: true });
      });
      const amp = calm ? 0.15 : 1;
      if (instant) particles.amp!.value = amp;
      else gsap.to(particles.amp!, { value: amp, duration: 1.6, overwrite: true });
    };

    const quality = () => {
      const dpr = level === 0 ? Math.min(devicePixelRatio, 1.5) : 1;
      renderer.setPixelRatio(dpr);
      shared.uPixelRatio.value = dpr;
      particles.setQuality?.(QUALITY[level]);
    };

    let w = 0;
    let h = 0;
    const size = () => {
      if (w && innerWidth === w && Math.abs(innerHeight - h) < 120) return;
      w = innerWidth;
      h = innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      shared.uResolution.value.set(w, h);
      if (reduced) renderer.render(scene, camera);
    };
    quality();
    size();

    if (reduced) {
      shared.uTime.value = 8;
      apply(0, true);
      renderer.render(scene, camera);
      addEventListener("resize", size);
      return () => {
        removeEventListener("resize", size);
        layers.forEach((l) => l.dispose());
        renderer.dispose();
      };
    }

    const stopBus = startSceneBus(slugs);
    let current = -1;
    let lastRender = 0;
    let lastEval = 0;
    let frames = 0;
    let acc = 0;
    let skip = 5;

    const render = (time: number) => {
      if (document.hidden) return;
      const idle = performance.now() - bus.lastActive > 2000;
      if (idle && time - lastRender < 1 / 30 - 0.002) return;
      const dt = time - lastRender;
      lastRender = time;

      shared.uTime.value = time;
      shared.uProgress.value = bus.progress;
      shared.uChapter.value = bus.chapterF;
      shared.uVelocity.value = bus.velocity;
      shared.uPointer.value.set(bus.pointer.x, bus.pointer.y);
      if (bus.chapter !== current) {
        current = bus.chapter;
        apply(current, false);
      }
      layers.forEach((l) => l.update?.(time));
      renderer.render(scene, camera);

      if (idle || dt > 0.2) return;
      if (skip > 0) return void skip--;
      acc += dt;
      frames++;
      const due = lastEval ? time - lastEval >= 3 && frames >= 30 : frames >= 60;
      if (due) {
        if ((acc / frames) * 1000 > 20 && level < QUALITY.length - 1) {
          level++;
          quality();
        }
        acc = frames = 0;
        lastEval = time;
      }
    };
    gsap.ticker.add(render);

    addEventListener("resize", size);
    return () => {
      gsap.ticker.remove(render);
      stopBus();
      removeEventListener("resize", size);
      gsap.killTweensOf([...layers.map((l) => l.mix), particles.amp]);
      layers.forEach((l) => l.dispose());
      renderer.dispose();
    };
  }, [slugs, counts]);

  return <canvas ref={ref} className={styles.canvas} aria-hidden="true" />;
}
