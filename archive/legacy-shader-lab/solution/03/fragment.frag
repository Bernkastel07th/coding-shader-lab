uniform float uTime;
uniform float uDeltaTime;
varying vec2 vUv;

void main() {
  float speed = 0.42; // UV 単位 / 秒
  float left = 0.08;
  float width = 0.84;
  float phase = mod(uTime * speed / width, 2.0);
  float marker = left + width * (1.0 - abs(phase - 1.0));
  float rail = step(left, vUv.x) * step(vUv.x, left + width);
  float track = rail * step(abs(vUv.y - 0.64), 0.008);
  float mark = step(abs(vUv.x - marker), 0.014) * step(abs(vUv.y - 0.64), 0.085);
  float distancePerFrame = min(speed * max(uDeltaTime, 0.0), width);
  float frameBand = step(left, vUv.x) * (1.0 - step(left + distancePerFrame, vUv.x))
    * step(abs(vUv.y - 0.32), 0.035);

  vec3 color = vec3(0.015, 0.025, 0.045);
  color = mix(color, vec3(0.18, 0.24, 0.28), track);
  color = mix(color, vec3(0.10, 0.75, 0.48), mark);
  color = mix(color, vec3(0.95, 0.55, 0.12), frameBand);
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
