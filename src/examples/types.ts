import type { IUniform } from 'three';

export type ShaderExample = {
  id: string;
  title: string;
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, IUniform>;
  scene?: {
    geometry?: 'plane' | 'box';
    camera?: 'orthographic' | 'perspective';
    rotate?: boolean;
  };
};
