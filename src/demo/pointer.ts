import { isInside } from '@/puzzle/directions';
import type { Cell } from '@/puzzle/types';

interface Point {
  x: number;
  y: number;
}

interface PointerHandlers {
  onTap(cell: Cell): void;
  onDrag(start: Cell, end: Cell): boolean;
  onDrop(start: Cell, end: Cell): void;
  onAbort(): void;
}

export function snapToLine(start: Cell, offset: Point, size: number): Cell {
  const eighth = Math.round(Math.atan2(offset.y, offset.x) / (Math.PI / 4));
  const angle = (eighth * Math.PI) / 4;
  const col = Math.round(Math.cos(angle));
  const row = Math.round(Math.sin(angle));
  const projection = (offset.x * col + offset.y * row) / (Math.abs(col) + Math.abs(row));

  for (let steps = Math.round(projection); steps > 0; steps--) {
    const end = { row: start.row + row * steps, col: start.col + col * steps };
    if (isInside(end, size)) return end;
  }
  return start;
}

export function listenToPointer(grid: HTMLElement, size: number, handlers: PointerHandlers): void {
  let drag: { id: number; start: Cell; end: Cell; origin: Point; moved: boolean } | null = null;
  let skipClick = false;

  const cellSize = () => grid.getBoundingClientRect().width / size;

  const cellAt = (event: MouseEvent): Cell => {
    const box = grid.getBoundingClientRect();
    const index = (distance: number) =>
      Math.min(size - 1, Math.max(0, Math.floor(distance / cellSize())));
    return { row: index(event.clientY - box.top), col: index(event.clientX - box.left) };
  };

  const offsetFrom = (start: Cell, event: PointerEvent): Point => {
    const box = grid.getBoundingClientRect();
    return {
      x: (event.clientX - box.left) / cellSize() - start.col - 0.5,
      y: (event.clientY - box.top) / cellSize() - start.row - 0.5,
    };
  };

  grid.addEventListener('pointerdown', (event) => {
    skipClick = false;
    if (!event.isPrimary || event.button !== 0) return;
    const start = cellAt(event);
    const origin = { x: event.clientX, y: event.clientY };
    drag = { id: event.pointerId, start, end: start, origin, moved: false };
  });

  grid.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    if (!drag.moved) {
      const distance = Math.hypot(event.clientX - drag.origin.x, event.clientY - drag.origin.y);
      if (distance < cellSize() / 2) return;
      drag.moved = true;
      grid.setPointerCapture(event.pointerId);
    }
    drag.end = snapToLine(drag.start, offsetFrom(drag.start, event), size);
    if (handlers.onDrag(drag.start, drag.end)) drag = null;
  });

  grid.addEventListener('pointerup', (event) => {
    skipClick = true;
    if (!drag || event.pointerId !== drag.id) return;
    const { start, end, moved } = drag;
    drag = null;
    if (moved) handlers.onDrop(start, end);
    else handlers.onTap(start);
  });

  grid.addEventListener('pointercancel', () => {
    if (drag?.moved) handlers.onAbort();
    drag = null;
  });

  grid.addEventListener('click', (event) => {
    if (!skipClick) {
      const cell = (event.target as Element).closest<HTMLElement>('[data-cell]');
      if (cell) handlers.onTap({ row: Number(cell.dataset.row), col: Number(cell.dataset.col) });
    }
    skipClick = false;
  });
}
