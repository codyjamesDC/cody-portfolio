interface TerminalTitlebarProps {
  isFullscreen: boolean;
  onClose: () => void;
  onClear: () => void;
  onToggleFullscreen: () => void;
}

export function TerminalTitlebar({ isFullscreen, onClose, onClear, onToggleFullscreen }: TerminalTitlebarProps) {
  return (
    <div className="bg-[#12161f] border-b border-zinc-800/80 px-4 py-2.5 flex items-center justify-between select-none">
      <div className="flex items-center gap-2">
        {/* macOS / Linux style dots */}
        <button
          onClick={onClose}
          className="w-3.5 h-3.5 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center text-[9px] text-red-950 font-bold transition-colors"
          title="Close terminal (Esc)"
          aria-label="Close"
        >
          ×
        </button>
        <button
          onClick={onClear}
          className="w-3.5 h-3.5 rounded-full bg-amber-500/80 hover:bg-amber-500 flex items-center justify-center text-[9px] text-amber-950 font-bold transition-colors"
          title="Clear terminal"
          aria-label="Clear"
        >
          –
        </button>
        <button
          onClick={onToggleFullscreen}
          className="w-3.5 h-3.5 rounded-full bg-emerald-500/80 hover:bg-emerald-500 flex items-center justify-center text-[9px] text-emerald-950 font-bold transition-colors"
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          aria-label="Toggle Fullscreen"
        >
          +
        </button>
      </div>

      <div className="text-xs text-zinc-400 font-mono font-medium flex items-center gap-2">
        <span className="text-amber-400">cody@portfolio</span>
        <span className="text-zinc-600">:</span>
        <span className="text-emerald-400">~ (bash)</span>
      </div>

      <div className="flex items-center gap-3 text-xs text-zinc-500">
        <span className="hidden sm:inline text-[11px] text-zinc-500 font-sans">
          Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 font-mono text-[10px]">Esc</kbd> or type <code className="text-amber-400 font-mono text-[10px]">exit</code>
        </span>
        <button
          onClick={onClose}
          className="text-zinc-400 hover:text-zinc-200 transition-colors p-1"
          aria-label="Close terminal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
