<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# Project Instructions — Haris Vila Portfolio

## 1. Source of truth

Before making project changes, read these documents in the repository root:

- `PRD_Portfolio_v1.1.md` — product requirements and approved design direction.
- `technical-implementation-plan_v1.1.md` — technical architecture, implementation phases, and verification requirements.

Treat the PRD as the source of truth for what the website should do and look like. Treat the Technical Implementation Plan as the source of truth for how it should be implemented.

If either file has a different filename in the repository, inspect the root directory and identify the current PRD and technical plan rather than creating duplicate documents.

If the documents conflict, or a requirement is unclear, stop and ask Haris before making a consequential decision. Do not silently reinterpret approved requirements.

## 2. Work phase by phase

- Implement only the phase explicitly requested by Haris.
- Do not start the next phase automatically after completing the current one.
- Do not build the entire portfolio in one prompt or one implementation pass.
- Before significant edits, inspect the existing code and explain briefly what you intend to change.
- Keep changes limited to the current task. Avoid unrelated refactors.
- After implementation, run the relevant checks and report the results before waiting for approval.

The Next.js project has already been initialized. Do not run `create-next-app` again or replace the existing project setup unless Haris explicitly requests it.

## 3. Approved technology stack

Use the stack already selected for this project:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Motion (`motion` package)
- Lucide React
- Resend for contact form email delivery
- Vercel for deployment

Use the dependencies already installed where possible. Do not install duplicate or alternative packages without a clear technical reason and approval.

Do not introduce a database, authentication, CMS, or other backend infrastructure for version 1.0 unless the project requirements are explicitly changed.

Use Server Components by default. Add Client Components only where browser-side interaction requires them.

## 4. Design direction

Follow the approved design direction in PRD v1.1:

- Dark charcoal/gray visual theme; avoid making the entire interface near-black.
- White primary text, muted gray secondary text, and restrained electric-blue accents.
- Space Grotesk for headings and Geist Sans for body/UI, as specified in the technical plan.
- Minimal, elegant, modern, creative, and visually balanced presentation.
- Prioritize clear hierarchy, generous but purposeful spacing, and responsive layouts.

### Hero requirements

- “HARIS VILA” must be the dominant typographic element in the Hero.
- Do not use “Hey, I'm Haris Vila.” as the main Hero heading.
- Keep supporting copy concise: “Designing and developing websites for ambitious brands.”
- Retain the “WEB DEVELOPER” label and “Explore My Work” CTA.
- Preserve the approved desktop and mobile layout behavior.

Use Josh Comeau and Annie Bombanie only as directional references described in the PRD. Do not copy their websites or introduce unrelated visual patterns.

Do not independently change the approved palette, typography, content, section order, or interaction direction. If a change would materially improve the result, explain the trade-off and ask first.

## 5. Content integrity

Never invent or fabricate:

- Client relationships or testimonials.
- Business results, metrics, or project outcomes.
- Project screenshots or image assets.
- Personal contact details or social profile URLs.
- API credentials, verified sender domains, or production URLs.

Use clearly identified placeholders when information has not yet been supplied. Keep project content easy to update through the agreed data files.

Do not present self-initiated demo projects as commissioned client work.

## 6. Code quality and safety

- Use TypeScript types appropriately; avoid `any` unless there is a justified reason.
- Prefer small, reusable components where they improve clarity.
- Keep content/data separate from presentation as described in the technical plan.
- Use semantic HTML and accessible controls.
- Support keyboard navigation, visible focus states, sufficient contrast, and `prefers-reduced-motion`.
- Ensure animations do not block interaction or harm performance.
- Avoid unnecessary dependencies, abstractions, and configuration changes.
- Do not expose secrets in client-side code.
- Never commit `.env.local`, API keys, tokens, or other credentials.
- Do not change package versions or upgrade Next.js without approval.

## 7. Verification

After each task, run checks appropriate to the changes, such as:

- ESLint.
- TypeScript validation.
- Production build.
- Relevant manual browser checks, including responsive behavior where applicable.

Use the scripts actually defined in `package.json`; do not assume script names without checking.

Do not claim a check passed unless it was actually run and succeeded. If a check cannot be run, state why.

## 8. Completion report

At the end of each phase or task, provide a concise report containing:

1. What was implemented.
2. Files created.
3. Files modified.
4. Commands/checks run and their actual results.
5. Known issues or unfinished items.
6. Any decisions that require Haris's approval.

Then stop and wait for approval before proceeding to another phase.
