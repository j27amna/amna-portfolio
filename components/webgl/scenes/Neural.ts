import { AdditiveBlending, BufferAttribute, BufferGeometry, CatmullRomCurve3, Group, LineSegments, ShaderMaterial, Vector3 } from "three";
import vert from "../shaders/neural.vert.glsl";
import frag from "../shaders/neural.frag.glsl";
import { shared } from "../uniforms";
import { rng } from "../rng";
import { makeNodes } from "./nodes";
import type { Layer } from "../types";

const BRANCHES = 22;
const S = 36;
const HORIZON = new Vector3(-4, 0.4, -1);

/** Branching splines converging on a bright horizon; one node per roadmap horizon. */
export function createNeural(horizons: number): Layer {
  const r = rng(606);
  const jitter = (a: number) => new Vector3((r() - 0.5) * a, (r() - 0.5) * a, (r() - 0.5) * a);
  const curves = Array.from({ length: BRANCHES }, (_, b) => {
    const start = b === 0 ? new Vector3(9, 0, 0) : new Vector3(9, (r() - 0.5) * 9, (r() - 0.5) * 4);
    return new CatmullRomCurve3(
      [start, start.clone().lerp(HORIZON, 0.35).add(jitter(2)), start.clone().lerp(HORIZON, 0.7).add(jitter(1)), HORIZON.clone()],
      false,
      "catmullrom",
      0.5,
    );
  });

  const pos = new Float32Array(BRANCHES * S * 6);
  const aT = new Float32Array(BRANCHES * S * 2);
  const aSeed = new Float32Array(BRANCHES * S * 2);
  curves.forEach((c, b) => {
    const pts = c.getPoints(S);
    const seed = r();
    for (let k = 0; k < S; k++) {
      const o = b * S + k;
      pos.set([...pts[k].toArray(), ...pts[k + 1].toArray()], o * 6);
      aT[o * 2] = k / S;
      aT[o * 2 + 1] = (k + 1) / S;
      aSeed[o * 2] = aSeed[o * 2 + 1] = seed;
    }
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(pos, 3));
  geometry.setAttribute("aT", new BufferAttribute(aT, 1));
  geometry.setAttribute("aSeed", new BufferAttribute(aSeed, 1));

  const mix = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: { ...shared, uMix: mix },
    vertexShader: vert,
    fragmentShader: frag,
    blending: AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  const lines = new LineSegments(geometry, material);
  lines.frustumCulled = false;

  const nodes = makeNodes(
    Array.from({ length: horizons }, (_, i) => curves[0].getPoint(0.15 + (0.85 * i) / Math.max(horizons - 1, 1)).toArray() as [number, number, number]),
    mix,
    horizons - 1,
  );
  const group = new Group();
  group.add(lines, nodes.points);
  return {
    slug: "future",
    group,
    mix,
    dispose: () => {
      geometry.dispose();
      material.dispose();
      nodes.dispose();
    },
  };
}
