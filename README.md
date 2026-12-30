# Cody James Dela Cruz: Portfolio

Personal portfolio of Cody James Dela Cruz, UI/UX Lead and full-stack developer. It is a single page covering experience, projects, skills, education and contact details, with light and dark themes and an interactive terminal for exploring the same content by command.

## Stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 3
- Oxlint

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run Oxlint |

## Structure

```text
index.html         Page metadata and the pre-paint theme script
vite.config.ts     Vite setup, including the canonical and social image tags
public/            Files served as is (avatar, favicon)
src/
  App.tsx          Page layout and keyboard shortcuts
  index.css        Tailwind and the light/dark design tokens
  components/      Navbar, page sections, terminal
  data/            Site content
  hooks/           Shared React hooks
  utils/           Small helpers
```

## Editing content

Most content lives in typed files in `src/data/`:

| File | Content |
| --- | --- |
| `personal.ts` | Name, tagline, bio, links and CV URL |
| `experience.ts` | Organizations and roles |
| `projects.ts` | Projects |
| `skills.ts` | Skill groups |
| `education.ts` | Education |

The page title and descriptions are in `index.html`. The social image is `public/avatar.png`; if you replace it, update its size in `vite.config.ts` too.

## Terminal

Open it with the Terminal button, or press <kbd>`</kbd> or <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>K</kbd>. Type `help` to list the commands. <kbd>Tab</kbd> completes a command, <kbd>↑</kbd> and <kbd>↓</kbd> step through history, and <kbd>Esc</kbd> closes it.

## Deployment

The site is deployed on Vercel at the root path, using `npm run build` and the `dist` output directory.

Canonical and social image URLs must be absolute, so the build needs to know the production origin. It uses the first of these that is set:

1. `SITE_URL`, for example `https://example.com`
2. `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel provides at build time

If neither is set, the canonical and `og:url` tags are left out and the social images use root-relative paths. Set `SITE_URL` in the Vercel project's environment variables to choose a specific domain. It is read from the process environment, not from `.env` files.
