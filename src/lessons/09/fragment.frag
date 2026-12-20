uniform vec2 uResolution;
varying vec2 vUv;

float sdCircle(vec2 p, float radius) {
  // TODO 1: 円の符号付き距離を返す
  return 1.0;
}

float sdBox(vec2 p, vec2 halfSize) {
  // TODO 2: 矩形の符号付き距離を返す
  return 1.0;
}

void main() {
  vec2 size = max(uResolution, vec2(1.0));
  vec2 p = (vUv - 0.5) * size / min(size.x, size.y);
  float circle = sdCircle(p - vec2(-0.095, 0.015), 0.23);
  float box = sdBox(p - vec2(0.125, -0.025), vec2(0.18, 0.15));
  float d = circle; // TODO 3: 矩形と合成する
  float coverage = d < 0.0 ? 1.0 : 0.0; // TODO 4: 境界をなめらかにする
  vec3 bg = vec3(0.015, 0.025, 0.045);
  vec3 fg = vec3(0.07, 0.65, 0.48);
  gl_FragColor = vec4(mix(bg, fg, coverage), 1.0);
  #include <colorspace_fragment>
}
