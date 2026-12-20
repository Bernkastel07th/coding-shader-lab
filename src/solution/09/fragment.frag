uniform vec2 uResolution;
varying vec2 vUv;

float sdCircle(vec2 p, float radius) {
  return length(p) - radius;
}

float sdBox(vec2 p, vec2 halfSize) {
  vec2 q = abs(p) - halfSize;
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0);
}

void main() {
  vec2 size = max(uResolution, vec2(1.0));
  vec2 p = (vUv - 0.5) * size / min(size.x, size.y);
  float circle = sdCircle(p - vec2(-0.095, 0.015), 0.23);
  float box = sdBox(p - vec2(0.125, -0.025), vec2(0.18, 0.15));
  float d = min(circle, box);
  float aa = max(0.5 * fwidth(d), 0.00001);
  float coverage = 1.0 - smoothstep(-aa, aa, d);
  vec3 bg = vec3(0.015, 0.025, 0.045);
  vec3 fg = vec3(0.07, 0.65, 0.48);
  gl_FragColor = vec4(mix(bg, fg, coverage), 1.0);
  #include <colorspace_fragment>
}
