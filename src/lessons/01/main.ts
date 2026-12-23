import type { Point } from '../../lib/coordinatePreview';

// TODO 1: dx, dy を使って新しい座標を返す。
export function move(point: Point, _dx: number, _dy: number): Point {
  return point;
}

// TODO 2: 数学座標をCanvasのピクセル座標に変換する。
export function toCanvas(_point: Point, origin: Point, _unit: number): Point {
  return origin;
}
