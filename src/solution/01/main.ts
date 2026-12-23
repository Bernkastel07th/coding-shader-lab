import type { Point } from '../../lib/coordinatePreview';

export function move(point: Point, dx: number, dy: number): Point {
  return { x: point.x + dx, y: point.y + dy };
}

export function toCanvas(point: Point, origin: Point, unit: number): Point {
  return {
    x: origin.x + point.x * unit,
    y: origin.y - point.y * unit,
  };
}
