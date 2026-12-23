attribute vec3 aLessonColor;
varying vec3 vColor;

void main() {
  vColor = aLessonColor;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
