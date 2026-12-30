import { personal } from '../../data/personal';
import { getIsDark, setIsDark } from '../../hooks/useTheme';
import { scrollToSection } from '../../utils/scrollToSection';
import { HelpOutput } from './HelpOutput';
import type { LineContent } from './lines';
import {
  AboutOutput,
  ContactOutput,
  EducationOutput,
  ExperienceOutput,
  MatrixOutput,
  ProjectsOutput,
  SkillsOutput,
} from './outputs';

interface CommandContext {
  clear: () => void;
  close: () => void;
}

interface TerminalCommand {
  /** Every name that runs the command; the first match wins for completion. */
  names: string[];
  /** Label in `help`, when it should differ from the list of names. */
  usage?: string;
  /** Commands without a description are left out of `help`. */
  description?: string;
  /** Returns the line to print, if any. */
  run: (args: string, ctx: CommandContext) => LineContent | void;
}

const GUI_SECTIONS = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];

const COMMANDS: TerminalCommand[] = [
  {
    names: ['help', '?'],
    run: () => ({ type: 'node', node: <HelpOutput entries={getHelpEntries()} /> }),
  },
  {
    names: ['whoami', 'about'],
    description: 'Bio, background & current status',
    run: () => ({ type: 'node', node: <AboutOutput /> }),
  },
  {
    names: ['skills'],
    description: 'Languages, frameworks, databases & tools',
    run: () => ({ type: 'node', node: <SkillsOutput /> }),
  },
  {
    names: ['projects', 'proj'],
    description: 'Hackathon & academic project portfolio',
    run: () => ({ type: 'node', node: <ProjectsOutput /> }),
  },
  {
    names: ['experience', 'exp'],
    description: 'CS Society leadership & chess varsity roles',
    run: () => ({ type: 'node', node: <ExperienceOutput /> }),
  },
  {
    names: ['edu', 'education'],
    description: 'Degree, university honors & coursework',
    run: () => ({ type: 'node', node: <EducationOutput /> }),
  },
  {
    names: ['contact'],
    description: 'Email, LinkedIn, GitHub & links',
    run: () => ({ type: 'node', node: <ContactOutput /> }),
  },
  {
    names: ['cv'],
    description: 'Open Google Drive resume / CV in new tab',
    run: () => {
      window.open(personal.cvUrl, '_blank', 'noopener,noreferrer');
      return { type: 'success', content: `Opening CV: ${personal.cvUrl}` };
    },
  },
  {
    names: ['theme'],
    usage: 'theme [toggle]',
    description: 'Switch between dark / light mode',
    run: (args) => {
      const next = args === 'dark' || (args !== 'light' && !getIsDark());
      setIsDark(next);
      return { type: 'success', content: `Theme switched to: ${next ? 'DARK' : 'LIGHT'} mode.` };
    },
  },
  {
    names: ['gui'],
    usage: 'gui <section>',
    description: 'Scroll to section (e.g. `gui projects`)',
    run: (args, { close }) => {
      const target = args || 'about';
      // The list check keeps other element ids (e.g. "navbar") from counting as sections.
      if (!GUI_SECTIONS.includes(target) || !scrollToSection(target)) {
        return {
          type: 'error',
          content: `section not found: "${target}". Valid sections: ${GUI_SECTIONS.join(', ')}.`,
        };
      }
      close();
      return { type: 'success', content: `Scrolled GUI to section: #${target}` };
    },
  },
  {
    names: ['clear', 'cls'],
    description: 'Clear terminal output',
    run: (_args, { clear }) => clear(),
  },
  {
    names: ['exit', 'quit'],
    description: 'Close the terminal modal',
    run: (_args, { close }) => close(),
  },
  {
    names: ['sudo'],
    run: () => ({
      type: 'error',
      content: 'Permission denied: Cody James Dela Cruz is the only superuser here.',
    }),
  },
  {
    names: ['matrix'],
    run: () => ({ type: 'node', node: <MatrixOutput /> }),
  },
];

function getHelpEntries() {
  return COMMANDS.flatMap(({ names, usage, description }) =>
    description ? [{ label: usage ?? names.join(' / '), description }] : [],
  );
}

/** Runs a non-empty command line and returns the line to print, if any. */
export function runCommand(input: string, ctx: CommandContext): LineContent | void {
  const [name, ...rest] = input.toLowerCase().split(/\s+/);
  const command = COMMANDS.find(({ names }) => names.includes(name));
  if (!command) {
    return {
      type: 'error',
      content: `command not found: "${input}". Type "help" for a list of available commands.`,
    };
  }
  return command.run(rest.join(' '), ctx);
}

/** Returns a longer command name starting with the input, or undefined if there is none. */
export function completeCommand(input: string): string | undefined {
  const current = input.trim().toLowerCase();
  if (!current) return undefined;
  return COMMANDS.flatMap(({ names }) => names).find(
    (name) => name !== current && name.startsWith(current),
  );
}
