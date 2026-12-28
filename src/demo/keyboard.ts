import type { Cell } from '@/puzzle/types';

interface KeyboardHandlers {
  onMove(cell: Cell): void;
  onMark(cell: Cell): void;
  onCancel(): void;
}

export function nextCell({ row, col }: Cell, key: string, size: number): Cell | null {
  const last = size - 1;
  switch (key) {
    case 'ArrowRight':
      return { row, col: Math.min(last, col + 1) };
    case 'ArrowLeft':
      return { row, col: Math.max(0, col - 1) };
    case 'ArrowDown':
      return { row: Math.min(last, row + 1), col };
    case 'ArrowUp':
      return { row: Math.max(0, row - 1), col };
    case 'Home':
      return { row, col: 0 };
    case 'End':
      return { row, col: last };
    default:
      return null;
  }
}

export function listenToKeyboard(
  grid: HTMLElement,
  size: number,
  handlers: KeyboardHandlers,
): void {
  grid.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const element = (event.target as Element).closest<HTMLElement>('[data-cell]');
    if (!element) return;
    const cell = { row: Number(element.dataset.row), col: Number(element.dataset.col) };
    const target = nextCell(cell, event.key, size);

    if (target) handlers.onMove(target);
    else if (event.key === 'Enter' || event.key === ' ') {
      if (!event.repeat) handlers.onMark(cell);
    } else if (event.key === 'Escape') handlers.onCancel();
    else return;
    event.preventDefault();
  });
}
