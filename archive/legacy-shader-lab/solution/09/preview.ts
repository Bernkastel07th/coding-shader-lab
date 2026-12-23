import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../../lessons/catalog';

export default {
  label: '円と矩形のSDF（完成）',
  vertexShader,
  fragmentShader,
} satisfies LessonPreview;
