uniform float uTime, uPixelRatio;
attribute float aShip;
varying float vShip;
varying float vH;

void main() {
  vec3 p = position;
  float h = sin(p.x * 0.55 + uTime * 0.35) * 0.5 + sin(p.z * 0.7 - uTime * 0.28) * 0.5 + sin((p.x + p.z) * 0.3 + uTime * 0.2) * 0.4;
  p.y += h * 0.45 + aShip * 0.35;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (2.5 + aShip * 2.5) * uPixelRatio * (14.0 / -mv.z);
  vShip = aShip;
  vH = clamp(h * 0.5 + 0.5, 0.0, 1.0);
}
