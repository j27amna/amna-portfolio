uniform vec3 uPalette[3];
uniform float uMix;
varying float vAlpha;

void main() {
  vec3 col = mix(uPalette[1], uPalette[2], smoothstep(0.3, 0.8, vAlpha));
  gl_FragColor = vec4(col, vAlpha * uMix);
}
