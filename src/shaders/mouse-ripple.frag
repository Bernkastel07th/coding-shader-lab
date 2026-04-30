precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;

varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 mouse = uMouse / uResolution;

  vec2 p = uv - mouse;
  p.x *= uResolution.x / uResolution.y;

  float dist = length(p);
  float ripple = sin(dist * 48.0 - uTime * 6.0);
  float ring = 0.5 + 0.5 * ripple;
  float glow = smoothstep(0.28, 0.0, dist);

  vec3 baseColor = vec3(0.02, 0.04, 0.08);
  vec3 rippleColor = vec3(0.35, 0.78, 1.0);
  vec3 glowColor = vec3(1.0, 0.95, 0.7);

  vec3 color = mix(baseColor, rippleColor, ring);
  color += glow * glowColor * 0.35;

  gl_FragColor = vec4(color, 1.0);
}
