import { Group } from "three";
import { makeNodes } from "./nodes";
import type { Layer } from "../types";

/** Single cyan beacon for the Contact chapter (the calm field is the particles at low amplitude). */
export function createBeacon(): Layer {
  const mix = { value: 0 };
  const node = makeNodes([[2.5, 0.4, 0]], mix, 0);
  const group = new Group();
  group.add(node.points);
  return { slug: "contact", group, mix, dispose: node.dispose };
}
