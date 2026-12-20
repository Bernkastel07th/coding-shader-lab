# coding-shader-lab

Three.js・WebGL・GLSL を段階的な実装演習で学ぶためのシェーダーラボ。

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
2. `src/lessons/NN/vertex.vert` と `fragment.frag` を編集して動作を確認する。
3. 実装後に Solutions の同じ回で模範解答と比較する。

共通の描画処理は実装済み。GLSL の基本は [GLSL Basics](./docs/glsl-basics.md) を参照。

| 共通 uniform | 値 |
|---|---|
| `uTime` | 描画時刻（秒） |
| `uDeltaTime` | 前フレームからの経過時間（秒）、初回は0 |
| `uResolution` | 描画領域の幅と高さ（CSSピクセル） |
| `uMouse` | 描画領域の左下を原点とするポインター座標（CSSピクセル） |

本番ビルドを確認する場合は `pnpm build`、`pnpm preview` を実行する。

## 週次演習ロードマップ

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
| [#09](./src/lessons/09/README.md) | SDFで円と矩形を描く | 円と矩形のSDF | [Solutions #09](./src/solution/09/README.md) |
