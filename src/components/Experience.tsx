import { experiences } from '../data/experience';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './ui/SectionHeader';

export function Experience() {
  const sectionRef = useReveal();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-12 relative"
      aria-label="Work experience"
    >
      {/* Subtle background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 0% 50%, rgba(121,85,72,0.07) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeader label="Experience" title="Where I've" highlight="Contributed" className="mb-16" />

        {/* Timeline */}
        <div className="flex flex-col gap-16">
          {experiences.map((org, orgIdx) => (
            <div key={org.id} className="reveal" style={{ transitionDelay: `${orgIdx * 0.1}s` }}>
              {/* Org header */}
              <div className="flex items-start gap-4 mb-8">
                {/* Org dot */}
                <div className="flex flex-col items-center pt-1 flex-shrink-0">
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{
                      background: 'var(--color-accent)',
                      boxShadow: '0 0 12px rgba(var(--rgb-olive),0.5)',
                    }}
                  />
                  {/* Vertical line extending down */}
                  <div
                    className="w-px flex-1 mt-2"
                    style={{
                      background: 'linear-gradient(to bottom, var(--color-accent-dim), transparent)',
                      minHeight: '2rem',
                    }}
                  />
                </div>

                <div>
                  <h3 className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
                    {org.organization}
                  </h3>
                  <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-dim)' }}>
                    {org.period}
                  </p>
                </div>
              </div>

              {/* Roles */}
              <div className="ml-8 flex flex-col gap-4">
                {org.roles.map((role, roleIdx) => (
                  <div
                    key={roleIdx}
                    className="reveal glass-card p-5"
                    style={{ transitionDelay: `${orgIdx * 0.1 + roleIdx * 0.07}s` }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                      <h4 className="font-semibold text-base" style={{ color: 'var(--color-text)' }}>
                        {role.title}
                      </h4>
                      <span
                        className="text-xs font-medium italic px-2.5 py-1 rounded-full flex-shrink-0"
                        style={{
                          color: 'var(--color-accent)'
                        }}
                      >
                        {role.period}
                      </span>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {role.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex gap-2.5 text-sm leading-relaxed"
                          style={{ color: 'var(--color-text-dim)' }}
                        >
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: 'var(--color-accent-dim)' }}
                            aria-hidden="true"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
