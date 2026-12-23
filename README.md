# coding-shader-lab

数学・WebGL・WebGPU・Three.js・GLSL・WGSL・TSL・HTML-in-Canvasを段階的に学ぶグラフィックスラボ。

**[公開デモを見る](https://bernkastel07th.github.io/coding-shader-lab/)**

- [Lessons](https://bernkastel07th.github.io/coding-shader-lab/#/lessons) — 学習課題と実装用プレビュー
- [Examples](https://bernkastel07th.github.io/coding-shader-lab/#/examples) — シェーダーのサンプル
- [Solutions](https://bernkastel07th.github.io/coding-shader-lab/#/solutions) — 模範解答・解説・完成プレビュー

## セットアップ

Node.js 20.19 以降の 20.x、または 22.12 以降と pnpm 10.33.2 が必要。

```bash
git clone https://github.com/Bernkastel07th/coding-shader-lab.git
cd coding-shader-lab
pnpm install --frozen-lockfile
pnpm dev
```

Vite が表示する Local URL（通常は `http://localhost:5173/`）を開く。

## 学習方法

1. Lessons から学習する回を選ぶ。
2. 各回のREADMEに従って `src/lessons/NN/` の学習用ファイルを編集し、動作を確認する。
3. 実装後に Solutions の同じ回で模範解答と比較する。

Canvas 2D / TypeScriptの課題とGLSLの課題は異なるプレビュー方式を使用する。Three.jsのシェーダー用共通uniformは以下のとおり。GLSL の基本は [GLSL Basics](./docs/glsl-basics.md) を参照。

| 共通 uniform | 値 |
|---|---|
| `uTime` | 描画時刻（秒） |
| `uDeltaTime` | 前フレームからの経過時間（秒）、初回は0 |
| `uResolution` | 描画領域の幅と高さ（CSSピクセル） |
| `uMouse` | 描画領域の左下を原点とするポインター座標（CSSピクセル） |

本番ビルドを確認する場合は `pnpm build`、`pnpm preview` を実行する。

## 週次演習ロードマップ

[全35回のカリキュラム](./docs/curriculum.md)

| 回 | テーマ | プレビュー | 解答 |
|---|---|---|---|
| [#01](./src/lessons/01/README.md) | 数と文字式・座標系 | [座標平面で点を動かす](https://bernkastel07th.github.io/coding-shader-lab/#/lessons/01/shader) | [Solutions #01](./src/solution/01/README.md) |

旧シェーダー教材は [アーカイブ](./archive/legacy-shader-lab/README.md) を参照。
