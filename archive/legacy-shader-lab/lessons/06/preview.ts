import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../catalog';

export default {
  label: '頂点色の補間',
  vertexShader,
  fragmentShader,
  scene: { geometry: 'colored-quad' },
} satisfies LessonPreview;
