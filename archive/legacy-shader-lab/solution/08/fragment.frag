uniform float uTime;
uniform vec2 uResolution;
uniform float uDensity;
varying vec2 vUv;
void main() {
  vec2 uv = vUv - 0.5;
  uv.x *= uResolution.x / uResolution.y;
  vec2 grid = uv * uDensity;
  vec2 cell = fract(grid) - 0.5;
  vec2 id = floor(grid);
  float d = length(cell);
  float phase = (id.x + id.y) * 0.5;
  float radius = 0.25 + sin(uTime * 2.0 + phase) * 0.1;
  float mask = 1.0 - smoothstep(radius - 0.01, radius + 0.01, d);
  vec3 background = vec3(0.01, 0.02, 0.04);
  vec3 foreground = vec3(0.08, 0.7, 0.45);
  vec3 color = mix(background, foreground, mask);
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
