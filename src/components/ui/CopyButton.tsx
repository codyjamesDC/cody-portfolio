import { useEffect, useState } from 'react';

type CopyStatus = 'idle' | 'copied' | 'failed';

const STATUS_TEXT: Record<CopyStatus, string> = {
  idle: '',
  copied: 'Copied',
  failed: 'Copy failed',
};

export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<CopyStatus>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      // Rejects when permission is denied; `clipboard` is undefined on insecure origins.
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${text}`}
        title={STATUS_TEXT[status] || undefined}
        className={`focus-ring relative z-10 flex-shrink-0 p-[5px] rounded transition-all duration-200 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 ${status === 'idle' ? 'opacity-0' : 'opacity-100'}`}
        style={{ color: status === 'copied' ? 'var(--color-accent)' : 'var(--color-text-faint)' }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={status === 'idle' ? 2 : 2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {status === 'idle' && (
            <>
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </>
          )}
          {status === 'copied' && <polyline points="20 6 9 17 4 12" />}
          {status === 'failed' && <path d="M18 6 6 18M6 6l12 12" />}
        </svg>
      </button>
      <span role="status" className="sr-only">{STATUS_TEXT[status]}</span>
    </>
  );
}
