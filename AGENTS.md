# AGENTS.md

Personal portfolio SPA: React 19 + TypeScript + Vite 8 + Tailwind CSS v4. Static site, no backend, no tests.

## Commands

- `npm run dev` — dev server with HMR
- `npm run build` — `tsc -b` typecheck, then production build; use this as the validation step
- `npm run lint` — oxlint (only lint step; no formatter configured)
- `npm run preview` — serve the built `dist/`
- There is no test suite; don't look for or add one unprompted.

## Gotchas

- Tailwind v4 is wired only through `@tailwindcss/vite` and `@import "tailwindcss"` in `src/index.css`. There is no `tailwind.config.js`; don't create one.
- `src/App.css` is leftover Vite-template CSS and is not imported anywhere. Styling lives in Tailwind utility classes; global styles go in `src/index.css`.
- `tsconfig.app.json` enables `verbatimModuleSyntax` (type-only imports must use `import type`) and `erasableSyntaxOnly` (no enums, namespaces, or constructor parameter properties). `noUnusedLocals`/`noUnusedParameters` make unused code a build error.
- `tsc -b` typechecks both `src/` (`tsconfig.app.json`) and `vite.config.ts` (`tsconfig.node.json`) via project references.

## Layout

- `src/App.tsx` composes the page: `NetworkBackground`, `Navbar`, then sections `About` → `Projects` → `Certifications`.
- `src/components/` holds shared UI; `src/sections/` holds top-level page sections.
- Section `id`s (`about`, `projects`, `certifications`) must match the anchor links in `Navbar.tsx`; changing sections requires updating both files plus `App.tsx`.
- Project entries, categories, and the `Project` type are in `src/data/projects.ts`; `Projects.tsx` derives filtering and the "Systems & Infrastructure" subcategory layout from `category`/`subcategory`. Certification data is inline in `src/sections/Certifications.tsx`.
- Images are hotlinked from Unsplash/Cloudinary; no local image assets are used.

## Conventions

- Plain default-exported function components with inline Tailwind classes. No router, state library, or component library — navigation is single-page anchors only. Dark theme (black background, emerald-400 accents).
