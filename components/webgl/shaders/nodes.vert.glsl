uniform float uTime, uPixelRatio, uActive;
attribute float aIndex;
attribute float aSeed;
varying float vActive;
varying float vPulse;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float act = 1.0 - step(0.5, abs(aIndex - uActive));
  float pulse = 0.5 + 0.5 * sin(uTime * 1.2 + aSeed * 6.2831);
  gl_PointSize = (18.0 + pulse * 4.0 + act * 14.0) * uPixelRatio * (14.0 / -mv.z);
  vActive = act;
  vPulse = pulse;
}
