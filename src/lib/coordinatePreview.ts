export type Point = { x: number; y: number };
type Move = (point: Point, dx: number, dy: number) => Point;
type ToCanvas = (point: Point, origin: Point, unit: number) => Point;

// 描画と操作だけを共通化し、数学の計算は各レッスン側で行う。
export function mountCoordinatePreview(container: HTMLElement, move: Move, toCanvas: ToCanvas) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  canvas.setAttribute('aria-label', '座標平面と現在の点');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable');

  const origin = { x: 320, y: 200 };
  const unit = 32;
  let position: Point = { x: 0, y: 0 };
  const controls = document.createElement('div');
  controls.className = 'coordinate-controls';
  const status = document.createElement('p');
  status.className = 'coordinate-status';
  status.setAttribute('aria-live', 'polite');
  const description = document.createElement('p');
  description.textContent = 'ボタンで座標を操作。格子1マスは1単位。';
  container.replaceChildren(description, canvas, controls, status);

  function draw() {
    if (!context) return;
    context.fillStyle = '#0c1721';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = '#263c49';
    context.lineWidth = 1;
    context.beginPath();
    for (let x = 0; x <= canvas.width; x += unit) {
      context.moveTo(x, 0); context.lineTo(x, canvas.height);
    }
    for (let y = origin.y % unit; y <= canvas.height; y += unit) {
      context.moveTo(0, y); context.lineTo(canvas.width, y);
    }
    context.stroke();
    context.strokeStyle = '#8daab9';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(0, origin.y); context.lineTo(canvas.width, origin.y);
    context.moveTo(origin.x, 0); context.lineTo(origin.x, canvas.height);
    context.stroke();
    context.fillStyle = '#d8e1ea';
    context.font = '14px sans-serif';
    context.textAlign = 'center';
    for (let x = -9; x <= 9; x++) {
      context.fillText(String(x), origin.x + x * unit, origin.y + 19);
    }
    context.textAlign = 'right';
    for (let y = -5; y <= 5; y++) {
      if (y !== 0) context.fillText(String(y), origin.x - 8, origin.y - y * unit + 5);
    }
    context.fillText('x', canvas.width - 8, origin.y - 9);
    context.fillText('y', origin.x - 10, 16);
    const p = toCanvas(position, origin, unit);
    context.fillStyle = '#82e6df';
    context.beginPath();
    context.arc(p.x, p.y, 8, 0, Math.PI * 2);
    context.fill();
    status.textContent = `数学座標: (${position.x}, ${position.y}) / Canvas座標: (${p.x}, ${p.y})`;
  }

  const actions: Array<[string, () => void]> = [
    ['右 +1', () => { position = move(position, 1, 0); }],
    ['左 −1', () => { position = move(position, -1, 0); }],
    ['上 +1', () => { position = move(position, 0, 1); }],
    ['下 −1', () => { position = move(position, 0, -1); }],
    ['右 +½', () => { position = move(position, 1 / 2, 0); }],
    ['原点へ戻す', () => { position = { x: 0, y: 0 }; }],
  ];
  for (const [label, action] of actions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => { action(); draw(); });
    controls.append(button);
  }
  draw();
  return () => container.replaceChildren();
}
