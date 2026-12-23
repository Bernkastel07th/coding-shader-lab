import textureUrl from './uv-checker.png?url';
import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../catalog';

export default {
  label: 'UVで画像を繰り返す',
  vertexShader,
  fragmentShader,
  textureUrl,
} satisfies LessonPreview;
