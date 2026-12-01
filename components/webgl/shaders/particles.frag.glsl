uniform vec3 uPalette[3];
uniform float uMix;
varying float vAlpha;
varying float vHue;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vAlpha * uMix;
  vec3 col = mix(uPalette[0], uPalette[1], vHue);
  col = mix(col, uPalette[2], step(0.97, vHue));
  gl_FragColor = vec4(col, a);
}
