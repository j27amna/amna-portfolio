import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, Points, ShaderMaterial } from "three";
import vert from "../shaders/particles.vert.glsl";
import frag from "../shaders/particles.frag.glsl";
import noise from "../shaders/noise.glsl";
import { shared } from "../uniforms";
import { rng } from "../rng";
import type { Layer } from "../types";

export function createParticles(count: number): Layer {
  const r = rng(27);
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (r() - 0.5) * 30;
    pos[i * 3 + 1] = (r() - 0.5) * 18;
    pos[i * 3 + 2] = (r() - 0.5) * 12;
    seed[i] = r();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(pos, 3));
  geometry.setAttribute("aSeed", new BufferAttribute(seed, 1));

  const mix = { value: 0 };
  const amp = { value: 1 };
  const material = new ShaderMaterial({
    uniforms: { ...shared, uMix: mix, uAmp: amp },
    vertexShader: noise + vert,
    fragmentShader: frag,
    blending: AdditiveBlending,
    depthWrite: false,
    transparent: true,
  });

  const group = new Group();
  group.add(new Points(geometry, material));

  return {
    slug: "observation",
    group,
    mix,
    amp,
    setQuality: (f) => geometry.setDrawRange(0, Math.floor(count * f)),
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}
