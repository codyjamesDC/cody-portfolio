import { personal } from '../data/personal';
import { scrollToSection } from '../utils/scrollToSection';
import { GitHubIcon, LinkedInIcon } from './ui/icons';

export function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="About Cody James Dela Cruz"
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(var(--rgb-olive),0.08) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at 10% 80%, rgba(121,85,72,0.12) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Dot grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(var(--rgb-olive),0.25) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 py-12 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── Left: Text content ── */}
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-3 leading-tight">
              <span style={{ color: 'var(--color-text)' }}>
                {personal.name.split(' ').slice(0, 2).join(' ')}
              </span>
              <br />
              <span className="gradient-text">
                {personal.name.split(' ').slice(2).join(' ')}
              </span>
            </h1>

            {/* Tagline */}
            <p
              className="text-lg sm:text-xl font-medium mb-2"
              style={{ color: 'var(--color-accent)' }}
            >
              {personal.tagline}
            </p>
            <p
              className="text-sm font-medium mb-6"
              style={{ color: 'var(--color-text-dim)' }}
            >
              {personal.subTagline}
            </p>

            {/* Bio */}
            <p
              className="text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10"
              style={{ color: 'var(--color-text-dim)' }}
            >
              {personal.bio}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start">
              <button
                id="hero-view-projects"
                onClick={() => scrollToSection('projects')}
                className="btn-primary focus-ring px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:opacity-90"
              >
                View Projects
              </button>

              <a
                id="hero-download-cv"
                href={personal.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline focus-ring px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200"
              >
                View CV
              </a>

              {/* Social quick-links */}
              <a
                id="hero-github"
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 hover:bg-white/10"
                style={{ color: 'var(--color-text-dim)', border: '1px solid var(--color-border)' }}
              >
                <GitHubIcon />
              </a>

              <a
                id="hero-linkedin"
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 hover:bg-white/10"
                style={{ color: 'var(--color-text-dim)', border: '1px solid var(--color-border)' }}
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* ── Right: Avatar ── */}
          <div className="flex-shrink-0 flex flex-col items-center gap-4">
            <div
              className="relative"
              style={{
                filter: 'drop-shadow(0 0 32px rgba(var(--rgb-olive),0.25))',
              }}
            >
              {/* Glow ring */}
              <div
                className="absolute -inset-1 rounded-full animate-spin-slow"
                style={{
                  background: 'conic-gradient(from 0deg, var(--color-accent), var(--color-text-dim), var(--color-accent))',
                  opacity: 0.5,
                }}
                aria-hidden="true"
              />
              <div
                className="absolute -inset-0.5 rounded-full"
                style={{ background: 'var(--color-bg)' }}
                aria-hidden="true"
              />
              <img
                src={`${import.meta.env.BASE_URL}avatar.png`}
                alt="Cody James Dela Cruz — profile illustration"
                width={531}
                height={531}
                className="relative w-64 h-64 lg:w-[22.5rem] lg:h-[22.5rem] rounded-full object-cover"
                style={{ border: '3px solid var(--color-accent-dim)' }}
              />
            </div>

            {/* Status badge */}
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                background: 'rgba(var(--rgb-olive),0.1)',
                border: '1px solid rgba(var(--rgb-olive),0.2)',
                color: 'var(--color-accent)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ background: 'var(--color-accent)' }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ background: 'var(--color-accent)' }}
                />
              </span>
              Open to opportunities
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 opacity-40">
          <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--color-text-dim)' }}>scroll</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-dim)' }} className="animate-bounce">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </section>
  );
}
