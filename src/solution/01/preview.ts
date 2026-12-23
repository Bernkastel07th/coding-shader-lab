import { mountCoordinatePreview } from '../../lib/coordinatePreview';
import type { LessonPreview } from '../../lib/lessonPreview';
import { move, toCanvas } from './main';
import source from './main.ts?raw';

export default {
  kind: 'interactive',
  label: '座標平面で点を動かす',
  mount: (container) => mountCoordinatePreview(container, move, toCanvas),
  sources: [{ name: 'main.ts', source, language: 'typescript' }],
} satisfies LessonPreview;
