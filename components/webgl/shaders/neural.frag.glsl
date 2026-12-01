uniform float uTime, uMix;
uniform vec3 uPalette[3];
varying float vT;
varying float vSeed;

void main() {
  float f = fract(vT * 2.0 - uTime * 0.15 + vSeed);
  float pulse = smoothstep(0.75, 1.0, f);
  float a = (0.12 + 0.88 * pulse) * (0.3 + 0.7 * vT) * uMix;
  gl_FragColor = vec4(mix(uPalette[1], uPalette[2], vT), a);
}
