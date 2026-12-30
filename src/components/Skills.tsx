import { skillGroups, type SkillGroup } from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import { Badge } from './ui/Badge';
import { SectionHeader } from './ui/SectionHeader';

/**
 * Each track slides left by its own width, so the other tracks have to fill the
 * viewport. One track is at least 2000px wide; four cover 6000px+ screens.
 */
const TRACK_COUNT = 4;

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <div className="glass-card p-6 w-[320px] md:w-[380px] shrink-0 motion-reduce:shrink">
      {/* Group header */}
      <div className="flex items-center gap-3 mb-5">
        <span
          className="w-9 h-9 rounded-lg flex items-center justify-center text-base font-bold flex-shrink-0"
          style={{
            background: 'rgba(var(--rgb-olive),0.12)',
            color: 'var(--color-accent)',
            border: '1px solid rgba(var(--rgb-olive),0.2)',
          }}
        >
          {group.icon}
        </span>
        <h3 className="font-semibold text-base" style={{ color: 'var(--color-text)' }}>
          {group.label}
        </h3>
      </div>

      {/* Skill badges */}
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <Badge
            key={skill}
            className="inline-flex items-center px-3 py-1 rounded text-xs font-medium transition-all duration-200 cursor-default"
          >
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  );
}

/** Duplicate tracks only exist for the loop: hidden from assistive tech and with reduced motion. */
function SkillTrack({ duplicate }: { duplicate: boolean }) {
  return (
    <div
      className={`flex shrink-0 animate-marquee group-hover:[animation-play-state:paused] gap-6 pr-6 ${
        duplicate
          ? 'motion-reduce:hidden'
          : 'motion-reduce:shrink motion-reduce:min-w-0 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:max-w-6xl motion-reduce:mx-auto motion-reduce:px-6'
      }`}
      aria-hidden={duplicate || undefined}
    >
      {skillGroups.map((group) => (
        <SkillCard key={group.id} group={group} />
      ))}
    </div>
  );
}

export function Skills() {
  const sectionRef = useReveal();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-12 relative"
      aria-label="Skills"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 0% 40%, rgba(var(--rgb-olive),0.06) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <SectionHeader label="Skills" title="What I" highlight="Work With" />
      </div>

      {/* Skill groups (Full Width Carousel) */}
      <div className="marquee-fade relative flex overflow-hidden group w-full">
        {Array.from({ length: TRACK_COUNT }, (_, i) => (
          <SkillTrack key={i} duplicate={i > 0} />
        ))}
      </div>
    </section>
  );
}
