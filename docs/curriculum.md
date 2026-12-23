# グラフィックス学習カリキュラム

数学の基礎、Canvas 2D、WebGL 2.0、Three.js・GLSL、WebGPU・WGSL、Compute Shader、TSL、HTML-in-Canvasを順に学び、最後に作品を制作する。各回の理論を図・数値例・実装で確認し、解答は自力実装の後に比較する。

| 回 | フェーズ | テーマ |
|---|---|---|
| [01](../src/lessons/01/README.md) | 数学 | 正負の数・分数・文字式・座標 |
| 02 | 数学 | 比例・反比例・一次関数 |
| 03 | 数学 | 平方根・三平方の定理・距離 |
| 04 | 数学 | 三角比・三角関数・ラジアン・周期・位相 |
| 05 | 数学 | ベクトル・長さ・正規化 |
| 06 | 数学 | 内積・外積・法線 |
| 07 | 数学 | 行列・線形変換 |
| 08 | 数学 | 同次座標・3D座標・投影 |
| 09 | WebGL 2.0 | 描画パイプライン・三角形 |
| 10 | WebGL 2.0 | バッファ・属性・Uniform・補間 |
| 11 | WebGL 2.0 | Model/View/Projection・透視除算 |
| 12 | WebGL 2.0 | テクスチャ・UV・深度・GLSL ES 3.00 |
| 13 | Three.js / GLSL | Scene・Camera・Renderer・時間 |
| 14 | Three.js / GLSL | 法線・照明・UV・頂点属性 |
| 15 | Three.js / GLSL | 補間・プロシージャルパターン |
| 16 | Three.js / GLSL | SDF・境界処理・ノイズ |
| 17 | WebGPU / WGSL | Adapter・Device・Queue |
| 18 | WebGPU / WGSL | Render Pipeline・Render Pass |
| 19 | WebGPU / WGSL | Buffer・Bind Group・メモリ配置 |
| 20 | WebGPU / WGSL | Texture・Sampler・Depth |
| 21 | WebGPU / WGSL | Instancing |
| 22 | WebGPU / WGSL | マルチパス・Render to Texture |
| 23 | Compute Shader | 並列演算・Storage Buffer |
| 24 | Compute Shader | Workgroup・Dispatch・粒子 |
| 25 | Compute Shader | バッファ共有・シミュレーション |
| 26 | Three.js / TSL | WebGPURenderer・NodeMaterial |
| 27 | Three.js / TSL | GLSLからTSLへの移植・頂点変形 |
| 28 | Three.js / TSL | Compute Node・ポストプロセス |
| 29 | HTML-in-Canvas | Canvas 2D・drawElementImage・操作可能なHTMLカード |
| 30 | HTML-in-Canvas | WebGL・DOMテクスチャ・座標同期・3D空間内のUI |
| 31 | HTML-in-Canvas | WebGPU・WGSL・DOMテクスチャ・シェーダーエフェクト |
| 32 | 作品制作 | 企画・技術選定 |
| 33 | 作品制作 | 自力実装 |
| 34 | 作品制作 | 性能計測・最適化 |
| 35 | 作品制作 | 完成・公開・振り返り |

リンクのある回は収録済み。未収録の回は予定テーマ。

## HTML-in-Canvas の学習条件

- #29ではCanvas 2DとHTML要素の描画、操作・アクセシビリティを確認する。
- #30ではWebGLのDOMテクスチャと3D空間内の入力・座標同期を扱う。
- #31ではWebGPUのDOMテクスチャをWGSLで加工し、インタラクティブなUI表現を作る。
- 実装時に対象ブラウザの最新対応状況と公式APIを確認する。必要なAPIを機能検出し、非対応環境には通常のDOMや代替表現を用意する。公開サイト全体をHTML-in-Canvasに依存させない。

## 参考資料

- [MDN Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Khronos WebGL 2.0](https://registry.khronos.org/webgl/specs/latest/2.0/)
- [Khronos GLSL ES 3.00](https://registry.khronos.org/OpenGL/specs/es/3.0/GLSL_ES_Specification_3.00.pdf)
- [Three.js Manual](https://threejs.org/manual/)
- [W3C WebGPU](https://www.w3.org/TR/webgpu/)
- [W3C WGSL](https://www.w3.org/TR/WGSL/)
- [Three.js Shading Language](https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language)
- [Chrome for Developers — HTML-in-Canvas 概要](https://developer.chrome.com/docs/web-platform/html-in-canvas)
- [Chrome for Developers — Canvas 2D](https://developer.chrome.com/docs/web-platform/html-in-canvas/2d)
- [Chrome for Developers — WebGL](https://developer.chrome.com/docs/web-platform/html-in-canvas/webgl)
- [Chrome for Developers — WebGPU](https://developer.chrome.com/docs/web-platform/html-in-canvas/webgpu)
- [WICG HTML-in-Canvas](https://github.com/WICG/html-in-canvas)
