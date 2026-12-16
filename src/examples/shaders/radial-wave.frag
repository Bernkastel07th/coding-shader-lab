precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;

varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 p = uv - 0.5;

  p.x *= uResolution.x / uResolution.y;

  float dist = length(p);
  float wave = sin(dist * 40.0 - uTime * 4.0);
  float brightness = 0.5 + 0.5 * wave;

  vec3 colorA = vec3(0.04, 0.08, 0.14);
  vec3 colorB = vec3(0.2, 0.8, 1.0);

  vec3 color = mix(colorA, colorB, brightness);

  gl_FragColor = vec4(color, 1.0);
}
