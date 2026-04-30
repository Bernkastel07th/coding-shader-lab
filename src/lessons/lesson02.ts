import mouseRippleFragmentShader from '../shaders/mouse-ripple.frag?raw';
import mouseRippleVertexShader from '../shaders/mouse-ripple.vert?raw';
import type { ShaderLesson } from './types';

export const lesson02: ShaderLesson = {
  id: 'lesson02',
  title: 'Lesson 02: Mouse Ripple',
  vertexShader: mouseRippleVertexShader,
  fragmentShader: mouseRippleFragmentShader,
};
