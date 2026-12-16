precision highp float;

uniform float uTime;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
  vec3 normal = normalize(vNormal);
  vec3 lightDirection = normalize(vec3(0.4, 0.8, 1.0));

  float diffuse = max(dot(normal, lightDirection), 0.0);
  float fresnel = pow(1.0 - max(normal.z, 0.0), 2.0);
  float grid = step(0.96, max(fract(vUv.x * 6.0), fract(vUv.y * 6.0)));
  float pulse = 0.5 + 0.5 * sin(uTime * 2.0 + vPosition.y * 5.0);

  vec3 baseColor = vec3(0.06, 0.14, 0.22);
  vec3 faceColor = vec3(0.18, 0.72, 1.0);
  vec3 edgeColor = vec3(1.0, 0.86, 0.38);

  vec3 color = mix(baseColor, faceColor, diffuse);
  color += edgeColor * grid * (0.35 + pulse * 0.25);
  color += vec3(0.25, 0.65, 1.0) * fresnel * 0.45;

  gl_FragColor = vec4(color, 1.0);
}
