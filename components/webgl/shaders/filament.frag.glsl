uniform vec3 uPalette[3];
uniform float uMix;
varying float vAlpha;
varying float vHue;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vAlpha * uMix;
  gl_FragColor = vec4(mix(uPalette[1], uPalette[2], vHue), a);
}
