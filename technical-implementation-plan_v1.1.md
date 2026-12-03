# TECHNICAL IMPLEMENTATION PLAN
## Haris Vila – Personal Portfolio

**Version:** 1.1  
**Based on:** Portfolio PRD v1.1  
**Implementation agent:** OpenAI Codex  
**Development approach:** Incremental, phase-based implementation  
**Status:** Approved technical direction
**Last updated:** December 3, 2026

---

# 1. Technical Overview

Build a modern, responsive, single-page personal portfolio for Haris Vila.

The implementation must follow the approved PRD and this technical plan.

The primary objective is to create a visually distinctive, performant, accessible, and maintainable website.

The development process must be incremental. Complete and verify one development phase before moving to the next.

Do not attempt to implement the entire website in one operation.

## 1.1 Approved Technology Stack

| Technology | Responsibility |
|---|---|
| Next.js | Application framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Motion | Animations and transitions |
| Resend | Contact form email delivery |
| Lucide React | Icons |
| Vercel | Hosting and deployment |

Use stable, mutually compatible versions available when implementing the project.

Do not use experimental features unless explicitly approved.

## 1.2 Framework Configuration

- Use Next.js App Router.
- Use TypeScript strict mode.
- Use Tailwind CSS.
- Use the `src/` directory.
- Use Server Components by default.
- Use Client Components only where interactivity requires them.
- Keep dependencies minimal.

---

# 2. Project Architecture

Use the following initial project structure:

```text
haris-portfolio/
│
├── public/
│   ├── images/
│   │   ├── portrait/
│   │   └── projects/
│   ├── icons/
│   └── og/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── icon.png
│   │   └── robots.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Projects.tsx
│   │   │   └── Contact.tsx
│   │   │
│   │   ├── animations/
│   │   │   ├── HeroVisual.tsx
│   │   │   ├── Reveal.tsx
│   │   │   └── CustomCursor.tsx
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx
│   │       └── SectionHeading.tsx
│   │
│   ├── data/
│   │   ├── projects.ts
│   │   └── site.ts
│   │
│   ├── lib/
│   │   ├── resend.ts
│   │   └── validations.ts
│   │
│   └── types/
│       └── index.ts
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

This is the initial architectural proposal. Adjust it when necessary, but avoid unnecessary restructuring.

Do not create components simply to increase the number of files.

---

# 3. Design System Implementation

Create a centralized design system before building individual sections.

## 3.1 Color Tokens

The PRD v1.1 refines the visual direction toward a dark charcoal/gray palette rather than an almost-black interface. Treat the following as proposed starting tokens; validate them in the browser and tune only within the approved direction during visual refinement.

```css
--color-background: #101216;
--color-background-secondary: #191D24;
--color-surface: #252B35;

--color-text-primary: #FFFFFF;
--color-text-secondary: #9297A1;

--color-accent: #548BFF;
```

Use these values consistently as the initial palette.

Do not introduce additional accent colors without approval. The electric-blue accent should remain selective, not become a dominant background color.

## 3.2 Typography

Headings:
- Space Grotesk

Body and UI:
- Geist Sans

Load fonts using the appropriate Next.js font optimization functionality.

Define consistent typography scales for:
- Hero heading.
- Section headings.
- Body text.
- Supporting descriptions.
- Navigation.
- Labels.

Use responsive font sizing where appropriate.

## 3.3 Layout

Establish:
- A consistent maximum content width.
- Responsive horizontal page padding.
- A consistent spacing scale.
- Reusable section spacing.
- Consistent border radius values.

Avoid arbitrary spacing values throughout the codebase.

---

# 4. Content Architecture

Separate website content from presentation.

The project data should be maintained in:

`src/data/projects.ts`

Use a typed project structure.

Example:

```ts
export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  image: string;
  url: string;
};

