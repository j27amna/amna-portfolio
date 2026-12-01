import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Group, LineSegments, Points, ShaderMaterial,
} from "three";
import nodesVert from "../shaders/nodes.vert.glsl";
import nodesFrag from "../shaders/nodes.frag.glsl";
import edgesVert from "../shaders/edges.vert.glsl";
import edgesFrag from "../shaders/edges.frag.glsl";
import { shared } from "../uniforms";
import { rng } from "../rng";
import { bus } from "@/lib/scene-bus";
import type { Layer } from "../types";

const K = 2;

/** One node per experiment; edges join each node to its nearest neighbours. */
export function createConstellation(n: number): Layer {
  const r = rng(303);
  const pts: [number, number, number][] = Array.from({ length: n }, (_, i) => [
    -7 + 11 * ((i + r() * 0.6) / Math.max(n, 1)),
    (r() - 0.5) * 6,
    (r() - 0.5) * 3,
  ]);

  const nodePos = new Float32Array(n * 3);
  const idx = new Float32Array(n);
  const seed = new Float32Array(n);
  pts.forEach((p, i) => {
    nodePos.set(p, i * 3);
    idx[i] = i;
    seed[i] = r();
  });

  const edges = new Set<string>();
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, K)
      .forEach((o) => edges.add(i < o.j ? `${i}-${o.j}` : `${o.j}-${i}`));
  });
  const list = [...edges].map((e) => e.split("-").map(Number) as [number, number]);
  const linePos = new Float32Array(list.length * 6);
  const dist = new Float32Array(list.length * 2);
  const ends = new Float32Array(list.length * 4);
  list.forEach(([a, b], e) => {
    linePos.set(pts[a], e * 6);
    linePos.set(pts[b], e * 6 + 3);
    const d = Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1], pts[a][2] - pts[b][2]);
    dist[e * 2] = dist[e * 2 + 1] = d;
    ends.set([a, b, a, b], e * 4);
  });

  const nodeGeo = new BufferGeometry();
  nodeGeo.setAttribute("position", new BufferAttribute(nodePos, 3));
  nodeGeo.setAttribute("aIndex", new BufferAttribute(idx, 1));
  nodeGeo.setAttribute("aSeed", new BufferAttribute(seed, 1));
  const edgeGeo = new BufferGeometry();
  edgeGeo.setAttribute("position", new BufferAttribute(linePos, 3));
  edgeGeo.setAttribute("aDistance", new BufferAttribute(dist, 1));
  edgeGeo.setAttribute("aEnds", new BufferAttribute(ends, 2));

  const mix = { value: 0 };
  const uActive = { value: -1 };
  const base = { uniforms: { ...shared, uMix: mix, uActive }, blending: AdditiveBlending, depthWrite: false, transparent: true };
  const nodeMat = new ShaderMaterial({ ...base, vertexShader: nodesVert, fragmentShader: nodesFrag });
  const edgeMat = new ShaderMaterial({ ...base, vertexShader: edgesVert, fragmentShader: edgesFrag });

  const group = new Group();
  group.add(new LineSegments(edgeGeo, edgeMat), new Points(nodeGeo, nodeMat));
  group.position.x = -1.5;

  return {
    slug: "laboratory",
    group,
    mix,
    update: (t) => {
      uActive.value = bus.active;
      const px = Math.abs(bus.pointer.x) > 1 ? 0 : bus.pointer.x;
      group.rotation.y = Math.sin(t * 0.1) * 0.08 + px * 0.06;
    },
    dispose: () => {
      nodeGeo.dispose();
      edgeGeo.dispose();
      nodeMat.dispose();
      edgeMat.dispose();
    },
  };
}
