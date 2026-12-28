# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** non-technical founders who built a working prototype with an AI coding tool and can't get it fixed, finished, or launched on their own. They usually can't read the code, so they can't judge what is wrong or how serious it is. When audience needs conflict, theirs win.

**Secondary:** indie hackers, startup founders, and entrepreneurs with a working prototype that needs professional engineering, including people stuck in AI debugging loops or preparing for production.

Their job: get a real application past the point where prompting stops working, with someone they can trust with it.

## Product Purpose

Vibe Rescue is an independent engineering consulting service that helps founders fix, finish, and launch applications built with AI coding tools. It is operated by Pavel Smolin.

The website exists to generate qualified inquiries for paid engineering services. Success is a visitor submitting a request for engineering assistance.

## Positioning

Pavel independently built and launched his own AI product, Council AI Advisors, on iOS, Android, and the web. Clients get an engineer who has personally taken a product the whole way to launch.

## Operating Context

- Clients arrive with an existing codebase, typically from Cursor, Lovable, Replit, Claude Code, or Codex.
- They are handing over a real application, including its codebase and business-critical functionality. The visitor should feel comfortable doing that.

## Capabilities and Constraints

Services and prices (source of truth: `src/content/services.ts`):

| Service | Price | Scope |
| --- | --- | --- |
| Engineering Consultation | $149 | 60-minute session on a specific problem, reviewing the relevant implementation, with actionable next steps |
| Code Review | $399 | Review of an agreed scope: architecture, code quality, performance, production readiness |
| Fix My App | Starting at $699 | Hands-on work on bugs, broken integrations, and technical issues |
| Ship My App | Starting at $1,999 | Preparing an existing application for production and launching it on the web or mobile app stores |

Fix My App costs more when the app has more integrations or serves more countries (confirmed by Pavel).

Confirmed by Pavel on 2026-12-28:

- He replies to messages within an hour. The site says "usually".
- He estimates the work first.
- Only he sees clients' messages and code.

Still open: how clients pay, and how long messages and code are kept.

Pavel normally keeps the client’s existing code and repairs it rather than rebuilding from scratch (confirmed).

Expertise: TypeScript, JavaScript, React, Next.js, Node.js, PostgreSQL, Supabase, React Native, Expo, AI agents and LLM-powered applications, Web3, blockchain, and wallet integrations.

Constraints:

- All website content is in English.
- The brand name, prices, and service information must stay easy to edit.
- The repository is public. It must never contain secrets.
- The contact form collects name, email, and a description of the problem. It also lets visitors pick a service. A Cloudflare Pages Function (`functions/api/contact.ts`) emails it to Pavel through Resend. If sending fails, the form says so and offers the visitor's own email app or a copy option. It must not simulate a successful submission. Cloudflare Turnstile checks for bots before anything is sent; it loads only when someone starts using the form.
- The site is a static export on Cloudflare Pages. The production domain is `vibe-rescue.com`.
- Cloudflare Web Analytics counts visits without cookies, so the site has no cookie banner. Adding anything that sets non-essential cookies would need one. Payments are a separate later stage. No database, authentication, or paid external services for now.

Open decisions:

- Pavel has not confirmed these working commitments, so they are left out. He is fine with that. Do not add them to the copy until he confirms them:
  - Scope and price are agreed before work starts.
  - Clients are told when a smaller service would do.
  - Work ends with a plain-English walkthrough.
  - Pavel uses AI coding tools himself.

Pavel writes automated tests with his fixes, but asked not to mention it on the site for now.

## Brand Commitments

- Name: Vibe Rescue
- Tagline: "You vibe-coded it. I'll help you ship it."
- The site speaks as Pavel, in the first person.
- The brand should have a distinctive personality and communicate technical competence, trust and reliability, personal accountability, professionalism, approachability, and confidence without arrogance.

## Evidence on Hand

- More than 10 years of professional experience building web and mobile applications.
- Council AI Advisors, live at https://trycouncil.app, on the [App Store](https://apps.apple.com/app/id6784797158), and on [Google Play](https://play.google.com/store/apps/details?id=com.isingwithaz.council).
- Former engineer at Pagoda, working in the NEAR Protocol ecosystem. Pagoda is a past employer, never a client or an endorsement.
- Experience leading engineering teams.
- Pavel and his team turned a client's Lovable prototype into a React Native app and launched it on the App Store and Google Play. Pavel was fully responsible for the delivery. The client must not be named, and the site gives no identifying details.
- Council was rejected once by each store in September 2026, and both were resolved. Google Play: the installed icon didn't match the listing. App Store: guideline 2.1(b), a purchase failed in review, and the same build was resubmitted with evidence.
- Contact address, confirmed: `hello@pavelsmolin.com`
- Personal site: https://pavelsmolin.com
- Portrait of Pavel, from pavelsmolin.com, approved for this site: `src/assets/pavel-smolin.webp` and `src/assets/pavel-smolin-face.jpg` (cropped only).
- Council app screens, from its App Store listing: `src/assets/council-*.webp` (cropped to the screen only), approved for this site. Always shown in an iPhone, never a generic or Android device.

Not available, and not to be invented: testimonials, client logos, client projects, case studies, revenue figures, statistics. The booking app in the example is fictional and labeled as made up.

## Product Principles

1. **Write for the founder who can't read the code.** Explain problems by what they see and what it costs them, then name the cause.
2. **Earn trust with checkable facts.** Point to the live product, the published prices, and the experience. Never fill a gap in evidence with a claim.
3. **One accountable person.** Pavel is the one speaking and the one responsible for the work.
4. **Respect what they built.** Be confident about the engineering without talking down to people who used AI.
5. **Make asking for help easy.** The request for assistance is the primary goal. Visitors shouldn't need a diagnosis or the right vocabulary to send one.
