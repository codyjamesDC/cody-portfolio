import type { ReactNode } from 'react';
import { BANNER_ROW1, BANNER_ROW2 } from './banner';

export type LineContent =
  | { type: 'banner' | 'prompt' | 'text' | 'error' | 'success'; content: string }
  | { type: 'node'; node: ReactNode };

export type TerminalLine = LineContent & { id: number };

let nextLineId = 0;

export function createLine(line: LineContent): TerminalLine {
  return { ...line, id: nextLineId++ };
}

export function createInitialLines(): TerminalLine[] {
  return [
    createLine({ type: 'banner', content: BANNER_ROW1.join('\n') }),
    createLine({ type: 'banner', content: BANNER_ROW2.join('\n') }),
    createLine({ type: 'text', content: '> System initialization: Portfolio CLI v2.0' }),
    createLine({
      type: 'text',
      content: '> Type "help" to see available commands, or "exit" to return to GUI.',
    }),
  ];
}
