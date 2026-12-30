import React, { useState, useEffect, useRef } from 'react';
import { completeCommand, runCommand } from './terminal/commands';
import { createInitialLines, createLine } from './terminal/lines';
import type { TerminalLine } from './terminal/lines';
import { TerminalLineView } from './terminal/TerminalLineView';
import { TerminalTitlebar } from './terminal/TerminalTitlebar';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TerminalModal({ isOpen, onClose }: TerminalModalProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [tempCmd, setTempCmd] = useState<string>('');
  const [inputVal, setInputVal] = useState<string>('');
  const [lines, setLines] = useState<TerminalLine[]>(createInitialLines);

  const dialogRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pressedBackdropRef = useRef(false);

  const resetTerminal = () => setLines(createInitialLines());

  // Move focus into the dialog on open and back to the opener on close
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement;
    inputRef.current?.focus();
    return () => {
      // preventScroll: `gui <section>` may be scrolling the page as the dialog closes
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  // Scroll to the latest output on new lines and on reopen
  useEffect(() => {
    if (isOpen && outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines, isOpen]);

  // On window rather than the dialog, so it still works if focus has fallen back to <body>
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || e.defaultPrevented || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button, input');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const isOutside = !dialogRef.current.contains(active);

      if (e.shiftKey && (active === first || isOutside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || isOutside)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCommand = (raw: string) => {
    const trimmed = raw.trim();
    const newLines = [createLine({ type: 'prompt', content: raw })];

    if (trimmed) {
      setHistory((prev) => [trimmed, ...prev.filter((c) => c !== trimmed)]);
      setHistoryIdx(-1);
      setTempCmd('');

      const result = runCommand(trimmed, { clear: resetTerminal, close: onClose });
      // Commands without output (clear, exit) don't echo a prompt line either
      if (!result) return;
      newLines.push(createLine(result));
    }

    setLines((prev) => [...prev, ...newLines]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      if (historyIdx === -1) {
        setTempCmd(inputVal);
      }
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInputVal(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(history[nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal(tempCmd);
      }
    } else if (e.key === 'Tab' && !e.shiftKey) {
      // Without a completion, Tab keeps moving focus so keyboard users aren't trapped
      const completion = completeCommand(inputVal);
      if (completion) {
        e.preventDefault();
        setInputVal(completion);
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      resetTerminal();
    }
  };

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/75 backdrop-blur-md transition-all duration-300"
      onMouseDown={(e) => {
        pressedBackdropRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        // Selecting text and releasing over the backdrop also fires a click here; ignore it
        if (e.target === e.currentTarget && pressedBackdropRef.current) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Terminal Portfolio"
    >
      <div
        className={`w-full bg-[#0a0d12] border border-amber-500/30 rounded-xl shadow-2xl flex flex-col overflow-hidden transition-all duration-200 font-mono text-zinc-200 ${
          isFullscreen
            ? 'h-full max-w-full rounded-none border-none'
            : 'h-[88vh] max-h-[800px] max-w-4xl'
        }`}
        style={{
          boxShadow: '0 20px 60px -15px rgba(245, 158, 11, 0.25), 0 0 0 1px rgba(245, 158, 11, 0.2)',
        }}
      >
        <TerminalTitlebar
          isFullscreen={isFullscreen}
          onClose={onClose}
          onClear={resetTerminal}
          onToggleFullscreen={() => setIsFullscreen((prev) => !prev)}
        />

        {/* Terminal Output Area */}
        <div
          ref={outputRef}
          className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-2 select-text"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((line) => (
            <TerminalLineView key={line.id} line={line} />
          ))}

          {/* Active Input Line */}
          <div className="flex items-center gap-2 pt-2 text-xs sm:text-sm">
            <span className="text-amber-400 font-bold select-none">cody@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-zinc-100 font-mono text-xs sm:text-sm caret-amber-400 p-0 focus:ring-0 focus:outline-none"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal input"
            />
          </div>
        </div>

        {/* Footer info bar */}
        <div className="bg-[#0e1218] border-t border-zinc-800/80 px-4 py-1.5 flex items-center justify-between text-[11px] text-zinc-500 select-none">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>SESSION: ACTIVE</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Type <code className="text-amber-400">help</code> for commands</span>
          </div>
        </div>
      </div>
    </div>
  );
}
