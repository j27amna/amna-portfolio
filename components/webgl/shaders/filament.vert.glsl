#define N 10
uniform vec3 uPath[N];
uniform float uTime, uProgress, uPixelRatio;
attribute float aT;
attribute float aSeed;
attribute vec3 aOff;
varying float vAlpha;
varying float vHue;

vec3 cr(vec3 p0, vec3 p1, vec3 p2, vec3 p3, float t) {
  float t2 = t * t;
  float t3 = t2 * t;
  return 0.5 * ((2.0 * p1) + (-p0 + p2) * t + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2 + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3);
}

vec3 pathAt(float t) {
  float f = clamp(t, 0.0, 0.9999) * float(N - 1);
  int i = int(floor(f));
  float l = f - float(i);
  return cr(uPath[max(i - 1, 0)], uPath[i], uPath[min(i + 1, N - 1)], uPath[min(i + 2, N - 1)], l);
}

void main() {
  float t = fract(aT + uProgress * 2.0 + uTime * 0.01);
  vec3 p = pathAt(t) + aOff * (0.6 + 0.4 * sin(uTime * 0.3 + aSeed * 6.2831));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (2.0 + aSeed * 3.0) * uPixelRatio * (14.0 / -mv.z);
  vAlpha = 0.35 + 0.65 * aSeed;
  vHue = t;
}
