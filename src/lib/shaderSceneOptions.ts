import type { IUniform } from 'three';

export type ShaderSceneOptions = {
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, IUniform>;
  scene?: {
    geometry?: 'plane' | 'box';
    camera?: 'orthographic' | 'perspective';
    rotate?: boolean;
  };
};
