# GLSL Basics

このメモは、このプロジェクトで `.vert` と `.frag` が何をしているかを初心者向けに整理したものです。

## `.vert` と `.frag` の違い

- `.vert`
  vertex shader。頂点ごとの処理を書く
- `.frag`
  fragment shader。ピクセルごとの色を書く

かなり単純化すると、役割は次の通りです。

- vertex shader
  座標をどう並べるか、fragment shader に何を渡すかを決める
- fragment shader
  その座標で最終的に何色を塗るかを決める

## このプロジェクトでの見方

今の lesson では、画面いっぱいの板に shader を貼っています。

- `.vert`
  板の頂点位置をそのまま使い、`uv` を fragment shader に渡している
- `.frag`
  `uTime`, `uResolution`, `uMouse`, `vUv` を使って見た目を作っている

つまり、今の構成では見た目の大半は `.frag` 側にあります。最初は `.frag` を触るだけでも十分学べます。

## 最小例

### vertex shader

```glsl
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
```

この shader は、`uv` を `vUv` として fragment shader に渡し、頂点位置をそのまま画面に出しています。

### fragment shader

```glsl
varying vec2 vUv;

void main() {
  gl_FragColor = vec4(vUv.x, vUv.y, 0.0, 1.0);
}
```

この shader は位置をそのまま色に変えています。

- 左から右で赤成分が増える
- 下から上で緑成分が増える

## 今の lesson に当てはめると

- [radial-wave.vert](/home/bernkastel08th/wsl/coding-shader-lab/src/shaders/radial-wave.vert:1)
  ほぼ最小の vertex shader
- [radial-wave.frag](/home/bernkastel08th/wsl/coding-shader-lab/src/shaders/radial-wave.frag:1)
  中心固定の波
- [mouse-ripple.frag](/home/bernkastel08th/wsl/coding-shader-lab/src/shaders/mouse-ripple.frag:1)
  マウス位置を中心にした波紋

## 学習の順番

初心者なら、次の順で触ると理解しやすいです。

1. `.frag` だけ触って色を変える
2. `vUv` を使ってグラデーションを作る
3. `uTime` でアニメーションする
4. `uMouse` で中心を動かす
5. 慣れてきたら `.vert` で `uv` や頂点位置を変える

## まず覚えること

- `.vert` は「頂点ごとの処理」
- `.frag` は「最終的な色」
- full-screen shader では `.frag` が主役になりやすい
