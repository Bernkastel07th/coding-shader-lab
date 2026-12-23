uniform sampler2D uTexture;
varying vec2 vUv;

void main() {
  vec2 texUv = vec2(fract(vUv.x * 2.0), vUv.y);
  gl_FragColor = texture2D(uTexture, texUv);
}
