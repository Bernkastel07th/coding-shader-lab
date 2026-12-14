# coding-shader-lab

Three.js・WebGL・GLSL のテーマを、1回ずつ自力で実装して学ぶリポジトリです。各回の README に、作るもの、段階ごとの到達目標、動作確認、詰まったときのヒントを記載しています。

## セットアップ

Node.js 20.19 以降の 20.x、または 22.12 以降と pnpm を用意し、リポジトリのルートで実行します。

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Vite が表示する Local URL（通常は `http://localhost:5173/`）をブラウザで開きます。

- **Lessons** では、左のサイドバーから回を選ぶと、右側にその回の README が表示されます。各回の下に「立方体の回転」など、課題にちなんだプレビューリンクが表示されます。
- **Examples** では、既存の Radial Wave、Mouse Ripple、3D Box を右側の描画領域で確認できます。

## レッスンの実装手順

1. [週次演習ロードマップ](#週次演習ロードマップ)または Lessons のサイドバーから回を選び、「課題」と「動作確認」を読みます。
2. 対象回の下にある課題名のリンクを開きます。最初は単色のひな形が表示されます。
3. `src/lessons/NN/vertex.vert` と `fragment.frag` を編集して保存します。開発サーバーで同じ画面に変更が反映されます。
4. README のチェック項目に沿って動作を確認します。回名を選ぶと解説に戻ります。

`NN` は `01` や `07` のような2桁の回番号です。表示の登録、カメラ、描画ループは設定済みです。各回に必要なメッシュや入力は README に記載しています。#08 も編集対象は `vertex.vert` と `fragment.frag` です。

| 共通 uniform | 値 |
|---|---|
| `uTime` | 描画時刻（秒） |
| `uDeltaTime` | 直前のフレームからの経過時間（秒）、初回は0 |
| `uResolution` | 表示領域の幅と高さ（CSS ピクセル） |
| `uMouse` | 表示領域左下を原点とするポインター座標（CSS ピクセル） |

必要な uniform を GLSL 側で宣言します。

## 新しいレッスンを追加する

```bash
pnpm lesson:new 09 "テーマ名"
```

空いている2桁の番号（`01`〜`99`）を指定します。題名は省略できます。コマンドは `src/lessons/09/` に README、`vertex.vert`、`fragment.frag`、登録用の `preview.ts` を作ります。既存番号を指定するとエラーになります。

1. 生成された README に課題、到達目標、動作確認を記入します。
2. 開発サーバーで **Lessons → #09 → テーマ名** を開きます。プレビューの登録は生成時に済んでいます。表示名を変える場合は任意で `preview.ts` の `label` を指定できます。
3. この README のロードマップに新しい回のリンクを追加します。

## 本番ビルドの確認

```bash
pnpm build
pnpm preview
```

Lessons・Examples のアプリと #08 の収録済み参考デモが生成されます。新しいレッスンを生成してからビルドすると、そのレッスンも Lessons から開けます。

## 現在の構成

```text
src/
  lessons/
    NN/                  # README、頂点・フラグメントシェーダー、登録設定
    catalog.ts           # 課題と任意の preview.ts の読み込み
  examples/              # Examples の3件の定義
  shaders/               # Examples のシェーダー
  lib/                   # 共通の描画処理と設定型
  main.ts                # サイドバー、画面切り替え、ハッシュURL
  style.css
scripts/
  new-lesson.mjs         # 新しい回とひな形を生成
docs/
  lesson-readme-template.md
  weekly-workflow.md
  glsl-basics.md
```

Examples を追加するときは、`src/shaders/` に `.vert` と `.frag` を置き、`src/examples/` に `ShaderExample` 型の定義を追加し、`src/main.ts` の `examples` 配列に登録します。

## 週次演習ロードマップ

各回は [README テンプレート](./docs/lesson-readme-template.md) に沿った自力実装課題です。

| 回 | テーマ |
|---|---|
| [#01](./src/lessons/01/README.md) | Scene・Camera・Renderer |
| [#02](./src/lessons/02/README.md) | アニメーション |
| [#03](./src/lessons/03/README.md) | Timer / Delta Time |
| [#04](./src/lessons/04/README.md) | ライティングと法線ベクトル |
| [#05](./src/lessons/05/README.md) | テクスチャマッピングとUV座標 |
| [#06](./src/lessons/06/README.md) | BufferGeometryと頂点属性 |
| [#07](./src/lessons/07/README.md) | ShaderMaterialとGLSL入門 |
| [#08](./src/lessons/08/README.md) | プロシージャルパターンとGLSL関数 |

配信原文の収録状況と次回の追加方法は [週次演習の管理ルール](./docs/weekly-workflow.md)、頂点・フラグメントシェーダーの基本は [GLSL Basics](./docs/glsl-basics.md) を参照してください。
