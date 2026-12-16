varying vec3 vFaceColor;

void main() {
  gl_FragColor = vec4(vFaceColor, 1.0);
  #include <colorspace_fragment>
}
