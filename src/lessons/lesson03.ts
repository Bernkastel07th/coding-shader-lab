import boxFragmentShader from '../shaders/box.frag?raw';
import boxVertexShader from '../shaders/box.vert?raw';
import type { ShaderLesson } from './types';

export const lesson03: ShaderLesson = {
  id: 'lesson03',
  title: 'Lesson 03: 3D Box',
  vertexShader: boxVertexShader,
  fragmentShader: boxFragmentShader,
  scene: {
    geometry: 'box',
    camera: 'perspective',
    rotate: true,
  },
};
