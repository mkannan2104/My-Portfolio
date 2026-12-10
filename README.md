# Mugesh Kannan — Portfolio

A single-page, formal portfolio built with **React 19**, **TypeScript**, **Vite** and **Tailwind CSS v4**.
Icons come exclusively from **lucide-react**. Supports light and dark themes (follows the OS by default, remembers the visitor's choice).

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script              | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the dev server                          |
| `npm run build`     | Type-check and build to `dist/`               |
| `npm run preview`   | Serve the production build locally            |
| `npm run lint`      | Run ESLint                                    |
| `npm run format`    | Format with Prettier (sorts Tailwind classes) |
| `npm run typecheck` | Type-check only                               |

## Project structure

```
src/
├── components/
│   ├── layout/        # Sidebar (sticky identity + nav), PageHeader, SocialLinks, Footer
│   ├── sections/      # About, Experience, Projects, Skills, Achievements, Education, Contact
│   └── ui/            # Reusable primitives: Section, Tag/TagList, BulletList, ButtonLink, Reveal, ThemeToggle
├── layouts/           # RootLayout (scroll restoration, skip link)
├── pages/             # HomePage, ProjectPage (/projects/:slug), NotFoundPage (404)
├── routes/            # Router definition + path helpers (routes/paths.ts)
├── config/site.ts     # Personal details, contact links, navigation  ← edit me
├── data/              # Experience, projects, skills, achievements, education ← edit me
├── hooks/             # useTheme, useActiveSection, useInView
├── lib/               # cn() helper, constants
├── providers/         # ThemeProvider + context
├── styles/globals.css # Tailwind entry, design tokens for both themes
├── types/             # Shared TypeScript types
├── App.tsx            # RouterProvider
└── main.tsx           # Entry point
```

Every folder exposes a barrel `index.ts`, and `@/` is aliased to `src/`, so imports read like
`import { Section, TagList } from '@/components/ui'`.

## Editing content

All text lives in `src/config` and `src/data` — components never hard-code content.

- **Contact details:** replace the placeholder email, phone, LinkedIn and GitHub in `src/config/site.ts`.
- **Achievements:** `src/data/achievements.ts` — replace with quantified wins as you collect them.
- **Résumé button:** drop `resume.pdf` into `public/` and set `resumeUrl: '/resume.pdf'`.
- **Theme colours:** change the CSS variables under `:root` (light) and `.dark` in `src/styles/globals.css`.

## Pages

| Route             | Page                                                |
| ----------------- | --------------------------------------------------- |
| `/`               | Portfolio (all sections)                            |
| `/projects/:slug` | Project detail — overview, work, stack, GitHub link |
| anything else     | 404 Not Found                                       |

Project pages are generated from `src/data/projects.ts` (`slug`, `overview`, `links`).

## Deployment

`npm run build` outputs static files in `dist/` that can be hosted on Vercel, Netlify, GitHub Pages or any static host.

Because routing happens in the browser, the host must serve `index.html` for unknown paths.
`public/_redirects` (Netlify) and `vercel.json` (Vercel) already do this. For GitHub Pages, copy
`dist/index.html` to `dist/404.html` after building.
