uniform float uTime, uVelocity, uPixelRatio, uAmp;
uniform vec2 uPointer;
attribute float aSeed;
varying float vAlpha;
varying float vHue;

void main() {
  vec3 p = position;
  vec3 flow = curlNoise(p * 0.35 + uTime * 0.04);
  p += flow * (0.6 + uVelocity * 1.5) * uAmp;
  float d = distance(p.xy, uPointer * 6.0);
  p.xy += normalize(p.xy - uPointer * 6.0 + 1e-5) * smoothstep(2.0, 0.0, d) * 0.8;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (1.5 + aSeed * 3.0) * uPixelRatio * (1.0 / -mv.z) * 14.0;
  vAlpha = 0.25 + 0.75 * aSeed;
  vHue = aSeed;
}
