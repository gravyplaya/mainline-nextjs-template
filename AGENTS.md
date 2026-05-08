# AGENTS.md - Mainline Next.js Template

This file provides guidance for AI coding agents working in this repository.

---

## Project Overview

A modern Next.js template built with shadcn/ui, Tailwind CSS 4, and React 19. Uses the App Router pattern with server components by default and client components where interactivity is needed.

---

## Build, Lint, and Test Commands

```bash
pnpm dev          # Start dev server with Turbopack (port 3000)
pnpm build        # Production build
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm format       # Format all files with Prettier
```

**No test framework is currently configured.** If tests are needed, consider adding Vitest or Jest with React Testing Library.

---

## Package Manager

- **Always use `pnpm`** for all Node.js operations (v10.18.0+)
- Use `pnpm add <pkg>` for runtime dependencies
- Use `pnpm add -D <pkg>` for dev dependencies

---

## Code Style Guidelines

### Prettier Configuration

- **Trailing commas**: Always (`all`)
- **Tab width**: 2 spaces
- **Semicolons**: Required
- **Quotes**: Double quotes
- **Print width**: 80 characters (globals.css: 180)
- **Tailwind plugin**: Enabled - class sorting is automatic

### Import Order (ESLint enforced)

Imports are automatically ordered and grouped with a blank line between groups:

1. **Built-in/External** (React, Next.js, npm packages) - alphabetized
2. **Internal** (`@/*` aliases) - alphabetized

```tsx
import * as React from "react";

import { motion } from "motion/react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
```

Use `@/*` path alias for all internal imports (maps to `./src/*`).

### TypeScript

- **Strict mode** is enabled
- Use `type` for type-only imports: `import type { Metadata } from "next";`
- Use Zod schemas for runtime validation and type inference: `type Schema = z.infer<typeof formSchema>;`

### Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Components | PascalCase | `Hero`, `ContactForm` |
| Functions | camelCase | `handleSubmit` |
| Constants | camelCase | `formSchema` |
| Files | kebab-case | `contact-form.tsx`, `safe-action.ts` |
| Server actions | camelCase | `serverAction` |

### React Components

- **Server Components by default** (no `"use client"` directive)
- **Client Components** only when needed: event handlers, hooks, browser APIs, animations

```tsx
// Server Component (default)
export const Hero = () => {
  return <section>...</section>;
};

// Client Component (explicit)
"use client";
export function ContactForm() {
  const form = useForm();
  return <form>...</form>;
}
```

- Use named exports: `export function` or `export const`
- Use `asChild` pattern with Radix primitives for composition

### Styling

- **Tailwind CSS 4** with custom CSS variables for theming
- Use `cn()` utility for conditional class merging: `className={cn("base", condition && "conditional")}`
- Use `class-variance-authority` (cva) for component variants
- Theme colors use CSS variables: `bg-primary`, `text-muted-foreground`, etc.

### Forms and Validation

- Use **React Hook Form** with **Zod** resolver
- Define schemas in `src/lib/form-schema.ts`
- Use shadcn/ui Form components: `Form`, `FormField`, `FormItem`, etc.

### Server Actions

- Use **next-safe-action** for type-safe server actions
- Define action client in `src/actions/safe-action.ts`
- Server actions go in `src/actions/`
- Always use `"use server"` directive at the top of server action files

```tsx
"use server";
import { actionClient } from "./safe-action";

export const myAction = actionClient
  .inputSchema(mySchema)
  .action(async ({ parsedInput }) => {
    return { success: true };
  });
```

### Error Handling

- Use `ActionResponse` interface for action responses
- Handle errors in client components with `onError` callbacks
- Use Zod for validation error messages

### Comments

- Use `// TODO:` for future work
- Use `// eslint-disable-next-line` with justification when needed
- Keep comments minimal - prefer self-documenting code

---

## Project Structure

```
src/
├── actions/          # Server actions (safe-action)
├── app/              # Next.js App Router pages
├── components/
│   ├── blocks/       # Page sections (Hero, Features, etc.)
│   └── ui/           # shadcn/ui components
├── lib/              # Utilities, schemas, helpers
└── styles/           # Global CSS
```

---

## Key Dependencies

- **Next.js 16** - App Router
- **React 19** - Latest React features
- **Tailwind CSS 4** - Styling
- **shadcn/ui** - UI components (Radix primitives)
- **Zod** - Schema validation
- **React Hook Form** - Form handling
- **next-safe-action** - Type-safe server actions
- **Motion** - Animations (Framer Motion)
- **Lucide React** - Icons

---

## Before Committing

1. Run `pnpm lint` and fix any errors
2. Run `pnpm format` to ensure consistent formatting
3. Run `pnpm build` to verify no TypeScript errors
