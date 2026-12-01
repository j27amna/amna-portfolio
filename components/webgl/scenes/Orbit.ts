import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, LineSegments, Points, ShaderMaterial } from "three";
import ringVert from "../shaders/ring.vert.glsl";
import edgesFrag from "../shaders/edges.frag.glsl";
import satVert from "../shaders/satellite.vert.glsl";
import nodesFrag from "../shaders/nodes.frag.glsl";
import { shared } from "../uniforms";
import { rng } from "../rng";
import { bus } from "@/lib/scene-bus";
import type { Layer } from "../types";

const R0 = 1.6;
const STEP = 0.7;
const SEG = 128;
const SATS = 3;

/** One ring per research interest; satellites on analytic orbits (computed in the vertex shader). */
export function createOrbit(rings: number): Layer {
  const ringPos = new Float32Array(rings * SEG * 6);
  const ringId = new Float32Array(rings * SEG * 2);
  for (let i = 0; i < rings; i++) {
    const rad = R0 + i * STEP;
    for (let s = 0; s < SEG; s++) {
      const a0 = (s / SEG) * Math.PI * 2;
      const a1 = ((s + 1) / SEG) * Math.PI * 2;
      const o = (i * SEG + s) * 6;
      ringPos.set([rad * Math.cos(a0), rad * Math.sin(a0), 0, rad * Math.cos(a1), rad * Math.sin(a1), 0], o);
      ringId[(i * SEG + s) * 2] = ringId[(i * SEG + s) * 2 + 1] = i;
    }
  }
  const ringGeo = new BufferGeometry();
  ringGeo.setAttribute("position", new BufferAttribute(ringPos, 3));
  ringGeo.setAttribute("aRing", new BufferAttribute(ringId, 1));

  const r = rng(404);
  const n = rings * SATS;
  const satId = new Float32Array(n);
  const phase = new Float32Array(n);
  const speed = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const ring = Math.floor(i / SATS);
    satId[i] = ring;
    phase[i] = r() * Math.PI * 2;
    speed[i] = 0.35 / (1 + ring * 0.45);
  }
  const satGeo = new BufferGeometry();
  satGeo.setAttribute("position", new BufferAttribute(new Float32Array(n * 3), 3));
  satGeo.setAttribute("aRing", new BufferAttribute(satId, 1));
  satGeo.setAttribute("aPhase", new BufferAttribute(phase, 1));
  satGeo.setAttribute("aSpeed", new BufferAttribute(speed, 1));

  const mix = { value: 0 };
  const uActive = { value: -1 };
  const base = { blending: AdditiveBlending, depthWrite: false, transparent: true };
  const ringMat = new ShaderMaterial({ ...base, uniforms: { ...shared, uMix: mix, uActive }, vertexShader: ringVert, fragmentShader: edgesFrag });
  const satMat = new ShaderMaterial({
    ...base,
    uniforms: { ...shared, uMix: mix, uActive, uR0: { value: R0 }, uStep: { value: STEP } },
    vertexShader: satVert,
    fragmentShader: nodesFrag,
  });
  const sats = new Points(satGeo, satMat);
  sats.frustumCulled = false;

  const group = new Group();
  group.add(new LineSegments(ringGeo, ringMat), sats);
  group.rotation.x = -1.05;
  group.position.x = -1.5;

  return {
    slug: "research",
    group,
    mix,
    update: (t) => {
      uActive.value = bus.active;
      group.rotation.z = t * 0.02;
    },
    dispose: () => {
      ringGeo.dispose();
      satGeo.dispose();
      ringMat.dispose();
      satMat.dispose();
    },
  };
}
