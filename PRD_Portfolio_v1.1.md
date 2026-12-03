# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Haris Vila – Personal Developer Portfolio

**Version:** 1.1  
**Project type:** Personal Portfolio Website  
**Primary language:** English  
**Status:** Planning / Pre-development
**Last updated:** December 3, 2026

---

# 1. Project Overview

## 1.1 Project Description

The goal is to create a modern, minimalist, elegant, and visually distinctive personal portfolio website for Haris Vila, a Web Developer.

The website will serve as a professional online presence, showcasing skills, experience, selected projects, and services.

Its primary purpose is to attract potential clients, establish credibility, and generate inquiries for freelance projects.

The website should communicate professionalism, creativity, attention to detail, and technical competence.

## 1.2 Primary Goals

- Establish a strong personal brand.
- Present professional skills and experience.
- Showcase selected web development projects.
- Attract small businesses, startups, and growing brands.
- Generate new project inquiries.
- Demonstrate both design awareness and development capabilities.

## 1.3 Target Audience

The website is intended for:

- Small businesses.
- Startups.
- Growing brands.
- Entrepreneurs.
- Companies looking for modern websites or custom web applications.

The primary audience includes both local and international clients.

---

# 2. Personal Brand and Positioning

## 2.1 Professional Title

**Web Developer**

## 2.2 Hero Tagline

"Designing and developing websites for ambitious brands."

## 2.3 Professional Background

Haris Vila is a Web Developer with approximately 2–3 years of experience.

His skills include:

- Webflow
- Figma
- HTML
- CSS
- JavaScript
- Responsive Design
- CMS
- Animations

## 2.4 Target Positioning

The portfolio should position Haris as a developer who combines design understanding with technical implementation.

The focus should be on creating clean, modern, responsive, and user-friendly digital experiences.

## 2.5 Working Approach

"Clean, modern and user-friendly websites that help businesses grow."

---

# 3. Design Direction

## 3.1 General Visual Style

The overall design direction should be:

- Minimalist.
- Elegant.
- Modern.
- Creative.
- Professional.
- Visually balanced.
- Dark-themed, but not excessively black.

The visual identity should feel polished and distinctive rather than like a generic portfolio template. Use depth through carefully layered dark-gray surfaces, restrained contrast, typography, spacing, and purposeful motion.

The website should avoid excessive decoration, unnecessary gradients, overloaded layouts, and generic template-like design.

Every visual element should have a clear purpose.

## 3.2 Color Palette

The previous near-black palette is being refined toward a softer charcoal/dark-gray direction. The following values are the proposed starting palette and should be checked in the browser during visual refinement before being treated as final design tokens.

| Element | Proposed color |
|---|---|
| Primary background | #101216 |
| Secondary / section background | #191D24 |
| Elevated surface / details | #252B35 |
| Primary text | #FFFFFF |
| Secondary text | #9297A1 |
| Accent color | #548BFF |

