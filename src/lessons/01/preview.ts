import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../catalog';

export default {
  label: '立方体の座標変換',
  vertexShader,
  fragmentShader,
  scene: { geometry: 'box', camera: 'perspective' },
} satisfies LessonPreview;