export const projects: Project[] = [
  {
    id: "vert-design",
    title: "Vert Design",
    description: "A modern fashion e-commerce website.",
    category: "E-commerce",
    technologies: ["Webflow", "CMS"],
    image: "/images/projects/vert-design.webp",
    url: "https://vertdesign.webflow.io/",
  },
];
```

The example is illustrative. Verify all content and image paths before implementation.

The Projects component must render project entries dynamically from this data.

Adding or removing projects should not require changing the component implementation.

Keep contact information in a separate configuration file.

Use placeholders until actual contact details are provided.

---

# 5. Implementation Phases

## PHASE 1 — Existing Project Audit and Setup Completion

### Objective

Audit the already initialized Next.js project and complete any missing configuration. Do not recreate the application or overwrite working setup.

### Current project state

The project has already been created with:
- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- `src/` directory.
- ESLint.
- Import alias `@/*`.
- `AGENTS.md` generated by create-next-app.

The following packages have also been installed:
- `motion`
- `lucide-react`
- `zod`
- `resend`

The development environment and GitHub repository have been created. Verify the actual state before making changes.

### Tasks

1. Inspect the existing project files and `package.json`.
2. Verify the current Next.js, TypeScript, and Tailwind configuration.
3. Verify that the installed dependencies are present and compatible; do not reinstall or duplicate them unnecessarily.
4. Configure Space Grotesk and Geist Sans using the appropriate Next.js font optimization functionality.
5. Review and adjust the existing project directory structure only where needed.
6. Configure global CSS and initial design tokens based on PRD v1.1.
7. Create or review `.env.example` for the future Resend integration; do not add real credentials.
8. Review `.gitignore` and confirm `.env.local` and other secrets are excluded.
9. Review `AGENTS.md` and align it with the project rules in this plan.
10. Verify the development server, TypeScript checks, linting, and production build.

Do not create page sections or begin Phase 2 during this phase.

### Requirements

- The project must run locally.
- No unnecessary dependencies.
- No TypeScript errors.
- No console errors.
- Clean initial architecture.

### Verification

Run:
- Development server.
- TypeScript checks.
- Production build.

Do not proceed until initialization is successful.

---

## PHASE 2 — Static Website Structure

### Objective

Build the complete page structure before introducing complex animations.

### Hero-specific design requirements

- Make “HARIS VILA” the dominant typographic element and main focal point of the Hero text column.
- Do not use “Hey, I'm Haris Vila.” as the large main heading.
- Keep supporting copy concise: “Designing and developing websites for ambitious brands.”
- Retain the “WEB DEVELOPER” label and “Explore My Work” CTA.
- Preserve the two-column desktop composition, with the creative visual on the right.
- On mobile, place the name and supporting content before the visual.
- Avoid long introductory paragraphs or excessive copy in the Hero.

### Implementation order

1. Navigation.
2. Hero.
3. About.
4. Projects.
5. Contact.
6. Footer.

### Requirements

All sections must follow the approved PRD.

At this stage, prioritize:
- Correct layout.
- Typography.
- Colors.
- Spacing.
- Content hierarchy.
- Responsive foundations.

Use placeholder images only when necessary.

Do not invent project screenshots or personal information.

### Verification

Review the complete page on desktop and mobile.

Confirm that every section exists and the navigation targets work.

---

## PHASE 3 — Visual Refinement

### Objective

Achieve the approved visual quality.

### Tasks

- Refine typography.
- Adjust section spacing.
- Refine navigation alignment.
- Improve button appearance.
- Refine project presentation.
- Implement consistent image framing.
- Fine-tune background variations.
- Refine About section portrait layout.
- Ensure visual consistency across sections.

### Project presentation

Use Annie Bombanie as a directional reference for the About/Skills and Projects presentation, without copying its design.

Projects must appear vertically, one below another.

Each project should include:
- Large image preview.
- Project title.
- Short description.
- Technologies.
- External link.

Project images should use optimized image assets.

Clicking a project preview should open its external website in a new tab.

Use appropriate link security attributes.

### Verification

Compare the implementation against the approved design direction.

Do not add visual elements just because they are easy to implement.

---

## PHASE 4 — Animations and Interactions

### Objective

Add subtle, high-quality interactions.

Use the installed `motion` package (Motion for React) for animation behavior. Do not add the legacy `framer-motion` package unless a specific compatibility reason is identified and approved.

### Hero visual

Build the abstract animated visual for the right side of the Hero section.

Use Josh Comeau as directional inspiration for the creative hero presentation, visual personality, and quality of interactions/animations. Keep this portfolio's overall page more concise and avoid excessive explanatory text in the middle sections. Use the existing portfolio only as a content reference. Do not copy any reference site directly.

Requirements:
- Abstract 3D-inspired appearance.
- Dark and electric blue tones.
- Slow rotation.
- Gentle floating.
- Subtle lighting.
- Smooth movement.
- No excessive visual effects.

First evaluate whether CSS and lightweight techniques are sufficient.

Only introduce Three.js or React Three Fiber if a genuine 3D implementation is necessary and approved.

### Scroll reveals

Implement:
- Fade-in transitions.
- Slight vertical movement.
- Smooth entrance.
- Appropriate timing.

Avoid repeating overly obvious animations.

### Hover effects

Implement subtle hover states for:
- Navigation links.
- Buttons.
- Project previews.
- Social links.

### Custom cursor

Implement an optional desktop-only custom cursor.

Requirements:
- Small blue dot.
- Smooth trailing ring.
- Appropriate hover states.
- No interference with interaction.
- Disabled on touch devices.
- Normal cursor remains available where needed.

### Accessibility

Respect `prefers-reduced-motion`.

Disable or simplify nonessential animations when reduced motion is requested.

### Verification

Test animations on desktop and mobile.

Ensure animations do not negatively affect scrolling, interaction, or performance.

---

## PHASE 5 — Contact Form and Functionality

### Objective

Implement actual contact form delivery.

Use Resend.

### 5.1 Contact Form Fields

Required:
- Name.
- Email.
- Message.

### 5.2 Client-side behavior

- Validate required fields.
- Validate email format.
- Display loading state.
- Prevent duplicate submissions.
- Display success feedback.
- Display understandable error feedback.

### 5.3 Server-side behavior

Create:

`src/app/api/contact/route.ts`

The endpoint must:
- Accept POST requests only.
- Validate incoming data on the server.
- Reject invalid submissions.
- Sanitize content appropriately.
- Use Resend to send the message.
- Return appropriate HTTP status codes.
- Avoid exposing internal errors or secrets.

Use Zod for request validation.

### 5.4 Resend Configuration

Create environment variables:

```env
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

Never expose the Resend API key to the browser.

Do not hardcode credentials.

Use server-side environment variables only.

The sender address must use a domain verified with Resend before production email delivery.

The recipient can be Haris's Gmail address.

### 5.5 Basic Spam Protection

Implement a simple honeypot field.

Add basic request protection and sensible rate limiting before production.

Do not introduce a complex authentication or anti-spam system.

### 5.6 Email Content

The notification email should contain:
- Sender name.
- Sender email.
- Message.
- Submission timestamp.

Treat submitted content as untrusted input.

Do not render submitted HTML directly.

### 5.7 Verification

Test:
- Valid submission.
- Missing name.
- Invalid email.
- Empty message.
- Failed email delivery.
- Loading state.
- Successful submission.

Do not claim that the form works until an actual delivery test succeeds.

---

## PHASE 6 — Responsive Design and Accessibility

### Objective

Ensure the website works consistently across supported devices.

### Desktop

- Horizontal navigation.
- Two-column Hero.
- About image and text side by side.
- Large project previews.

### Tablet

- Adapted spacing.
- Appropriate typography.
- Adjusted layouts.
- Usable navigation.

### Mobile

- Hamburger navigation.
- Vertical Hero layout.
- Simplified Hero visual.
- About image above text.
- Full-width project previews.
- Proper button sizing.
- No horizontal overflow.

### Accessibility checks

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Accessible form labels.
- Image alt text.
- Sufficient contrast.
- Reduced-motion support.

### Verification

Test at representative widths:
- 1440px.
- 1024px.
- 768px.
- 390px.
- 360px.

These are test targets, not the only supported dimensions.

---

## PHASE 7 — SEO, Performance and Deployment

### SEO

Implement:
- Page title.
- Meta description.
- Open Graph metadata.
- Semantic headings.
- Image alt text.
- Favicon.
- Robots configuration.
- Sitemap.
- Canonical URL once the final domain is available.

### Performance

- Use Next.js image optimization where appropriate.
- Optimize project images.
- Lazy-load below-the-fold media.
- Avoid unnecessary client-side JavaScript.
- Minimize layout shifts.
- Avoid oversized animation assets.
- Keep dependencies lightweight.

### Deployment

Use Vercel.

Tasks:
1. Connect Git repository.
2. Configure production environment variables.
3. Deploy preview version.
4. Test production contact form.
5. Test navigation and external links.
6. Verify responsive behavior.
7. Deploy production version.

The final domain will be configured later.

---

# 6. Development Workflow and Codex Rules

These rules apply throughout the project.

## 6.1 Work Incrementally

Implement only the current approved phase.

Do not automatically start the next phase.

## 6.2 Analyze Before Editing

Before making significant changes:
- Inspect existing project files.
- Understand the current architecture.
- Identify affected components.
- Explain the proposed implementation briefly.

## 6.3 Avoid Unnecessary Changes

Do not:
- Rewrite unrelated components.
- Replace the approved stack.
- Introduce unnecessary dependencies.
- Invent content.
- Change the design direction independently.
- Add backend features that are not required.

## 6.4 Report Completion

After each phase, report:
- Files created.
- Files modified.
- Functionality implemented.
- Tests performed.
- Build status.
- Known issues.
- Any decisions requiring approval.

## 6.5 Stop When Blocked

If required information is missing, ask for clarification.

Do not invent:
- Contact details.
- API credentials.
- Project screenshots.
- Social profile URLs.
- Production domain.
- Client results.

Use clearly identified placeholders where appropriate.

---

# 7. Git and Version Control

Use Git from the beginning.

Recommended commit checkpoints:

- `chore: initialize portfolio project`
- `feat: add design system and layout`
- `feat: implement portfolio sections`
- `style: refine visual presentation`
- `feat: add animations and interactions`
- `feat: implement contact form`
- `feat: complete responsive behavior`
- `chore: optimize and prepare deployment`

Commit after each successfully reviewed phase.

Do not commit API keys or `.env.local`.

---

# 8. Final Definition of Done

The implementation is complete when:

- All PRD sections are implemented.
- The approved design direction is preserved, including the dominant-name Hero composition and charcoal/dark-gray palette from PRD v1.1.
- All navigation links work.
- The Hero CTA scrolls to Projects.
- About information is accurate.
- Project content is data-driven.
- Project links open correctly.
- Contact form delivers real emails through Resend.
- No credentials are exposed.
- Mobile navigation works.
- Responsive layouts work.
- Animations are accessible and performant.
- SEO metadata is configured.
- No broken links or missing assets remain.
- No critical console errors remain.
- TypeScript checks pass.
- Production build succeeds.
- Production deployment works.

---

# 9. Final Instructions to Codex

Treat the PRD as the source of truth for product requirements.

Treat this document as the source of truth for technical implementation.

If a technical decision conflicts with the PRD, stop and ask for clarification.

Do not implement all phases at once.

Start with Phase 1 only. The Next.js application is already initialized, so Phase 1 means auditing and completing the existing setup—not running create-next-app again.

Prioritize quality, maintainability, performance, and fidelity to the approved design.

The goal is not simply to generate a working website.

The goal is to build a polished personal portfolio that represents Haris Vila professionally and can evolve as his development skills and project experience grow.