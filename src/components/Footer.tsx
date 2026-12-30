import { personal } from '../data/personal';
import { GitHubIcon, LinkedInIcon, MailIcon } from './ui/icons';

const LINK_CLASS =
  'transition-colors duration-200 text-[color:var(--color-text-dim)] hover:text-[color:var(--color-accent)]';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="border-t py-10 md:pb-20"
      style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-dark)' }}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        {/* Left: name + tagline */}
        <div className="flex flex-col items-center sm:items-start gap-0.5">
          <span
            className="font-semibold"
            style={{ color: 'var(--color-accent)' }}
          >
            {personal.name}
          </span>
          <span style={{ color: 'var(--color-text-dim)' }}>
            {personal.tagline}
          </span>
        </div>

        {/* Center: social links */}
        <div className="flex items-center gap-4">
          <a
            id="footer-github"
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className={LINK_CLASS}
          >
            <GitHubIcon size={18} />
          </a>

          <a
            id="footer-linkedin"
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className={LINK_CLASS}
          >
            <LinkedInIcon size={18} />
          </a>

          <a
            id="footer-email"
            href={`mailto:${personal.email}`}
            aria-label="Send email"
            className={LINK_CLASS}
          >
            <MailIcon size={18} />
          </a>
        </div>

        {/* Right: copyright */}
        <p style={{ color: 'var(--color-text-faint)' }}>
          © {year} {personal.name.split(' ')[0]}. Built with React + Vite.
        </p>
      </div>
    </footer>
  );
}
