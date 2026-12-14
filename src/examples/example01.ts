import radialWaveFragmentShader from '../shaders/radial-wave.frag?raw';
import radialWaveVertexShader from '../shaders/radial-wave.vert?raw';
import type { ShaderExample } from './types';

export const example01: ShaderExample = {
  id: 'example01',
  title: 'Radial Wave',
  vertexShader: radialWaveVertexShader,
  fragmentShader: radialWaveFragmentShader,
};
