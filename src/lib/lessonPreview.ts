import type { ShaderSceneOptions } from './shaderSceneOptions';

export type InteractivePreview = {
  kind: 'interactive';
  label?: string;
  mount: (container: HTMLElement) => () => void;
  sources: ReadonlyArray<{ name: string; source: string; language: string }>;
};

export type LessonPreview = (ShaderSceneOptions & { kind?: 'shader'; label?: string }) | InteractivePreview;
