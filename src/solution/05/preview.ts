import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { LessonPreview } from '../../lessons/catalog';
import textureUrl from '../../lessons/05/uv-checker.png?url';

export default {
  label: '完成プレビュー',
  vertexShader,
  fragmentShader,
  textureUrl,
} satisfies LessonPreview;
