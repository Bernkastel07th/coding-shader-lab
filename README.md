# coding-shader-lab

Three.js + Vite + TypeScript で GLSL / WebGL / Three.js を学ぶための小さな shader 実験環境です。

## 目的

- fragment shader と vertex shader の挙動を小さく試す
- Three.js から shader を差し替えて表示する流れを学ぶ
- lesson ごとに 1 テーマずつ増やしていく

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
  lessons/
    lesson01.ts
    lesson02.ts
    lesson03.ts
    types.ts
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
  lesson 一覧と表示切り替えを担当します。
- `src/lib/createShaderScene.ts`
  Three.js の共通初期化をまとめています。
- `src/lessons/`
  各ページごとの lesson 定義を置きます。
- `src/shaders/`
  shader 本体を置きます。

## Lesson の増やし方

1. `src/shaders/` に新しい `.vert` / `.frag` を追加する
2. `src/lessons/lesson02.ts` のような lesson 定義を追加する
3. `src/main.ts` の `lessons` 配列に追加する

例:

```ts
import exampleFragmentShader from '../shaders/example.frag?raw';
import exampleVertexShader from '../shaders/example.vert?raw';
import type { ShaderLesson } from './types';

export const lesson02: ShaderLesson = {
  id: 'lesson02',
  title: 'Lesson 02: Example',
  vertexShader: exampleVertexShader,
  fragmentShader: exampleFragmentShader,
};
```

## 方針

- lesson ごとに責務を小さく分ける
- まずは fragment shader 中心で学ぶ
- 共通化は必要になってから最小限だけ行う

## Docs

- [GLSL Basics](./docs/glsl-basics.md)
  `.vert` と `.frag` の役割を初心者向けにまとめたメモ

## 週次演習ロードマップ

過去配信の移行状況。既存Lessonの番号とは独立して管理する。

| 回 | テーマ | 状態 |
|---|---|---|
| [#01](./exercises/01/README.md) | Scene・Camera・Renderer | 原文・完成コードの移行待ち |
| [#02](./exercises/02/README.md) | アニメーション | 原文・完成コードの移行待ち |
| [#03](./exercises/03/README.md) | Timer / Delta Time | 原文・完成コードの移行待ち |
| [#04](./exercises/04/README.md) | ライティングと法線ベクトル | 原文・完成コードの移行待ち |
| [#05](./exercises/05/README.md) | テクスチャマッピングとUV座標 | 原文・完成コードの移行待ち |
| [#06](./exercises/06/README.md) | BufferGeometryと頂点属性 | 原文・完成コードの移行待ち |
| [#07](./exercises/07/README.md) | ShaderMaterialとGLSL入門 | 原文・完成コードの移行待ち |
| [#08](./exercises/08/README.md) | プロシージャルパターンとGLSL関数 | 完成コード収録・原文末尾未取得 |

[今後の管理ルール](./docs/weekly-workflow.md)。毎週日曜08:00（日本時間）、次回#09からこのリポジトリへ追加する。Obsidian管理は廃止。
