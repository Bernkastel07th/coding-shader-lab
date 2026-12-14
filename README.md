# coding-shader-lab

Three.js + Vite + TypeScript で GLSL / WebGL / Three.js を学ぶための小さな shader 実験環境です。

## 目的

- fragment shader と vertex shader の挙動を小さく試す
- Three.js から shader を差し替えて表示する流れを学ぶ
- サンプルごとに 1 テーマずつ試す

過度な抽象化は避け、shader を読み書きしやすい構成を優先しています。

## セットアップ

```bash
pnpm install
pnpm dev
```

本番ビルド確認:

```bash
pnpm build
pnpm preview
```

## 現在の構成

```text
src/
  lib/
    createShaderScene.ts
  examples/
    example01.ts
    example02.ts
    example03.ts
    types.ts
  lessons/
  shaders/
    box.frag
    box.vert
    mouse-ripple.frag
    mouse-ripple.vert
    radial-wave.frag
    radial-wave.vert
  main.ts
  style.css
```

- `src/main.ts`
  Lessons と Examples の画面を切り替えます。
- `src/lib/createShaderScene.ts`
  Three.js の共通初期化をまとめています。
- `src/examples/`
  シェーダーサンプルの定義を置きます。
- `src/shaders/`
  shader 本体を置きます。

## サンプルの増やし方

1. `src/shaders/` に新しい `.vert` / `.frag` を追加する
2. `src/examples/example04.ts` のようなサンプル定義を追加する
3. `src/main.ts` の `examples` 配列に追加する

例:

```ts
import exampleFragmentShader from '../shaders/example.frag?raw';
import exampleVertexShader from '../shaders/example.vert?raw';
import type { ShaderExample } from './types';

export const example04: ShaderExample = {
  id: 'example04',
  title: 'Example',
  vertexShader: exampleVertexShader,
  fragmentShader: exampleFragmentShader,
};
```

## 方針

- サンプルごとに責務を小さく分ける
- まずは fragment shader 中心で学ぶ
- 共通化は必要になってから最小限だけ行う

## Docs

- [GLSL Basics](./docs/glsl-basics.md)
  `.vert` と `.frag` の役割を初心者向けにまとめたメモ

## レッスンで自作のシェーダーをプレビューする

対象の `src/lessons/NN/` に自分で書いた頂点・フラグメントシェーダーを置き、同じフォルダの `preview.ts` で登録します。`preview.ts` のファイル名とデフォルトエクスポートで、その回のプレビューが有効になります。

```ts
import vertexShader from './vertex.vert?raw';
import fragmentShader from './fragment.frag?raw';
import type { ShaderSceneOptions } from '../../lib/shaderSceneOptions';

export default {
  vertexShader,
  fragmentShader,
} satisfies ShaderSceneOptions;
```

開発サーバーの Lessons サイドバーで、登録した回の下にある「シェーダー」を選ぶと、右側に描画されます。回名を選ぶと解説に戻ります。シェーダーを保存すると `/#/lessons/NN/shader` の表示に変更が反映されます。

シェーダー側で宣言すると `uTime`（秒）、`uResolution`（表示領域のCSSピクセル）、`uMouse`（表示領域左下からのCSSピクセル座標）を参照できます。追加の uniform は `preview.ts` の `uniforms` に `{ value: 初期値 }` 形式で指定します。

## 週次演習ロードマップ

アプリの Lessons から各テーマの自力実装課題を読めます。新しい回を作るときは [README テンプレート](./docs/lesson-readme-template.md) を使います。

| 回 | テーマ | 教材 |
|---|---|---|
| [#01](./src/lessons/01/README.md) | Scene・Camera・Renderer | 自力実装課題・配信原文未収録 |
| [#02](./src/lessons/02/README.md) | アニメーション | 自力実装課題・配信原文未収録 |
| [#03](./src/lessons/03/README.md) | Timer / Delta Time | 自力実装課題・配信原文未収録 |
| [#04](./src/lessons/04/README.md) | ライティングと法線ベクトル | 自力実装課題・配信原文未収録 |
| [#05](./src/lessons/05/README.md) | テクスチャマッピングとUV座標 | 自力実装課題・配信原文未収録 |
| [#06](./src/lessons/06/README.md) | BufferGeometryと頂点属性 | 自力実装課題・配信原文未収録 |
| [#07](./src/lessons/07/README.md) | ShaderMaterialとGLSL入門 | 自力実装課題・配信原文未収録 |
| [#08](./src/lessons/08/README.md) | プロシージャルパターンとGLSL関数 | 自力実装課題・配信原文末尾は未取得 |

[今後の管理ルール](./docs/weekly-workflow.md)。毎週日曜08:00（日本時間）、次回#09からこのリポジトリへ追加する。Obsidian管理は廃止。
