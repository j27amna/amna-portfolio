uniform float uTime, uPixelRatio, uActive, uR0, uStep;
attribute float aRing;
attribute float aPhase;
attribute float aSpeed;
varying float vActive;
varying float vPulse;

void main() {
  float r = uR0 + aRing * uStep;
  float a = uTime * aSpeed + aPhase;
  float act = 1.0 - step(0.5, abs(aRing - uActive));
  vec3 p = vec3(r * cos(a), r * sin(a), act * 1.6);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (9.0 + act * 8.0) * uPixelRatio * (14.0 / -mv.z);
  vActive = act;
  vPulse = 0.5 + 0.5 * sin(uTime + aPhase);
}
