import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../catalog';

export default {
  label: '円と矩形のSDF（実装用）',
  vertexShader,
  fragmentShader,
} satisfies LessonPreview;
