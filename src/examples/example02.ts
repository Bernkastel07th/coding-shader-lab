import mouseRippleFragmentShader from '../shaders/mouse-ripple.frag?raw';
import mouseRippleVertexShader from '../shaders/mouse-ripple.vert?raw';
import type { ShaderExample } from './types';

export const example02: ShaderExample = {
  id: 'lesson02',
  title: 'Mouse Ripple',
  vertexShader: mouseRippleVertexShader,
  fragmentShader: mouseRippleFragmentShader,
};
