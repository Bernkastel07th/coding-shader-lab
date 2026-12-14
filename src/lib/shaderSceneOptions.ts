import type { IUniform } from 'three';

export type ShaderGeometry = 'plane' | 'box' | 'sphere' | 'colored-quad';

export type ShaderSceneOptions = {
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, IUniform>;
  textureUrl?: string;
  scene?: {
    geometry?: ShaderGeometry;
    camera?: 'orthographic' | 'perspective';
    rotate?: boolean;
  };
};
