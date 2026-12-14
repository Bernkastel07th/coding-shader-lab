import boxFragmentShader from '../shaders/box.frag?raw';
import boxVertexShader from '../shaders/box.vert?raw';
import type { ShaderExample } from './types';

export const example03: ShaderExample = {
  id: 'example03',
  title: '3D Box',
  vertexShader: boxVertexShader,
  fragmentShader: boxFragmentShader,
  scene: {
    geometry: 'box',
    camera: 'perspective',
    rotate: true,
  },
};
