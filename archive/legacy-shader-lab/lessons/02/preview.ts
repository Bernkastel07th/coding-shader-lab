import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../catalog';

export default {
  label: '立方体の回転',
  vertexShader,
  fragmentShader,
  scene: { geometry: 'box', camera: 'perspective' },
} satisfies LessonPreview;
