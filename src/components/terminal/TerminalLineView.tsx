import type { TerminalLine } from './lines';

export function TerminalLineView({ line }: { line: TerminalLine }) {
  switch (line.type) {
    case 'banner':
      return (
        <pre className="font-mono text-[7px] sm:text-[9px] md:text-[10px] leading-[1.15] text-amber-400/90 font-bold overflow-x-hidden select-none">
          {line.content}
        </pre>
      );
    case 'prompt':
      return (
        <div className="flex items-baseline gap-2 text-xs sm:text-sm pt-1">
          <span className="text-amber-400 font-bold select-none">cody@portfolio:~$</span>
          <span className="text-zinc-100 font-semibold">{line.content}</span>
        </div>
      );
    case 'error':
      return (
        <div className="text-red-400 text-xs pl-2 border-l-2 border-red-500/50">
          {line.content}
        </div>
      );
    case 'success':
      return (
        <div className="text-emerald-400 text-xs pl-2 border-l-2 border-emerald-500/50">
          ✓ {line.content}
        </div>
      );
    case 'node':
      return <div>{line.node}</div>;
    case 'text':
      return <div className="text-zinc-400 text-xs leading-relaxed">{line.content}</div>;
  }
}
