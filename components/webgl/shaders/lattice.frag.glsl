uniform vec3 uPalette[3];
uniform vec3 uGreen;
uniform float uMix;
varying float vShip;
varying float vH;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * (0.3 + 0.5 * vH + 0.4 * vShip) * uMix;
  gl_FragColor = vec4(mix(uPalette[1], uGreen, vShip), a);
}
