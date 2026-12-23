uniform vec2 uMouse;
uniform vec2 uResolution;
varying vec2 vUv;

void main() {
  float pointer = clamp(uMouse.x / max(uResolution.x, 1.0), 0.0, 1.0);
  vec3 leftColor = vec3(0.03, 0.10, 0.65);
  vec3 rightColor = vec3(0.75, 0.10, 0.38);
  vec3 gradient = mix(leftColor, rightColor, vUv.x);
  float intensity = mix(0.35, 1.0, pointer);
  gl_FragColor = vec4(gradient * intensity, 1.0);
  #include <colorspace_fragment>
}
