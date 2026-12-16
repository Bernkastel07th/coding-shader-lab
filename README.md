# coding-shader-lab

Three.js・WebGL・GLSL のテーマを、1回ずつ自力で実装して学ぶリポジトリです。各回の README に、作るもの、段階ごとの到達目標、動作確認、詰まったときのヒントを記載しています。

## GitHub Pages

公開版: [Shader Lab](https://bernkastel07th.github.io/coding-shader-lab/)

リポジトリは Private のまま、ビルドされた Lessons・Examples・Solutions のサイトのみ一般公開します。ブラウザでは公開済みの課題・コード・描画結果を閲覧でき、実装作業は引き続きローカルで行います。

初回のみ GitHub の **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択してください。`.github/workflows/deploy-pages.yml` が `main` の更新時に pnpm のロックファイルを用いてビルドし、`dist/` のみをデプロイします。手動実行は Actions の **Deploy Shader Lab to GitHub Pages** から行えます。Vite の公開パスは Pages の設定に合わせて自動設定され、ローカルの起動方法は変わりません。

## セットアップ

Node.js 20.19 以降の 20.x、または 22.12 以降と pnpm 10.33.2 を用意し、リポジトリのルートで実行します。

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Vite が表示する Local URL（通常は `http://localhost:5173/`）をブラウザで開きます。

- **Lessons** では、左のサイドバーから回を選ぶと、右側にその回の README が表示されます。各回の下に「立方体の回転」など、課題にちなんだプレビューリンクが表示されます。
- **Examples** では、既存の Radial Wave、Mouse Ripple、3D Box を右側の描画領域で確認できます。
- **Solutions** では、レッスン番号ごとの解答・解説と完成プレビューを確認できます。コードは折りたたみ表示になっており、Lessons の自力実装用ファイルとは独立しています。

## レッスンの実装手順

1. [週次演習ロードマップ](#週次演習ロードマップ)または Lessons のサイドバーから回を選び、「課題」と「動作確認」を読みます。
2. サイドバーで、回名の下にあるプレビューリンクを選びます。たとえば **#02 → 立方体の回転** を選ぶと、右側に #02 の単色のひな形が表示されます。直接開く場合は `/#/lessons/02/shader` です。
3. その回の `vertex.vert` と `fragment.frag` を編集して保存します。たとえば #02 なら、`src/lessons/02/` にある2ファイルです。同じプレビュー画面に変更が反映されます。
4. README のチェック項目に沿って動作を確認します。回名を選ぶと解説に戻ります。

5. 実装後は Solutions の同じ回に移動し、完成プレビューと自分の描画結果を比較します。GLSL コードはファイル名を選ぶと展開できます。

カメラ、描画ループ、プレビュー登録は用意済みです。各回に必要なメッシュや入力は各回の README を参照してください。Solutions のコードは `src/solution/NN/` から読み込まれ、自分の作業を上書きしません。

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

## 解答を追加する

自力実装課題と同じ2桁の番号で、次の4ファイルを追加します。既存の Lessons と同じ共通レンダラーを利用します。

```text
src/solution/09/
  README.md      # 完成条件と実装意図・解説
  vertex.vert    # 模範解答
  fragment.frag  # 模範解答
  preview.ts     # 解答専用のプレビュー設定
```

`preview.ts` からこのディレクトリ内の2つのシェーダーを `?raw` で読み込みます。型は `../../lessons/catalog` の `LessonPreview` を使い、課題と同じメッシュ・入力を指定します。テクスチャなど共通素材の参照は可能ですが、Lessons の編集用 GLSL を読み込まないでください。

登録は自動です。**Solutions → #09 → 完成プレビュー**（`/#/solutions/09/shader`）で描画を、`/#/solutions/09` で解説とコードを確認します。README のロードマップにも解答へのリンクを追加します。

#01〜07 の解答は現在の自力実装課題に合わせた新規の模範解答です。#08 は収録済みの参考シェーダーを使用しています。

## 本番ビルドの確認

```bash
pnpm build
pnpm preview
```

Lessons・Examples・Solutions のアプリと #08 の旧収録済み参考デモが生成されます。新しいレッスンを生成してからビルドすると、そのレッスンも Lessons から開けます。

## 現在の構成

```text
src/
  lessons/
    NN/                  # README、頂点・フラグメントシェーダー、登録設定
    catalog.ts           # 課題と任意の preview.ts の読み込み
  solution/
    NN/                  # 解答、GLSL、解答用 preview.ts
    catalog.ts           # 解答の自動読み込み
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

| 回 | テーマ | サイドバーのプレビューリンク | 解答 |
|---|---|---|---|
| [#01](./src/lessons/01/README.md) | Scene・Camera・Renderer | 立方体の座標変換 | [Solutions #01](./src/solution/01/README.md) |
| [#02](./src/lessons/02/README.md) | アニメーション | 立方体の回転 | [Solutions #02](./src/solution/02/README.md) |
| [#03](./src/lessons/03/README.md) | Timer / Delta Time | 経過時間とフレーム間隔 | [Solutions #03](./src/solution/03/README.md) |
| [#04](./src/lessons/04/README.md) | ライティングと法線ベクトル | 法線で球を照らす | [Solutions #04](./src/solution/04/README.md) |
| [#05](./src/lessons/05/README.md) | テクスチャマッピングとUV座標 | UVで画像を繰り返す | [Solutions #05](./src/solution/05/README.md) |
| [#06](./src/lessons/06/README.md) | BufferGeometryと頂点属性 | 頂点色の補間 | [Solutions #06](./src/solution/06/README.md) |
| [#07](./src/lessons/07/README.md) | ShaderMaterialとGLSL入門 | グラデーション | [Solutions #07](./src/solution/07/README.md) |
| [#08](./src/lessons/08/README.md) | プロシージャルパターンとGLSL関数 | 拡縮する円のパターン | [Solutions #08](./src/solution/08/README.md) |

配信原文の収録状況と次回の追加方法は [週次演習の管理ルール](./docs/weekly-workflow.md)、頂点・フラグメントシェーダーの基本は [GLSL Basics](./docs/glsl-basics.md) を参照してください。
