uniform vec3 uPalette[3];
uniform float uMix;
varying float vActive;
varying float vPulse;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.12, 0.0, d);
  float glow = smoothstep(0.5, 0.0, d) * 0.55 * (0.6 + 0.4 * vPulse);
  vec3 col = mix(uPalette[1], uPalette[2], vActive);
  gl_FragColor = vec4(col, (core + glow) * uMix);
}
