import type { Cell } from '@/puzzle/types';

const thickness = 0.84;

function shape(kind: string, start: Cell, end: Cell): SVGRectElement {
  const rows = end.row - start.row;
  const cols = end.col - start.col;
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  const attributes = {
    class: `mark-${kind}`,
    x: -thickness / 2,
    y: -thickness / 2,
    width: Math.hypot(rows, cols) + thickness,
    height: thickness,
    rx: thickness / 2,
    transform: `translate(${start.col + 0.5} ${start.row + 0.5}) rotate(${(Math.atan2(rows, cols) * 180) / Math.PI})`,
  };
  Object.entries(attributes).forEach(([name, value]) => rect.setAttribute(name, String(value)));
  return rect;
}

export type Line = readonly [Cell, Cell];

export function drawMarks(
  svg: SVGSVGElement,
  marks: { found: readonly Line[]; live: Line | null; hint: Cell | null },
): void {
  svg.replaceChildren(
    ...marks.found.map((line) => shape('found', ...line)),
    ...marks.found.map((line) => shape('ring', ...line)),
    ...(marks.live ? [shape('live', ...marks.live)] : []),
    ...(marks.hint ? [shape('hint', marks.hint, marks.hint)] : []),
  );
}
