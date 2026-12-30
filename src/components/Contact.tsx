import { personal } from '../data/personal';
import { useReveal } from '../hooks/useReveal';
import { CopyButton } from './ui/CopyButton';
import { SectionHeader } from './ui/SectionHeader';
import { GitHubIcon, LinkedInIcon, MailIcon } from './ui/icons';

const displayUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

const CONTACT_LINKS = [
  {
    id: 'contact-email',
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    copyText: personal.email,
    description: 'Best way to reach me',
    icon: <MailIcon size={22} strokeWidth={1.8} />,
  },
  {
    id: 'contact-linkedin',
    label: 'LinkedIn',
    value: displayUrl(personal.linkedin),
    href: personal.linkedin,
    copyText: personal.linkedin,
    description: 'Connect professionally',
    icon: <LinkedInIcon size={22} />,
  },
  {
    id: 'contact-github',
    label: 'GitHub',
    value: displayUrl(personal.github),
    href: personal.github,
    copyText: personal.github,
    description: 'See my code & projects',
    icon: <GitHubIcon size={22} />,
  },
];

export function Contact() {
  const sectionRef = useReveal();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-12 relative"
      aria-label="Contact"
    >
      {/* Glow background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(var(--rgb-olive),0.07) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-6">
        <SectionHeader label="Contact" title="Let's" highlight="Connect" centered>
          <p className="text-base mt-4 max-w-lg mx-auto leading-relaxed" style={{ color: 'var(--color-text-dim)' }}>
            Whether you're looking to collaborate on a project, offer an internship, or just want to talk tech —
            my inbox is always open.
          </p>
        </SectionHeader>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {CONTACT_LINKS.map((link, idx) => (
            <div
              key={link.id}
              className="reveal glass-card group relative p-6 flex flex-col items-center text-center gap-3"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: 'rgba(var(--rgb-olive),0.1)',
                  color: 'var(--color-accent)',
                  border: '1px solid rgba(var(--rgb-olive),0.2)',
                }}
              >
                {link.icon}
              </div>
              <div>
                <p className="font-semibold text-sm mb-0.5">
                  {/* Stretched over the card so the copy button can stay a sibling */}
                  <a
                    id={link.id}
                    href={link.href}
                    target={link.href.startsWith('mailto') ? undefined : '_blank'}
                    rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                    className="stretched-link"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {link.label}
                  </a>
                </p>
                <p className="text-xs" style={{ color: 'var(--color-text-dim)' }}>
                  {link.description}
                </p>
              </div>
              <div
                className="text-xs font-mono px-2 py-1 rounded max-w-full flex items-center justify-center gap-1.5"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  color: 'var(--color-text-faint)',
                }}
              >
                <span className="truncate">{link.value}</span>
                <CopyButton text={link.copyText} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            id="contact-email-cta"
            href={`mailto:${personal.email}`}
            className="btn-primary focus-ring px-8 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:opacity-90"
          >
            Say Hello
          </a>
          <a
            id="contact-cv-cta"
            href={personal.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline focus-ring px-8 py-3 rounded-full font-semibold text-sm transition-all duration-200"
          >
            View CV
          </a>
        </div>
      </div>
    </section>
  );
}
