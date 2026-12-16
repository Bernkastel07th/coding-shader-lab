# 週次演習の管理

管理先はこのPublicリポジトリ。Obsidianによる管理は廃止。

- 毎週日曜08:00（Asia/Tokyo）のChatGPT定期タスクで演習を追加する。
- シェーダーサンプルは `src/examples/`、週次レッスンは `src/lessons/`、模範解答は `src/solution/` で管理する。
- 新しい回はリポジトリ直下で `pnpm lesson:new 09 "テーマ名"` のように生成する。[README テンプレート](./lesson-readme-template.md) に沿って、GLSL の編集だけで取り組める課題と確認条件を書く。
- 課題と同じ番号で `src/solution/NN/` に README.md、vertex.vert、fragment.frag、preview.ts を追加する。解答には実装意図・数式・注意点を記載する。解答用 GLSL は Lessons のひな形と独立させ、Solutions の自動登録を利用する。
- 既存ファイル、依存バージョン、pnpm-lock.yamlを維持する。`pnpm install --frozen-lockfile` を使用する。
- READMEのロードマップに課題・解答へのリンクを追加し、Lessons と Solutions の各プレビューおよびビルドを検証して、検証結果とコミットURLを通知する。
- main の更新で GitHub Pages のワークフローが起動する。実行結果と公開ページの更新を確認し、失敗・未検証の場合はその状態を通知する。公開先: https://bernkastel07th.github.io/coding-shader-lab/
- 接続や書込みに失敗した場合は未保存と報告し、完了扱いにしない。
- #01〜#08 は自力実装課題を収録している。#01〜#07 の配信原文と #08 の配信原文末尾は未取得。#08 の取得済み参考コードは保存している。Solutions の #01〜#07 は現行の課題に対する新規の解答、#08 は収録済みの参考シェーダーを使用した解答である。
- 次回の新規演習は#09。既存の番号を上書きしない。
