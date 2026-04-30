import radialWaveFragmentShader from '../shaders/radial-wave.frag?raw';
import radialWaveVertexShader from '../shaders/radial-wave.vert?raw';
import type { ShaderLesson } from './types';

export const lesson01: ShaderLesson = {
  id: 'lesson01',
  title: 'Lesson 01: Radial Wave',
  vertexShader: radialWaveVertexShader,
  fragmentShader: radialWaveFragmentShader,
};
