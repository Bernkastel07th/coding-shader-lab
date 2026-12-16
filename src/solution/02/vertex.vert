uniform float uTime;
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

  vec3 p = rotateX(rotateY(position, uTime * 0.8), 0.3);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
