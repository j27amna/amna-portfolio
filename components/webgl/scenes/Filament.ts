import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CatmullRomCurve3, Group, Points, ShaderMaterial, Vector3,
} from "three";
import vert from "../shaders/filament.vert.glsl";
import frag from "../shaders/filament.frag.glsl";
import { shared } from "../uniforms";
import { rng } from "../rng";
import { makeNodes } from "./nodes";
import type { Layer } from "../types";

const COUNT = 2500;
const CTRL = 10;

/** Dust advected along a Catmull-Rom path by uProgress; one marker per timeline milestone. */
export function createFilament(milestones: number): Layer {
  const ctrl = Array.from({ length: CTRL }, (_, i) => new Vector3(-9 + (18 * i) / (CTRL - 1), Math.sin(i * 0.9) * 2.2, Math.cos(i * 0.7) * 1.5));
  const curve = new CatmullRomCurve3(ctrl, false, "catmullrom", 0.5);

  const r = rng(202);
  const pos = new Float32Array(COUNT * 3);
  const aT = new Float32Array(COUNT);
  const aSeed = new Float32Array(COUNT);
  const aOff = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    aT[i] = r();
    aSeed[i] = r();
    aOff.set([(r() - 0.5) * 0.7, (r() - 0.5) * 0.7, (r() - 0.5) * 0.7], i * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(pos, 3));
  geometry.setAttribute("aT", new BufferAttribute(aT, 1));
  geometry.setAttribute("aSeed", new BufferAttribute(aSeed, 1));
  geometry.setAttribute("aOff", new BufferAttribute(aOff, 3));

  const mix = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: { ...shared, uMix: mix, uPath: { value: ctrl } },
    vertexShader: vert,
    fragmentShader: frag,
    blending: AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  geometry.boundingSphere = null;

  const marks = makeNodes(
    Array.from({ length: milestones }, (_, i) => curve.getPoint((i + 0.5) / milestones).toArray() as [number, number, number]),
    mix,
  );
  const dust = new Points(geometry, material);
  dust.frustumCulled = false;

  const group = new Group();
  group.add(dust, marks.points);
  return {
    slug: "journey",
    group,
    mix,
    dispose: () => {
      geometry.dispose();
      material.dispose();
      marks.dispose();
    },
  };
}
