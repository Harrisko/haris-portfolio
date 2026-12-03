# Haris Vila Portfolio

A single-page personal portfolio for Haris Vila, built with Next.js App Router, TypeScript, and Tailwind CSS. The project follows the product requirements in `PRD_Portfolio_v1.1.md` and the implementation workflow in `technical-implementation-plan_v1.1.md`.

## Getting started

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Available commands

```bash
npm run dev    # Start the development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm run start  # Serve the production build
npm exec -- tsc --noEmit  # Validate TypeScript without emitting files
```

## Environment variables

Copy `.env.example` to `.env.local` when configuring the future contact form integration. Keep real credentials in `.env.local`; it is ignored by Git. The example file contains variable names only.

## Development workflow

Implement the project one approved phase at a time. Read `AGENTS.md`, the PRD, and the technical implementation plan before making changes. Phase 1 covers project setup; do not begin page sections until Phase 1 has been reviewed and Phase 2 is approved.
