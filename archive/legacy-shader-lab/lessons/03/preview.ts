import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../catalog';

export default {
  label: '経過時間とフレーム間隔',
  vertexShader,
  fragmentShader,
} satisfies LessonPreview;
