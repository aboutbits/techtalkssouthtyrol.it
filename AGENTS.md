# Tech Talks South Tyrol

The website of the Tech Talks South Tyrol meetup: a Next.js site (Pages Router) with React, TypeScript and Tailwind CSS 4. All content lives in the code; there is no CMS. See `readme.md` for setup and for how to add events, slides and team members.

## Commands

- `npm run dev`: start the dev server
- `npm run build`: build the site; `postbuild` writes the sitemap with next-sitemap
- `npm run typecheck`, `npm run lint`, `npm run lint:fix`: run typecheck and lint before you commit
- `npm run logo`: regenerate the logo and the icons in `public/images/icons`

## Project structure

- `src/pages`: Next.js pages and the OG image routes in `src/pages/api`
- `src/components`: components per page (`pages/`), the layout, shared components, the event slides and the OG layout
- `src/data/events`: one Markdown file per episode; the front matter holds the event data, the file name is the URL
- `src/data/site.ts`, `src/data/team.ts`: site links and the organizers
- `src/lib`: reading and formatting the events, the slides config, the OG helpers and the analytics
- `src/styles/globals.css`: the Tailwind entry point; the theme is defined there with `@theme`, there is no `tailwind.config.*`

## Conventions

- Both `dev` and `build` use Turbopack, the default of Next.js 16. Unlike boilerplate-web, the site sets no CSP and has no bundle analyzer, so it needs no webpack. Turbopack never runs a custom `webpack` config, and `next build` stops with an error if `next.config.ts` has a `webpack` config but no `turbopack` config; use `turbopack.rules` instead.
- Every page except the event slides is static and revalidates at most once an hour (`revalidate: revalidateSeconds` from `src/lib/events.ts`), so an event moves from "next" to "past" after its day without a new deployment; the slides at `/events/<slug>/slides` change only with a new deployment.
- `next-env.d.ts` is generated and ignored by Git.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
