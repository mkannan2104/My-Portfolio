# Mugesh Kannan — Portfolio

Personal portfolio of **Mugesh Kannan**, Backend Engineer (Node.js · TypeScript · NestJS).

A fast, single-page portfolio with a detail page for each project. Built with React 19, TypeScript, Vite and Tailwind CSS v4.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

---

## Features

- **Single page with sections.** About, Experience, Projects, Skills, Achievements, Education and Contact.
- **Project pages.** `/projects/:slug` pages are generated from the project data.
- **Light and dark themes.** The site follows the OS setting by default and remembers the visitor's choice. An inline script applies the theme before first paint, so the page never flashes the wrong theme.
- **Navigation.** A sticky sidebar highlights the active section. The page also has a scroll-progress bar, a back-to-top button and deep links by URL hash.
- **Accessibility.** The page has a skip link, uses semantic landmarks and handles keyboard navigation. Sections fade in as they scroll into view.
- **Content in data files.** All text lives in `src/config` and `src/data`, so components never hard-code content.
- **SEO basics.** The page sets title, description and Open Graph meta tags, and each route updates the document title.

## Tech stack

| Area        | Tools                                                      |
| ----------- | ---------------------------------------------------------- |
| Framework   | [React 19](https://react.dev), [React Router](https://reactrouter.com) |
| Language    | [TypeScript](https://www.typescriptlang.org)               |
| Build       | [Vite](https://vite.dev)                                   |
| Styling     | [Tailwind CSS v4](https://tailwindcss.com)                 |
| Icons       | [lucide-react](https://lucide.dev)                         |
| Code style  | ESLint (typescript-eslint, react-hooks), Prettier          |
| Hosting     | Vercel (Netlify config included)                           |

## Getting started

### Prerequisites

- **Node.js** 20.19+ or 22.12+ (required by Vite 8)
- **npm** 10+

### Install and run

```bash
git clone https://github.com/mkannan2104/My-Portfolio.git
cd My-Portfolio
npm install
npm run dev
```

Then open <http://localhost:5173>.

### Scripts

| Command                | What it does                               |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Start the dev server with hot reload       |
| `npm run build`        | Type-check, then build to `dist/`          |
| `npm run preview`      | Serve the production build locally         |
| `npm run lint`         | Run ESLint                                 |
| `npm run typecheck`    | Type-check without emitting files          |
| `npm run format`       | Format all files with Prettier             |
| `npm run format:check` | Check formatting without changing files    |

## Project structure

```
.
├── public/                 # Static assets (favicon, Netlify _redirects)
├── src/
│   ├── components/
│   │   ├── layout/         # Sidebar, PageHeader, Footer, SocialLinks, ScrollProgress, BackToTop
│   │   ├── sections/       # About, Experience, Projects, Skills, Achievements, Education, Contact
│   │   └── ui/             # Section, Tag, BulletList, ButtonLink, Reveal, Enter, ThemeToggle
│   ├── config/site.ts      # Name, role, summary, contact links, navigation   ← edit
│   ├── data/               # Experience, projects, skills, achievements, education ← edit
│   ├── hooks/              # useTheme, useActiveSection, useInView, useScrollProgress,
│   │                       # useHashScroll, useDocumentTitle
│   ├── layouts/            # RootLayout (scroll restoration, skip link)
│   ├── lib/                # cn() class helper, constants
│   ├── pages/              # HomePage, ProjectPage, NotFoundPage
│   ├── providers/          # ThemeProvider and theme context
│   ├── routes/             # Router definition and path helpers
│   ├── styles/globals.css  # Tailwind entry and theme tokens (light and dark)
│   ├── types/              # Shared TypeScript types
│   ├── App.tsx             # RouterProvider
│   └── main.tsx            # Entry point
├── index.html              # HTML shell, meta tags, script that applies the theme before first paint
├── vercel.json             # SPA rewrite for Vercel
└── vite.config.ts          # Vite config and the @/ → src/ alias
```

Every folder exports from an `index.ts`, and `@/` points to `src/`, so imports look like this:

```ts
import { Section, TagList } from '@/components/ui';
```

## Routes

| Route             | Page                                                          |
| ----------------- | ------------------------------------------------------------- |
| `/`               | Portfolio home with all sections                              |
| `/projects/:slug` | Project detail: overview, work done, tech stack, links        |
| `*`               | 404 Not Found                                                 |

## Editing content

You can change all content without touching the components.

| To change…                       | Edit                                                        |
| -------------------------------- | ----------------------------------------------------------- |
| Name, role, tagline, summary     | `src/config/site.ts`                                        |
| Contact links and sidebar nav    | `src/config/site.ts` (`contact`, `nav`)                     |
| Work history                     | `src/data/experience.ts`                                    |
| Projects and project pages       | `src/data/projects.ts` (`slug`, `overview`, `links`)        |
| Skills                           | `src/data/skills.ts`                                        |
| Achievements                     | `src/data/achievements.ts`                                  |
| Education                        | `src/data/education.ts`                                     |
| Theme colours                    | CSS variables under `:root` and `.dark` in `src/styles/globals.css` |
| Page title and social preview    | `<head>` in `index.html`                                    |

**Adding a résumé button:** put `resume.pdf` in `public/`, then set `resumeUrl: '/resume.pdf'` in `src/config/site.ts`. The button is hidden while `resumeUrl` is empty.

## Deployment

`npm run build` writes a static site to `dist/`, which any static host can serve.

Routing happens in the browser, so the host must serve `index.html` for every path:

| Host         | Setup                                                                                  |
| ------------ | -------------------------------------------------------------------------------------- |
| Vercel       | Import the repo. `vercel.json` already has the rewrite. Vercel detects Vite settings automatically. |
| Netlify      | Build command `npm run build`, publish directory `dist`. `public/_redirects` handles the rewrite. |
| GitHub Pages | After building, copy `dist/index.html` to `dist/404.html`.                             |

## License

[MIT](LICENSE) © 2026 Mugesh Kannan. You may reuse the code. The personal content in `src/config` and `src/data` describes me, so please replace it with your own.

## Contact

- **Email:** [mkannan2104@gmail.com](mailto:mkannan2104@gmail.com)
- **LinkedIn:** [in/mugesh-kannan](https://www.linkedin.com/in/mugesh-kannan-057b57239/)
- **GitHub:** [@mkannan2104](https://github.com/mkannan2104)
