import { AdditiveBlending, BufferAttribute, BufferGeometry, Points, ShaderMaterial } from "three";
import vert from "../shaders/nodes.vert.glsl";
import frag from "../shaders/nodes.frag.glsl";
import { shared } from "../uniforms";
import { rng } from "../rng";

/** Glowing node markers (shared nodes shader). `active` = index drawn in the highlight colour. */
export function makeNodes(pts: [number, number, number][], mix: { value: number }, active = -1) {
  const r = rng(pts.length * 17 + 5);
  const pos = new Float32Array(pts.flat());
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(pos, 3));
  geometry.setAttribute("aIndex", new BufferAttribute(Float32Array.from(pts, (_p, i) => i), 1));
  geometry.setAttribute("aSeed", new BufferAttribute(Float32Array.from(pts, () => r()), 1));
  const material = new ShaderMaterial({
    uniforms: { ...shared, uMix: mix, uActive: { value: active } },
    vertexShader: vert,
    fragmentShader: frag,
    blending: AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  return {
    points: new Points(geometry, material),
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}
