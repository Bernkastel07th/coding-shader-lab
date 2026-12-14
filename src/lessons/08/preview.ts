import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../catalog';

export default {
  label: '拡縮する円のパターン',
  vertexShader,
  fragmentShader,
} satisfies LessonPreview;
