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
| `pnpm build`     | Export the static site to `out/`   |
| `pnpm start`     | Serve `out/` as Cloudflare Pages does |

## Configuration

The contact form needs these in Cloudflare Pages, under **Settings > Variables
and secrets**. Redeploy after changing them.

| Name             | Required | What it is                                           |
| ---------------- | -------- | ---------------------------------------------------- |
| `RESEND_API_KEY` | Yes      | Resend API key, stored as a secret                   |
| `CONTACT_FROM`   | No       | Sender, on a domain verified in Resend. Defaults to `Vibe Rescue <contact@pavelsmolin.com>` |
| `CONTACT_TO`     | No       | Recipient. Defaults to `email` in `src/content/site.ts` |

To block bots, create a [Turnstile](https://developers.cloudflare.com/turnstile/)
widget and set both of these together. With only the secret, every message is
refused. With neither, the check is off.

| Name                             | What it is                                  |
| -------------------------------- | ------------------------------------------- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Site key, stored as text and read at build time |
| `TURNSTILE_SECRET_KEY`           | Secret key, stored as a secret              |

To run the form locally, put them in `.dev.vars` (ignored by git), then
`pnpm build && pnpm start`. `pnpm dev` doesn't run the function.

The production URL, used for canonical links,
Open Graph tags, `robots.txt` and `sitemap.xml`, is `url` in `src/content/site.ts`.

## Search and AI assistants

- `src/app/page.tsx` sets the home page's title, description and canonical link.
- Guides live in `src/content/guides.ts`. Adding one there creates its page and adds
  it to the footer, `sitemap.xml` and `/llms.txt`. Check platform rules at the source
  before changing a guide's `updated` date.
- `src/lib/structured-data.ts` builds the JSON-LD, and `src/app/llms.txt/route.ts`
  builds `/llms.txt`. Both read `src/content`, so prices stay in step.
- `public/43bd76181a538fdb8a411839cb71c39c.txt` is the site's [IndexNow](https://www.indexnow.org) key,
  used to tell Bing about new pages. It is public by design. Don't delete it.

## Deployment

The site is a static export hosted on Cloudflare Pages at
[vibe-rescue.com](https://vibe-rescue.com).

- A push to `main` deploys to production.
- A push to any other branch creates a preview deployment, which search engines
  are told not to index.
- To roll back, open an earlier production deployment in the Cloudflare dashboard
  and choose **Rollback to this deployment**.

Response headers are set in `public/_headers`. The contact
form's API is a Pages Function in `functions/`.

## Editing content

Copy lives in `src/content`, separate from the components:

| File            | Contents                                          |
| --------------- | ------------------------------------------------- |
| `site.ts`       | Brand name, tagline, contact email, links         |
| `services.ts`   | Services, descriptions, prices                    |
| `problems.ts`   | Problems section                                  |
| `process.ts`    | What happens after someone gets in touch          |
| `faq.ts`        | Questions and answers                             |
| `inspection.ts` | Problems in the example app                       |
| `guides.ts`     | Guide pages, such as `/app-store-rejection`       |
| `track-record.ts` | Council's store rejections, Pavel's background |

Section headings and introductions sit in their components. Colors and shared
type styles are defined in `src/app/globals.css`. [PRODUCT.md](PRODUCT.md) records
the business facts and [DESIGN.md](DESIGN.md) explains the design system.

## Project structure

```text
functions/       Cloudflare Pages Function behind the contact form
assets/fonts/    Font used to render the Open Graph image
public/          Files copied as they are, including Cloudflare's `_headers`
src/app/         Layout, page, global styles, icons, Open Graph image
src/assets/      Portrait and product screenshots
src/components/  Page sections and shared components
src/content/     Editable site content
src/lib/         Contact form logic and structured data
```

Sections are Server Components. Only the example app, the mobile menu, and the
contact form run as Client Components.

## Status

The contact form posts to `functions/api/contact.ts`, a Cloudflare Pages Function
that sends the message through [Resend](https://resend.com). If that fails, the
form says so and offers the visitor's own email app instead. Payments are
planned as a separate stage.

Cloudflare Web Analytics counts visits without cookies. It is switched on in the
Cloudflare dashboard, which adds its script to the pages, so there is no code for
it here. Enquiries are counted from the inbox.
