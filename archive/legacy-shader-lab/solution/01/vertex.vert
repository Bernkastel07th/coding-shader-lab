uniform vec2 uResolution;
uniform vec2 uMouse;
varying vec3 vFaceColor;

vec3 rotateY(vec3 p, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
}

vec3 rotateX(vec3 p, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
}

void main() {
  vFaceColor = abs(normal) * vec3(0.3, 0.65, 0.9) + vec3(0.07);

  vec3 p = rotateX(rotateY(position, 0.6), 0.35);
  float t = clamp(uMouse.x / max(uResolution.x, 1.0), 0.0, 1.0);
  p.z += mix(-1.4, 0.2, t);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
