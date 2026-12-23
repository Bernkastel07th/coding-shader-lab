# レッスンと解答の追加

## レッスンを作成する

[カリキュラム](./curriculum.md) の段階番号に合わせて、収録する回だけ作成する。数学・GPU API等の課題は使用技術に合ったスターターとプレビューを作る。

```bash
pnpm lesson:new 13 "テーマ名"
```

GLSL用の生成コマンド。未使用の2桁の番号（`01`〜`99`）を指定する。[課題テンプレート](./lesson-readme-template.md) に沿って、目的、課題、準備、段階ごとの到達目標、動作確認、ヒント、振り返り、公式資料を記載する。

```text
src/lessons/NN/
  README.md
  vertex.vert
  fragment.frag
  preview.ts
```

GLSL のひな形には解答を含めない。課題とプレビューは `src/lessons/catalog.ts` で自動登録する。

## Canvas 2Dなどのインタラクティブな教材

各回に README.md、main.ts、preview.ts を作成する。preview.ts には `LessonPreview` の `kind: 'interactive'`、mount（コンテナを受け取り破棄関数を返す）、表示するソース一覧を定義する。#01を参照。不要なシェーダーファイルは作らない。別のGPU APIにも同じマウント契約を使い、必要時に拡張する。

## 模範解答を追加する

課題と同じ番号で対応するファイルを追加する。GLSLの例：

```text
src/solution/NN/
  README.md
  vertex.vert
  fragment.frag
  preview.ts
```

- README には完成条件と実装意図・数式・注意点を記載する。
- `preview.ts` は同じディレクトリ内のシェーダーを `?raw` で読み込み、`../../lessons/catalog` の `LessonPreview` 型に従う。
- Lessons と同じ入力や共通の描画ユーティリティを使う。課題の未完成コードを参照・上書きしない。非GLSLの回は完成したmain.ts等を独立して用意する。
- Solutions は `src/solution/catalog.ts` で自動登録する。

## 動作確認

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

- Lessons の課題と自力実装用プレビューが表示されること。
- Solutions の解説・コード・完成プレビューが表示されること。
- ブラウザのコンソールにエラーがないこと。
- [README のロードマップ](../README.md#週次演習ロードマップ) に両方のリンクを追加し、カリキュラムの該当行にもレッスンをリンクすること。
- 既存の課題や依存バージョン、`pnpm-lock.yaml` を不用意に変更しないこと。

main 更新後は GitHub Actions のワークフローで静的サイトをビルド・デプロイする。実行結果を確認する。

## Examples を追加する

`src/examples/shaders/` にシェーダーを配置し、`src/examples/` に `ShaderExample` 型の定義を追加する。`src/main.ts` の examples 配列へ登録する。
