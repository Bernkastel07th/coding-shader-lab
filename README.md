# coding-shader-lab

Three.js・WebGL・GLSL のテーマを、1回ずつ自力で実装して学ぶリポジトリです。各回の README に、作るもの、段階ごとの到達目標、動作確認、詰まったときのヒントを記載しています。

## セットアップ

Node.js 20.19 以降の 20.x、または 22.12 以降と pnpm を用意し、リポジトリのルートで実行します。

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Vite が表示する Local URL（通常は `http://localhost:5173/`）をブラウザで開きます。

- **Lessons** では、左のサイドバーから回を選ぶと、右側にその回の README が表示されます。自作シェーダーを登録した回には「シェーダー」の子リンクが表示されます。
- **Examples** では、既存の Radial Wave、Mouse Ripple、3D Box を右側の描画領域で確認できます。

## レッスンの実装手順

1. [週次演習ロードマップ](#週次演習ロードマップ)から回を選び、「課題」と「動作確認」を読んで完成条件を確かめます。
2. `src/lessons/NN/` に自分の実装を作ります。`NN` は `01` や `07` のような2桁の回番号です。
3. 下の手順で実装を開き、各回のチェック項目を確認します。詰まったときは「ヒント・つまずきやすい点」を参照します。

### #01〜#06 の Three.js ページを実行する

1. 対象回のフォルダに自作の `index.html` と、そのページから読み込む JavaScript または TypeScript のモジュールを作ります。
2. `index.html` から `<script type="module" src="./practice.ts"></script>` のように、実際のファイル名でモジュールを読み込みます。Three.js のシーンや描画処理はモジュール側に実装します。
3. 開発サーバーの `/src/lessons/NN/index.html` を開いて確認します。たとえば #01 なら `http://localhost:5173/src/lessons/01/index.html` です。

Lessons の回名からは課題の解説を読み、自作ページは手順3の URL で開きます。

### レッスンで自作のシェーダーをプレビューする

#07・#08 では、同じアプリの描画領域で自作シェーダーを確認できます。

1. `src/lessons/NN/` に自分で書いた頂点・フラグメントシェーダーを置きます。#08 には参考用ファイルがあるため、自分の作業は別名で作ります。
2. 同じフォルダに `preview.ts` を作り、下の例のように自作ファイルを登録します。ファイル名は実際に作成したものに合わせます。
3. サイドバーから **対象回 → シェーダー** を選ぶと、右側に自作シェーダーが表示されます。URL は `/#/lessons/NN/shader` です。シェーダーを保存すると開発サーバーで変更が反映されます。

```ts
import vertexShader from './practice.vert?raw';
import fragmentShader from './practice.frag?raw';
import type { ShaderSceneOptions } from '../../lib/shaderSceneOptions';

export default {
  vertexShader,
  fragmentShader,
} satisfies ShaderSceneOptions;
```

| uniform | 値 |
|---|---|
| `uTime` | 描画時刻（秒） |
| `uResolution` | 表示領域の幅と高さ（CSS ピクセル） |
| `uMouse` | 表示領域左下を原点とするポインター座標（CSS ピクセル） |

必要な uniform を GLSL 側で宣言します。独自の uniform は `preview.ts` の `uniforms` に `{ value: 初期値 }` の形で追加します。

## 本番ビルドの確認

```bash
pnpm build
pnpm preview
```

現行のビルド対象は Lessons・Examples を含むアプリと、#08 に収録済みの参考デモです。#01〜#06 の自作ページは開発サーバーで確認します。

## 現在の構成

```text
src/
  lessons/
    NN/README.md         # 各回の自力実装課題
    catalog.ts           # 課題と任意の preview.ts の読み込み
  examples/              # Examples の3件の定義
  shaders/               # Examples のシェーダー
  lib/                   # 共通の描画処理と設定型
  main.ts                # サイドバー、画面切り替え、ハッシュURL
  style.css
docs/
  lesson-readme-template.md
  weekly-workflow.md
  glsl-basics.md
```

Examples を追加するときは、`src/shaders/` に `.vert` と `.frag` を置き、`src/examples/` に `ShaderExample` 型の定義を追加し、`src/main.ts` の `examples` 配列に登録します。

## 週次演習ロードマップ

新しい回を作るときは [README テンプレート](./docs/lesson-readme-template.md) を使います。

| 回 | テーマ | 確認方法 |
|---|---|---|
| [#01](./src/lessons/01/README.md) | Scene・Camera・Renderer | 自作の Three.js ページ |
| [#02](./src/lessons/02/README.md) | アニメーション | 自作の Three.js ページ |
| [#03](./src/lessons/03/README.md) | Timer / Delta Time | 自作の Three.js ページ |
| [#04](./src/lessons/04/README.md) | ライティングと法線ベクトル | 自作の Three.js ページ |
| [#05](./src/lessons/05/README.md) | テクスチャマッピングとUV座標 | 自作の Three.js ページ |
| [#06](./src/lessons/06/README.md) | BufferGeometryと頂点属性 | 自作の Three.js ページ |
| [#07](./src/lessons/07/README.md) | ShaderMaterialとGLSL入門 | Lessons のシェーダープレビュー |
| [#08](./src/lessons/08/README.md) | プロシージャルパターンとGLSL関数 | Lessons のシェーダープレビュー |

配信原文の収録状況と次回の追加方法は [週次演習の管理ルール](./docs/weekly-workflow.md)、頂点・フラグメントシェーダーの基本は [GLSL Basics](./docs/glsl-basics.md) を参照してください。
