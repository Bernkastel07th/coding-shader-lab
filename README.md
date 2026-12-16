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
2. サイドバーで、回名の下にあるプレビューリンクを選びます。たとえば **#02 → 立方体の回転** を選ぶと、右側に #02 の単色のひな形が表示されます。直接開く場合は `/#/lessons/02/shader` です。
3. その回の `vertex.vert` と `fragment.frag` を編集して保存します。たとえば #02 なら、`src/lessons/02/` にある2ファイルです。同じプレビュー画面に変更が反映されます。
4. README のチェック項目に沿って動作を確認します。回名を選ぶと解説に戻ります。

カメラ、描画ループ、プレビュー登録は用意済みです。各回に必要なメッシュや入力は各回の README を参照してください。#08 の参考デモと自分の作業を見分けるには、サイドバーの **拡縮する円のパターン** を開き、`src/lessons/08/vertex.vert` と `fragment.frag` を編集します。

| 共通 uniform | 値 |
|---|---|
| `uTime` | 描画時刻（秒） |
| `uDeltaTime` | 直前のフレームからの経過時間（秒）、初回は0 |
| `uResolution` | 表示領域の幅と高さ（CSS ピクセル） |
| `uMouse` | 表示領域左下を原点とするポインター座標（CSS ピクセル） |

必要な uniform を GLSL 側で宣言します。

## 新しいレッスンを追加する

```bash
pnpm lesson:new 09 "波紋"
```

空いている2桁の番号（`01`〜`99`）を指定します。既存番号を指定するとエラーになります。題名を省略した場合は「新しいシェーダー課題」になります。この例では次の4ファイルが生成されます。

```text
src/lessons/09/
  README.md      # 課題のテンプレート
  vertex.vert    # 頂点シェーダーのひな形
  fragment.frag  # フラグメントシェーダーのひな形
  preview.ts     # プレビューの登録
```

1. 生成された README に課題、到達目標、動作確認を記入します。
2. 開発サーバーで **Lessons → #09 → 波紋** を開き、単色のひな形が描画されることを確認します。プレビューリンクは README のテーマ名から決まり、別名にする場合は `preview.ts` の `label` を指定します。
3. GLSL を編集して動作を確認し、この README のロードマップに新しい回へのリンクを追加します。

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
    shaders/             # Examples のシェーダー
  lib/                   # 共通の描画処理と設定型
  main.ts                # サイドバー、画面切り替え、ハッシュURL
  style.css
scripts/
  new-lesson.mjs         # 新しい回を生成
  lesson-starter/        # 生成時にコピーするひな形
docs/
  lesson-readme-template.md
  weekly-workflow.md
  glsl-basics.md
```

Examples を追加するときは、`src/examples/shaders/` に `.vert` と `.frag` を置き、`src/examples/` に `ShaderExample` 型の定義を追加し、`src/main.ts` の `examples` 配列に登録します。

## 週次演習ロードマップ

各回は [README テンプレート](./docs/lesson-readme-template.md) に沿った自力実装課題です。

| 回 | テーマ | サイドバーのプレビューリンク |
|---|---|---|
| [#01](./src/lessons/01/README.md) | Scene・Camera・Renderer | 立方体の座標変換 |
| [#02](./src/lessons/02/README.md) | アニメーション | 立方体の回転 |
| [#03](./src/lessons/03/README.md) | Timer / Delta Time | 経過時間とフレーム間隔 |
| [#04](./src/lessons/04/README.md) | ライティングと法線ベクトル | 法線で球を照らす |
| [#05](./src/lessons/05/README.md) | テクスチャマッピングとUV座標 | UVで画像を繰り返す |
| [#06](./src/lessons/06/README.md) | BufferGeometryと頂点属性 | 頂点色の補間 |
| [#07](./src/lessons/07/README.md) | ShaderMaterialとGLSL入門 | グラデーション |
| [#08](./src/lessons/08/README.md) | プロシージャルパターンとGLSL関数 | 拡縮する円のパターン |

配信原文の収録状況と次回の追加方法は [週次演習の管理ルール](./docs/weekly-workflow.md)、頂点・フラグメントシェーダーの基本は [GLSL Basics](./docs/glsl-basics.md) を参照してください。
