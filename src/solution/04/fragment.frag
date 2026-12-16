uniform vec2 uMouse;
uniform vec2 uResolution;
varying vec3 vNormal;

void main() {
  float t = clamp(uMouse.x / max(uResolution.x, 1.0), 0.0, 1.0);
  vec3 lightDir = normalize(vec3(mix(-1.5, 1.5, t), 0.35, 0.9));
  vec3 n = normalize(vNormal);
  float diffuse = max(dot(n, lightDir), 0.0);
  vec3 color = vec3(0.12, 0.65, 0.48) * (0.12 + 0.88 * diffuse);
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
