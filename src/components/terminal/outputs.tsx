import type { ReactNode } from 'react';
import { personal } from '../../data/personal';
import { projects } from '../../data/projects';
import { skillGroups } from '../../data/skills';
import { experiences } from '../../data/experience';
import { education } from '../../data/education';

function OutputHeading({ children }: { children: ReactNode }) {
  return (
    <div className="font-bold text-amber-400 tracking-wider uppercase text-xs">
      ── {children} ──
    </div>
  );
}

export function AboutOutput() {
  return (
    <div className="space-y-1.5 my-2 text-zinc-300 text-xs">
      <div className="text-amber-400 font-bold text-sm">{personal.name}</div>
      <div className="text-emerald-400 font-medium">{personal.tagline}</div>
      <div className="text-zinc-400">{personal.subTagline}</div>
      <p className="mt-2 text-zinc-300 leading-relaxed max-w-2xl">{personal.bio}</p>
      <div className="mt-2 text-zinc-500 text-[11px]">
        Type <span className="text-amber-300">"skills"</span> or <span className="text-amber-300">"projects"</span> to explore further.
      </div>
    </div>
  );
}

export function SkillsOutput() {
  return (
    <div className="space-y-3 my-2 text-zinc-300 text-xs">
      <OutputHeading>Technical Skills & Stack</OutputHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {skillGroups.map((group) => (
          <div key={group.id} className="border border-zinc-800 bg-zinc-900/60 rounded p-2.5">
            <div className="text-amber-300 font-semibold mb-1.5 flex items-center gap-1.5">
              <span className="text-zinc-500 font-mono">{group.icon}</span> {group.label}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((s) => (
                <span key={s} className="px-2 py-0.5 rounded bg-zinc-800/80 text-zinc-200 text-[11px] font-mono border border-zinc-700/40">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsOutput() {
  return (
    <div className="space-y-4 my-2 text-zinc-300 text-xs">
      <OutputHeading>Projects & Hackathons</OutputHeading>
      <div className="space-y-3">
        {projects.map((proj, idx) => (
          <div key={proj.id} className="border-l-2 border-amber-500/80 pl-3 py-0.5 space-y-1">
            <div className="flex items-baseline justify-between flex-wrap gap-2">
              <span className="font-bold text-zinc-100 text-sm">
                {idx + 1}. {proj.title}
              </span>
              <span className="text-amber-400/90 text-[11px] font-mono">
                {proj.event ? `[${proj.event}] ` : ''}{proj.period}
              </span>
            </div>
            <p className="text-zinc-400 leading-normal">{proj.description}</p>
            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              <span className="text-zinc-500 text-[11px]">Stack:</span>
              {proj.techStack.map((tech) => (
                <span key={tech} className="text-emerald-400 font-mono text-[11px] bg-emerald-950/40 px-1.5 py-px rounded border border-emerald-800/30">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperienceOutput() {
  return (
    <div className="space-y-3 my-2 text-zinc-300 text-xs">
      <OutputHeading>Experience & Leadership</OutputHeading>
      <div className="space-y-3">
        {experiences.map((exp) => (
          <div key={exp.id} className="border border-zinc-800 bg-zinc-900/40 rounded p-3 space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-1 border-b border-zinc-800 pb-1.5">
              <span className="font-bold text-amber-300 text-sm">{exp.organization}</span>
              <span className="text-zinc-500 font-mono text-[11px]">{exp.period}</span>
            </div>
            <div className="space-y-2 pl-1">
              {exp.roles.map((role, rIdx) => (
                <div key={rIdx} className="space-y-0.5">
                  <div className="flex justify-between items-baseline gap-2">
                    <span className="font-semibold text-zinc-200 text-xs">{role.title}</span>
                    <span className="text-zinc-500 text-[10px] font-mono">{role.period}</span>
                  </div>
                  {role.bullets.map((b, bIdx) => (
                    <p key={bIdx} className="text-zinc-400 text-[11px] pl-2 border-l border-zinc-700/50">
                      • {b}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EducationOutput() {
  return (
    <div className="space-y-2 my-2 text-zinc-300 text-xs">
      <OutputHeading>Academic Background</OutputHeading>
      {education.map((edu) => (
        <div key={edu.id} className="border border-zinc-800 bg-zinc-900/40 rounded p-3 space-y-2">
          <div>
            <div className="text-zinc-100 font-bold text-sm">{edu.institution}</div>
            <div className="text-emerald-400 text-xs">
              {edu.degree} in {edu.field} ({edu.expectedGrad})
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-zinc-400 font-semibold text-[11px]">Honors & Distinctions:</div>
            <div className="flex flex-wrap gap-2">
              {edu.honors.map((h, i) => (
                <div key={i} className="px-2 py-1 rounded bg-amber-950/30 border border-amber-800/40 text-amber-300 text-[11px]">
                  ⭐ {h.label} ({h.description})
                </div>
              ))}
            </div>
          </div>
          {edu.relevantCoursework && (
            <div>
              <span className="text-zinc-500 text-[11px]">Coursework: </span>
              <span className="text-zinc-300 font-mono text-[11px]">
                {edu.relevantCoursework.join(' · ')}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function ContactOutput() {
  return (
    <div className="space-y-2 my-2 text-zinc-300 text-xs">
      <OutputHeading>Contact & Socials</OutputHeading>
      <div className="grid grid-cols-[100px_1fr] gap-y-1.5 gap-x-2 text-xs">
        <span className="text-zinc-500 font-mono">Email:</span>
        <a href={`mailto:${personal.email}`} className="text-emerald-400 underline hover:text-emerald-300">
          {personal.email}
        </a>

        <span className="text-zinc-500 font-mono">LinkedIn:</span>
        <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline hover:text-emerald-300">
          {personal.linkedin}
        </a>

        <span className="text-zinc-500 font-mono">GitHub:</span>
        <a href={personal.github} target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline hover:text-emerald-300">
          {personal.github}
        </a>

        <span className="text-zinc-500 font-mono">CV / Resume:</span>
        <a href={personal.cvUrl} target="_blank" rel="noopener noreferrer" className="text-amber-400 underline hover:text-amber-300">
          View Google Drive CV ↗
        </a>
      </div>
    </div>
  );
}

export function MatrixOutput() {
  return (
    <div className="font-mono text-emerald-500 text-xs py-1 animate-pulse">
      Wake up, Neo... The Matrix has you. Follow the white rabbit. 🐇
    </div>
  );
}
