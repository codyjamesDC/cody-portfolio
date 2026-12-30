import { Fragment } from 'react';

interface HelpOutputProps {
  entries: { label: string; description: string }[];
}

export function HelpOutput({ entries }: HelpOutputProps) {
  return (
    <div className="space-y-1 my-2 text-zinc-300">
      <div className="font-bold text-amber-400 mb-1 tracking-wider uppercase text-xs">
        ── Available Commands ──
      </div>
      <div className="grid grid-cols-[140px_1fr] gap-x-2 text-xs">
        {entries.map(({ label, description }) => (
          <Fragment key={label}>
            <span className="text-amber-300 font-semibold">{label}</span>
            <span>{description}</span>
          </Fragment>
        ))}
      </div>
      <div className="text-zinc-500 text-[11px] mt-2">
        Tip: Press <kbd className="px-1 py-0.5 rounded bg-zinc-800 text-zinc-300 font-mono">Tab</kbd> for auto-complete, <kbd className="px-1 py-0.5 rounded bg-zinc-800 text-zinc-300 font-mono">↑</kbd> <kbd className="px-1 py-0.5 rounded bg-zinc-800 text-zinc-300 font-mono">↓</kbd> for command history.
      </div>
    </div>
  );
}
