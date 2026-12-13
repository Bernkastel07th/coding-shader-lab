# 週次演習 #08：プロシージャルパターンとGLSL関数

2026-12-13配信。取得できた完成コードを収録。解説は取得済み部分をMarkdownに整理した。原文末尾は未取得。

## 目的

画像なしで円形パターンを生成し、セルごとに位相をずらしてアニメーションする。

## 実行

リポジトリのルートで `pnpm install --frozen-lockfile`、`pnpm dev` を実行し、`http://localhost:5173/exercises/08/` を開く。

## 完成コード

- [main.js](./main.js)
- [頂点シェーダー](./vertex.glsl)
- [フラグメントシェーダー](./fragment.glsl)

## 仕組み

1. 頂点座標をクリップ空間へ直接出力して画面を覆う。
2. アスペクト比を補正し、`fract()` でセル内座標、`floor()` でセル番号を得る。
3. `length()` で距離を求め、`smoothstep()` で境界を滑らかにする。
4. セル番号に応じて `sin()` の位相をずらし、`mix()` で色を合成する。

## 確認

円がセルごとに異なるタイミングで拡縮すること。ウィンドウを縦横に変えても円が楕円にならないこと。コンソールにエラーがないこと。

## 出典

完成コードの出典：2026-12-13の定期タスク実行結果。元の `shaders/` 内のGLSLを同じフォルダへ配置し、import先のみ調整。

以下は関連公式資料（更新日未確認）。

- [Three.js ShaderMaterial](https://threejs.org/docs/#api/en/materials/ShaderMaterial)
- [Khronos GLSL ES 1.00仕様](https://registry.khronos.org/OpenGL/specs/es/2.0/GLSL_ES_Specification_1.00.pdf)
