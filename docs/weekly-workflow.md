# レッスンと解答の追加

## レッスンを作成する

```bash
pnpm lesson:new 09 "テーマ名"
```

未使用の2桁の番号（`01`〜`99`）を指定する。[課題テンプレート](./lesson-readme-template.md) に沿って、目的、課題、準備、段階ごとの到達目標、動作確認、ヒント、振り返り、公式資料を記載する。

```text
src/lessons/NN/
  README.md
  vertex.vert
  fragment.frag
  preview.ts
```

GLSL のひな形には解答を含めない。課題とプレビューは `src/lessons/catalog.ts` で自動登録する。

## 模範解答を追加する

課題と同じ番号で次のファイルを追加する。

```text
src/solution/NN/
  README.md
  vertex.vert
  fragment.frag
  preview.ts
```

- README には完成条件と実装意図・数式・注意点を記載する。
- `preview.ts` は同じディレクトリ内のシェーダーを `?raw` で読み込み、`../../lessons/catalog` の `LessonPreview` 型に従う。
- Lessons と同じメッシュ・入力を使う。共通素材は参照可能だが、Lessons の学習用 GLSL を参照・上書きしない。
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
- [README のロードマップ](../README.md#週次演習ロードマップ) に両方のリンクを追加すること。
- 既存の課題や依存バージョン、`pnpm-lock.yaml` を不用意に変更しないこと。

main 更新後は GitHub Actions のワークフローで静的サイトをビルド・デプロイする。実行結果を確認する。

## Examples を追加する

`src/examples/shaders/` にシェーダーを配置し、`src/examples/` に `ShaderExample` 型の定義を追加する。`src/main.ts` の examples 配列へ登録する。
