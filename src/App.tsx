import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import './index.css';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';

const TerminalModal = lazy(() =>
  import('./components/TerminalModal').then(
    (m) => ({ default: m.TerminalModal }),
    // A failed chunk load (offline, new deploy) would otherwise unmount the whole page
    () => ({ default: TerminalLoadError }),
  ),
);

function TerminalLoadError({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  return (
    <button
      role="alert"
      onClick={onClose}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 rounded-lg bg-zinc-900 text-red-400 border border-red-500/50 text-xs font-mono shadow-xl"
    >
      Terminal failed to load. Reload the page to try again.
    </button>
  );
}

function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  // Loaded on first open, then kept mounted so the session survives closing
  const [terminalMounted, setTerminalMounted] = useState(false);

  const openTerminal = useCallback(() => {
    setTerminalMounted(true);
    setTerminalOpen(true);
  }, []);
  const closeTerminal = useCallback(() => setTerminalOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle terminal on backtick (`) when not typing, or Ctrl/Cmd+` / Ctrl/Cmd+K anywhere
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;
      const hasModifier = e.ctrlKey || e.metaKey;

      if ((e.key === '`' && (hasModifier || !isInput)) || (hasModifier && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setTerminalMounted(true);
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-bg)' }}>
      <Navbar onOpenTerminal={openTerminal} />

      <main className="flex-1 pt-16">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      {/* Floating terminal quick-toggle pill for desktop */}
      <button
        onClick={openTerminal}
        className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900/90 hover:bg-zinc-900 text-amber-400 border border-amber-500/30 text-xs font-mono backdrop-blur shadow-xl transition-all duration-200 hover:scale-105 hover:border-amber-400/60"
        title="Open interactive terminal (`)"
        aria-label="Open terminal modal"
      >
        <span className="font-bold">&gt;_</span>
        <span className="text-zinc-200">Terminal</span>
        <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[10px] font-mono border border-zinc-700">`</kbd>
      </button>

      {terminalMounted && (
        <Suspense fallback={null}>
          <TerminalModal isOpen={terminalOpen} onClose={closeTerminal} />
        </Suspense>
      )}

      <Footer />
    </div>
  );
}

export default App;
