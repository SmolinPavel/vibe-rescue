# Vibe Rescue

> You vibe-coded it. I'll help you ship it.

Landing page for Vibe Rescue, an engineering service by
[Pavel Smolin](https://pavelsmolin.com) for founders who built an app with AI
coding tools and need an experienced engineer to help finish, fix, or launch it.

## Stack

- [Next.js](https://nextjs.org) (App Router) and React
- TypeScript in strict mode
- Tailwind CSS
- pnpm and ESLint

## Local development

Requires Node.js 22 or later and [pnpm](https://pnpm.io/installation).

```bash
pnpm install
pnpm dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

| Command          | What it does                       |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | Start the development server       |
| `pnpm lint`      | Run ESLint                         |
| `pnpm typecheck` | Run TypeScript checks              |
| `pnpm build`     | Create a production build          |
| `pnpm start`     | Serve the production build locally |

## Configuration

No environment variables are needed for local development. Before deploying, copy
`.env.example` to `.env.local` (or use your host's settings) and set:

| Variable               | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for canonical and Open Graph links |

## Editing content

Copy lives in `src/content`, separate from the components:

| File            | Contents                                          |
| --------------- | ------------------------------------------------- |
| `site.ts`       | Brand name, tagline, contact email, links         |
| `services.ts`   | Services, descriptions, prices                    |
| `problems.ts`   | Problems section                                  |
| `process.ts`    | How it works, and the access advice               |
| `faq.ts`        | Questions and answers                             |
| `inspection.ts` | Problems in the example app                       |
| `background.ts` | Proof points under the hero, areas of expertise   |

Section headings and introductions sit in their components. Colors and shared
type styles are defined in `src/app/globals.css`. [PRODUCT.md](PRODUCT.md) records
the business facts and [DESIGN.md](DESIGN.md) explains the design system.

## Project structure

```text
assets/fonts/    Font used to render the Open Graph image
src/app/         Layout, page, global styles, icons, Open Graph image
src/assets/      Portrait and product screenshots
src/components/  Page sections and shared components
src/content/     Editable site content
src/lib/         Contact form validation and email composition
```

Sections are Server Components. Only the example app, the mobile menu, and the
contact form run as Client Components.

## Status

The contact form has no backend yet. It validates input, then opens an email with
the answers filled in, which the visitor sends from their own email app. The form
backend, analytics, payments, and deployment are planned as separate stages.
