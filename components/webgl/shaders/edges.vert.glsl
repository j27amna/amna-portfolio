uniform float uTime, uActive;
attribute float aDistance;
attribute vec2 aEnds;
varying float vAlpha;

void main() {
  float near = 1.0 - smoothstep(2.5, 9.0, aDistance);
  float onA = 1.0 - step(0.5, abs(aEnds.x - uActive));
  float onB = 1.0 - step(0.5, abs(aEnds.y - uActive));
  float on = max(onA, onB);
  vAlpha = near * (0.28 + 0.12 * sin(uTime * 0.8 + aDistance)) + on * 0.5;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
