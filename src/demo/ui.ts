import type { Locale } from '@/i18n/config';
import { format } from '@/i18n/format';
import type { Dictionary } from '@/i18n/pt-br';
import { cellsFrom } from '@/puzzle/directions';
import { generateBoard } from '@/puzzle/generate-board';
import { lineBetween } from '@/puzzle/selection';
import type { Cell, DemoCategory, WordLists } from '@/puzzle/types';
import { listenToKeyboard } from './keyboard';
import { drawMarks, type Line } from './overlay';
import { listenToPointer } from './pointer';
import {
  cancelSelection,
  completesWord,
  createGame,
  hintCell,
  markCell,
  selectLine,
  type GameEvent,
  type Transition,
} from './state';

export interface DemoData {
  locale: Locale;
  seed: number;
  category: DemoCategory;
  words: WordLists;
  categories: Record<DemoCategory, string>;
  text: Dictionary['demo'];
}

const hintDuration = 2000;

export function mountDemo(root: HTMLElement): void {
  const find = <T extends Element>(name: string) => root.querySelector<T>(`[data-demo-${name}]`)!;
  const data = JSON.parse(find('data').textContent!) as DemoData;
  const { text } = data;
  const grid = find<HTMLElement>('grid');
  const cells = [...grid.querySelectorAll<HTMLElement>('[data-cell]')];
  const marks = find<SVGSVGElement>('marks');
  const status = find<HTMLElement>('status');
  const progress = find<HTMLElement>('progress');
  const wordList = find<HTMLElement>('words');
  const finished = find<HTMLElement>('finished');
  const hintButton = find<HTMLButtonElement>('hint');
  const categoryButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-demo-category]')];

  let category = data.category;
  let game = createGame(createBoard(data.seed));
  let live: Line | null = null;
  let hint: Cell | null = null;
  let hintTimer = 0;
  let focused: Cell = { row: 0, col: 0 };

  const { size } = game.board;
  const elementAt = ({ row, col }: Cell) => cells[row * size + col]!;

  function createBoard(seed: number) {
    return generateBoard({ level: 'easy', locale: data.locale, words: data.words[category], seed });
  }

  function describe(cell: Cell): string {
    const letter = game.board.grid[cell.row]![cell.col]!;
    return format(text.cell, { letter, row: cell.row + 1, column: cell.col + 1 });
  }

  function announce(message: string): void {
    status.textContent = status.textContent === message ? `${message}\u00a0` : message;
  }

  function messageFor(event: GameEvent): string {
    switch (event.type) {
      case 'started':
        return format(text.started, { cell: describe(event.cell) });
      case 'cancelled':
        return text.cancelled;
      case 'missed':
        return text.missed;
      case 'repeated':
        return format(text.repeated, { word: event.word.text });
      case 'found': {
        const template = event.remaining === 1 ? text.foundLeavingOne : text.found;
        return format(template, { word: event.word.text, count: event.remaining });
      }
      case 'completed':
        return `${event.word.text}. ${text.finished}`;
    }
  }

  function render(): void {
    const foundWords = game.board.words.filter((word) => game.found.has(word.text));
    const foundCells = new Set(
      foundWords
        .flatMap((word) => cellsFrom(word.start, word.direction, word.text.length))
        .map(elementAt),
    );
    const liveCells = new Set((live ? (lineBetween(...live) ?? []) : []).map(elementAt));

    cells.forEach((cell) => {
      cell.toggleAttribute('data-found', foundCells.has(cell));
      cell.toggleAttribute('data-live', liveCells.has(cell));
      cell.setAttribute('aria-selected', String(foundCells.has(cell) || liveCells.has(cell)));
    });
    drawMarks(marks, { found: foundWords.map(({ start, end }) => [start, end]), live, hint });

    wordList.querySelectorAll<HTMLElement>('[data-word]').forEach((item) => {
      const isFound = game.found.has(item.dataset.word!);
      item.toggleAttribute('data-found', isFound);
      item.querySelector<HTMLElement>('[data-word-found]')!.hidden = !isFound;
    });
    progress.textContent = format(text.progress, {
      found: game.found.size,
      total: game.board.words.length,
    });
    const isFinished = game.found.size === game.board.words.length;
    finished.hidden = !isFinished;
    hintButton.disabled = isFinished;
  }

  function clearHint(): void {
    window.clearTimeout(hintTimer);
    hint = null;
  }

  function apply({ state, event }: Transition): void {
    game = state;
    live = state.start ? [state.start, state.start] : null;
    if (event.type === 'found' || event.type === 'completed') clearHint();
    render();
    announce(messageFor(event));
  }

  function setTabStop(cell: Cell): void {
    elementAt(focused).tabIndex = -1;
    focused = cell;
    elementAt(focused).tabIndex = 0;
  }

  function startBoard(): void {
    clearHint();
    game = createGame(createBoard(crypto.getRandomValues(new Uint32Array(1))[0]!));
    live = null;

    cells.forEach((element, index) => {
      const cell = { row: Math.floor(index / size), col: index % size };
      element.textContent = game.board.grid[cell.row]![cell.col]!;
      element.setAttribute('aria-label', describe(cell));
    });
    const template = wordList.querySelector<HTMLElement>('[data-word]')!;
    wordList.replaceChildren(
      ...game.board.words.map((word) => {
        const item = template.cloneNode(true) as HTMLElement;
        item.dataset.word = word.text;
        item.querySelector('[data-word-text]')!.textContent = word.text;
        return item;
      }),
    );
    categoryButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.demoCategory === category));
    });
    const name = data.categories[category];
    grid.setAttribute('aria-label', format(text.board, { category: name }));
    setTabStop({ row: 0, col: 0 });
    render();
    announce(format(text.newBoardReady, { category: name, count: game.board.words.length }));
  }

  listenToPointer(grid, size, {
    onTap(cell) {
      setTabStop(cell);
      apply(markCell(game, cell));
    },
    onDrag(start, end) {
      if (completesWord(game, start, end)) {
        apply(selectLine(game, start, end));
        return true;
      }
      game = { ...game, start: null };
      live = [start, end];
      render();
      return false;
    },
    onDrop(start, end) {
      apply(selectLine(game, start, end));
    },
    onAbort() {
      apply(cancelSelection(game));
    },
  });

  listenToKeyboard(grid, size, {
    onMove(cell) {
      setTabStop(cell);
      elementAt(cell).focus();
      if (!game.start) return;
      live = lineBetween(game.start, cell) ? [game.start, cell] : [game.start, game.start];
      render();
    },
    onMark(cell) {
      apply(markCell(game, cell));
    },
    onCancel() {
      if (game.start) apply(cancelSelection(game));
    },
  });

  hintButton.addEventListener('click', () => {
    const cell = hintCell(game);
    if (!cell) return;
    clearHint();
    hint = cell;
    render();
    announce(format(text.hintShown, { cell: describe(cell) }));
    hintTimer = window.setTimeout(() => {
      hint = null;
      render();
    }, hintDuration);
  });

  root.querySelectorAll('[data-demo-new]').forEach((button) => {
    button.addEventListener('click', () => {
      const wasFinished = !finished.hidden;
      startBoard();
      if (wasFinished) elementAt(focused).focus({ preventScroll: true });
    });
  });

  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      category = button.dataset.demoCategory as DemoCategory;
      startBoard();
    });
  });

  setTabStop(focused);
  render();
  root.toggleAttribute('data-ready', true);
}
