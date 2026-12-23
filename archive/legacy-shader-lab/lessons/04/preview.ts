import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../catalog';

export default {
  label: '法線で球を照らす',
  vertexShader,
  fragmentShader,
  scene: { geometry: 'sphere', camera: 'perspective' },
} satisfies LessonPreview;