Electric blue (#548BFF) should be used selectively for:

- Interactive elements.
- Hover states.
- Small visual details.
- Links and buttons.
- Animation highlights.

Avoid excessive use of the accent color.

## 3.3 Typography

Use two complementary typefaces:

**Headings:** Space Grotesk  
**Body and UI:** Geist Sans

Typography should feel clean, contemporary, and easy to read.

Use a clear hierarchy between headings, descriptions, labels, and supporting information.

## 3.4 Layout and Spacing

- Generous whitespace.
- Consistent spacing system.
- Carefully aligned elements.
- Rounded corners on project previews and selected UI components.
- Consistent maximum content width.
- Clear separation between page sections.

The website should feel spacious without wasting screen space.

---

# 4. Website Structure

The website will initially be a single-page portfolio.

Main sections:

1. Navigation
2. Hero
3. About
4. Projects
5. Contact
6. Footer

Navigation links should scroll smoothly to the corresponding sections.

---

# 5. Navigation

## 5.1 Layout

Use a traditional horizontal navigation layout.

- Logo/name on the left: HARIS VILA.
- Navigation links on the right.
- Balanced spacing between the logo and navigation items.
- Transparent or visually subtle background.
- No floating pill navigation.

## 5.2 Navigation Items

- Home
- About
- Projects
- Contact

## 5.3 Interactions

- Smooth hover transitions.
- Electric blue hover accent.
- Subtle underline or equivalent hover indicator.
- Smooth scrolling to page sections.
- Active section indication where appropriate.

## 5.4 Scroll Behavior

The navigation should remain accessible while scrolling.

Its background may become slightly darker or more opaque after scrolling to preserve readability.

## 5.5 Mobile Navigation

On smaller screens:

- Replace horizontal links with a hamburger menu.
- Display a clean mobile navigation panel.
- Ensure all links are easily accessible.
- Close the menu after selecting a section.

---

# 6. Hero Section

## 6.1 Purpose

Introduce Haris immediately and communicate his professional identity.

The hero section should create a strong first impression without feeling overloaded.

## 6.2 Layout

Desktop layout:

- Two-column composition.
- Hero identity and supporting content on the left.
- Creative animated visual on the right.
- The name should be the dominant typographic element and the main focal point of the text column.

Mobile layout:

- Vertical composition.
- Name and supporting content first.
- Visual underneath.
- Proper spacing and typography scaling.
- Keep the name visually prominent without causing awkward line breaks or horizontal overflow.

## 6.3 Hero Content

Small introductory label:

WEB DEVELOPER

Main visual heading:

"HARIS VILA"

The name should be presented as the dominant visual element. Do not use the conventional large introductory sentence "Hey, I'm Haris Vila." as the main heading.

Supporting tagline:

"Designing and developing websites for ambitious brands."

Primary CTA:

"Explore My Work"

The CTA should scroll to the Projects section.

Keep the hero copy concise. The first screen should prioritize the name, professional role, tagline, CTA, and animated visual rather than a long introduction or paragraph.

## 6.4 Hero Animation

Create a distinctive abstract 3D-inspired visual.

Visual direction:

- Abstract geometric or fluid 3D object.
- Dark metallic and electric blue elements.
- Subtle lighting.
- Slow rotation.
- Gentle floating movement.
- Smooth continuous animation.

The animation should complement the content rather than compete with it.

Avoid generic spinning shapes and excessive visual effects.

The visual should feel custom-designed and consistent with the overall brand.

## 6.5 Design References

Use the following references as directional inspiration, not as designs to copy:

- Josh Comeau — https://www.joshwcomeau.com/
  - Reference for the creative hero presentation, visual personality, colors/illustrations, and interaction/animation quality.
  - Keep the overall page more concise; avoid placing too much explanatory text in the middle of the page.

- Annie Bombanie — https://anniebombanie.com/
  - Reference for the presentation of the About/Skills content and the Projects section.

- Existing portfolio — https://portfolio-harris.webflow.io/
  - Use as a reference for existing personal content and background information, not as a visual constraint for the new design.

The final design should combine these directions into a coherent identity of its own.

## 6.6 Performance Requirements

- Avoid unnecessary heavy animation libraries.
- Keep animations smooth.
- Avoid blocking the initial page render.
- Respect the user's prefers-reduced-motion setting.
- Provide a simplified mobile experience if necessary.

---

# 7. About Section

## 7.1 Purpose

Introduce Haris professionally and provide visitors with a quick understanding of his background and capabilities.

## 7.2 Layout

Desktop:

- Professional portrait on the left.
- Text content on the right.

The portrait should be moderate in size and should not dominate the section.

Mobile:

- Portrait above the text.
- Full-width content.
- Comfortable spacing.

## 7.3 About Content

Suggested copy:

"I'm a Web Developer with 2–3 years of experience creating clean, modern, and user-friendly websites.

With skills in Webflow, Figma, HTML, CSS, and JavaScript, I combine design and development to build responsive websites that look great and work seamlessly across all devices.

I enjoy working with small businesses, startups, and growing brands, helping them establish a strong online presence through thoughtful design and reliable development.

My approach: Keep it clean, keep it functional, and make every detail count."

## 7.4 Professional Portrait

Use the professional portrait provided by Haris.

Requirements:

- Moderate image size.
- Clean presentation.
- Rounded corners or subtle framing.
- Good image quality.
- Proper responsive scaling.

Do not make the portrait excessively large.

## 7.5 Skills

Display skills in a clean and organized format.

Skills:

- Webflow
- Figma
- HTML
- CSS
- JavaScript
- Responsive Design
- CMS
- Animations

Avoid excessive progress bars or arbitrary skill percentages.

---

# 8. Projects Section

## 8.1 Purpose

Showcase selected projects and demonstrate practical development capabilities.

This section is one of the most important parts of the portfolio.

## 8.2 Layout

Display projects vertically, one below another.

Each project should receive significant visual space.

Avoid a traditional small-card grid.

## 8.3 Project Presentation

Each project should include:

- Large website screenshot or preview.
- Project name.
- Short description.
- Technologies used.
- Optional project category.

## 8.4 Visual Requirements

- Large project previews.
- Rounded corners.
- High-quality screenshots.
- Subtle hover zoom.
- Smooth hover transitions.
- Consistent spacing between projects.

## 8.5 Project Interaction

The project image should be clickable.

Clicking the image should open the actual project website in a new browser tab.

The project preview should not lead to a separate case-study page.

## 8.6 Initial Projects

Three existing Webflow projects are available:

**Project 1: Portfolio Website**

https://example-of-portfolio.webflow.io/

**Project 2: CMS Website**

https://cms-site0.webflow.io/

**Project 3: Vert Design**

https://vertdesign.webflow.io/

These projects were independently created by Haris while learning and developing Webflow skills.

They can be used temporarily.

## 8.7 Future Projects

The long-term objective is to replace or supplement the initial Webflow projects with more advanced projects developed using modern web technologies and AI-assisted development workflows.

Potential future projects include:

- Belvedere Gym website.
- A functional SaaS application.
- A modern website for a real or realistic business.

Only completed projects should be presented as finished work.

Do not invent client relationships, business results, or project outcomes.

The section should initially support 3–4 featured projects.

---

# 9. Contact Section

## 9.1 Purpose

Encourage visitors to contact Haris regarding potential projects and collaborations.

## 9.2 Main Heading

"Let's work together."

Supporting text:

"Have a project in mind? I'd love to hear about it."

## 9.3 Contact Form

Keep the form simple.

Required fields:

1. Name
2. Email
3. Message

Submit button:

"Send Message"

## 9.4 Form Behavior

- Validate required fields.
- Validate email format.
- Display a loading state while submitting.
- Display a clear success message.
- Display an understandable error message if submission fails.
- Prevent accidental duplicate submissions.

The form must actually deliver messages to the configured email address.

Do not implement a decorative form that only displays a success message without sending anything.

The email provider or form delivery service will be selected before implementation.

## 9.5 Direct Contact Methods

Display:

- Email (existing Gmail address initially).
- WhatsApp.
- LinkedIn.

Actual contact details and URLs will be supplied before launch.

Use placeholders during development rather than inventing contact information.

## 9.6 Pricing Information

Do not display fixed prices.

Suggested copy:

"Every project is different. Pricing depends on the scope, complexity, and specific requirements. After a short discussion, I'll provide a tailored quote for your project."

---

# 10. Footer

## 10.1 Main Phrase

"Designed with purpose. Built with passion."

## 10.2 Footer Content

Include:

- Personal phrase.
- LinkedIn.
- GitHub.
- Instagram.
- Email.
- Copyright information.

## 10.3 Copyright

Suggested format:

"© 2026 Haris Vila. All rights reserved."

The year should update automatically.

---

# 11. Animation and Interaction System

Animations should make the website feel polished and modern.

They must remain subtle and purposeful.

## 11.1 Scroll Animations

- Sections fade in when entering the viewport.
- Slight vertical movement.
- Smooth transitions.
- Avoid excessive delays.

## 11.2 Hover Effects

Apply subtle hover effects to:

- Navigation links.
- Buttons.
- Project previews.
- Social links.
- Interactive elements.

## 11.3 Custom Cursor

Optional desktop-only custom cursor:

- Small electric blue dot.
- Smooth trailing ring.
- Subtle movement.
- Appropriate hover feedback.

Requirements:

- Disabled on touch devices.
- Must not interfere with clicking.
- Must not hide the normal cursor in a way that harms usability.
- Respect accessibility preferences.

## 11.4 Motion Preferences

The website must support prefers-reduced-motion.

Users who prefer reduced motion should receive a simplified experience.

---

# 12. Responsive Design

The website must work correctly across:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

## 12.1 Desktop

- Two-column hero.
- Horizontal navigation.
- Large project previews.
- About section with image and text side by side.

## 12.2 Tablet

- Adjusted spacing.
- Appropriate font scaling.
- Adapted project previews.
- Navigation must remain usable.

## 12.3 Mobile

- Hamburger navigation.
- Vertical hero layout.
- Smaller animated visual.
- About portrait above text.
- Full-width project previews.
- Properly sized buttons.
- No horizontal overflow.

Mobile responsiveness is a core requirement, not a final optional adjustment.

---

# 13. Technical Direction

The following stack is proposed and should be confirmed before implementation.

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Motion | Animations and interaction effects |
| Lucide | Icons |
| Vercel | Deployment |

## 13.1 Architecture

Initially, this should be a lightweight single-page website.

Avoid unnecessary complexity.

No database, authentication system, or backend application is required for the initial portfolio.

The contact form may use a dedicated form delivery service or a small server-side endpoint.

## 13.2 Maintainability

- Reusable components.
- Clean project structure.
- Consistent styling.
- Reusable design tokens.
- Clear separation of content and presentation.
- Easy replacement of project data and images.

## 13.3 SEO

Implement:

- Page title.
- Meta description.
- Open Graph metadata.
- Semantic HTML.
- Descriptive image alt text.
- Appropriate heading hierarchy.
- Sitemap.
- Robots.txt.
- Favicon.

## 13.4 Performance

- Optimize images.
- Avoid unnecessarily large dependencies.
- Lazy-load below-the-fold images.
- Minimize layout shifts.
- Avoid blocking animations.
- Aim for strong Lighthouse performance.

---

# 14. Accessibility

The website should follow good accessibility practices.

Requirements:

- Semantic HTML.
- Keyboard-accessible navigation.
- Visible focus states.
- Sufficient color contrast.
- Descriptive links.
- Proper form labels.
- Image alt text.
- Reduced-motion support.

---

# 15. Content and Localization

The initial website will be English-only.

No Bosnian translation is required for version 1.0.

All visible text should use natural, professional English.

The content should be easy to update without changing the overall layout.

---

# 16. Development Strategy

The website must be developed incrementally.

Do not ask an AI coding agent to build the entire website in one step.

Recommended implementation phases:

**Phase 1 – Project Setup**
- Review the existing Next.js project setup and complete any required configuration (the project has already been initialized).
- Configure TypeScript.
- Configure Tailwind CSS.
- Establish project structure.
- Add typography and color tokens.

**Phase 2 – Static Layout**
- Build navigation.
- Build Hero.
- Build About.
- Build Projects.
- Build Contact.
- Build Footer.

**Phase 3 – Visual Refinement**
- Fine-tune typography.
- Implement spacing.
- Add colors and backgrounds.
- Refine project previews.
- Ensure visual consistency.

**Phase 4 – Animations**
- Hero animation.
- Scroll reveals.
- Hover interactions.
- Optional custom cursor.

**Phase 5 – Functionality**
- Navigation scrolling.
- Mobile menu.
- Project links.
- Contact form.
- Form validation and delivery.

**Phase 6 – Responsive and Accessibility**
- Test desktop.
- Test tablet.
- Test mobile.
- Test keyboard navigation.
- Test reduced-motion behavior.

**Phase 7 – Optimization and Deployment**
- SEO.
- Image optimization.
- Performance checks.
- Production build.
- Vercel deployment.
- Final quality assurance.

---

# 17. Acceptance Criteria

The project is considered complete when:

1. All six main page components are implemented.
2. The website matches the approved visual direction, including the dominant-name Hero composition and the refined dark charcoal palette.
3. Navigation links work correctly.
4. The Hero CTA scrolls to Projects.
5. The About section displays the correct portrait and professional information.
6. Projects are displayed vertically with large previews.
7. Project images open the correct external websites.
8. Contact form validation works.
9. Contact form submissions are actually delivered.
10. Email, WhatsApp, and social links work.
11. Mobile navigation functions correctly.
12. The website is responsive across supported screen sizes.
13. Animations are smooth and do not negatively affect usability.
14. Reduced-motion preferences are respected.
15. No broken links or missing images remain.
16. No horizontal overflow exists on mobile.
17. SEO metadata is configured.
18. Production build completes successfully.
19. The deployed website works correctly.

---

# 18. Out of Scope for Version 1.0

The following features are intentionally excluded:

- User authentication.
- Admin dashboard.
- Database.
- Blog or CMS.
- Client portal.
- Payment processing.
- Fixed service pricing.
- Multiple languages.
- Dedicated case-study pages.

These features can be considered in future versions if needed.

---

# 19. Final Product Vision

The final result should be a distinctive personal portfolio that communicates the identity of a modern Web Developer. The Hero should make “HARIS VILA” the dominant visual element, supported by concise copy and a creative visual.

It should combine minimalist design, thoughtful typography, subtle animations, strong project presentation, and a simple contact experience.

The website should feel professionally designed rather than like a generic AI-generated template.

The most important priorities are:

1. Visual quality.
2. Clear professional positioning.
3. Strong project presentation.
4. Responsive behavior.
5. Real functionality.
6. Performance and maintainability.

**The guiding principle: Build something simple, memorable, and genuinely useful — without adding complexity just for the sake of it.**