import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../../lessons/catalog';

export default {
  label: '完成プレビュー',
  vertexShader,
  fragmentShader,
  scene: { geometry: 'colored-quad' },
} satisfies LessonPreview;
