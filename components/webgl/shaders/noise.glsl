vec3 pot(vec3 p) {
  return vec3(
    sin(p.y * 1.3 + p.z * 0.7) + 0.5 * sin(p.y * 2.9 - p.z * 2.1 + 1.7),
    sin(p.z * 1.1 + p.x * 0.9 + 2.3) + 0.5 * sin(p.z * 2.7 - p.x * 2.3),
    sin(p.x * 1.2 + p.y * 0.8 + 4.1) + 0.5 * sin(p.x * 2.5 - p.y * 2.2 + 0.9)
  );
}

vec3 curlNoise(vec3 p) {
  const float e = 0.1;
  vec3 dx = vec3(e, 0.0, 0.0);
  vec3 dy = vec3(0.0, e, 0.0);
  vec3 dz = vec3(0.0, 0.0, e);
  vec3 x0 = pot(p - dx), x1 = pot(p + dx);
  vec3 y0 = pot(p - dy), y1 = pot(p + dy);
  vec3 z0 = pot(p - dz), z1 = pot(p + dz);
  return normalize(vec3(
    (y1.z - y0.z) - (z1.y - z0.y),
    (z1.x - z0.x) - (x1.z - x0.z),
    (x1.y - x0.y) - (y1.x - y0.x)
  ) + 1e-5);
}
