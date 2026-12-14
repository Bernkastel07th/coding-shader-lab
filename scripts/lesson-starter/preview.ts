import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../catalog';

export default {
  vertexShader,
  fragmentShader,
} satisfies LessonPreview;
