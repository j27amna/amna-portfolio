import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, LinearSRGBColorSpace, Points, ShaderMaterial } from "three";
import vert from "../shaders/lattice.vert.glsl";
import frag from "../shaders/lattice.frag.glsl";
import { shared } from "../uniforms";
import { rng } from "../rng";
import type { Layer } from "../types";

const NX = 70;
const NZ = 36;

/** Grid of points with a slow noise wave; a few cells glow green. */
export function createLattice(): Layer {
  const r = rng(505);
  const n = NX * NZ;
  const pos = new Float32Array(n * 3);
  const ship = new Float32Array(n);
  for (let i = 0; i < NX; i++) {
    for (let j = 0; j < NZ; j++) {
      const k = i * NZ + j;
      pos.set([(i - NX / 2) * 0.4, -3, (j - NZ / 2) * 0.45 - 2], k * 3);
      ship[k] = r() < 0.05 ? 1 : 0;
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(pos, 3));
  geometry.setAttribute("aShip", new BufferAttribute(ship, 1));

  const mix = { value: 0 };
  const material = new ShaderMaterial({
    uniforms: { ...shared, uMix: mix, uGreen: { value: new Color().setHex(0x3ddc97, LinearSRGBColorSpace) } },
    vertexShader: vert,
    fragmentShader: frag,
    blending: AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });
  const pts = new Points(geometry, material);
  pts.frustumCulled = false;
  const group = new Group();
  group.add(pts);
  return {
    slug: "public",
    group,
    mix,
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}
