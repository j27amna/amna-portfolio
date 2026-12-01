uniform float uActive;
attribute float aRing;
varying float vAlpha;

void main() {
  float act = 1.0 - step(0.5, abs(aRing - uActive));
  vec3 p = position;
  p.z += act * 1.6;
  vAlpha = 0.18 + act * 0.55;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
