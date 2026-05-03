# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Queen of Peace Montessori (`artifacts/qop-montessori`)
- **Type**: react-vite, served at `/`
- **Purpose**: Premium marketing website for Queen of Peace Montessori Adolescent Program
- **Features**: Hero with photo placeholders, lead capture form, programs grid, tuition cards, testimonials, curriculum table, admissions steps, marquee quotes strip
- **Key files**: `src/pages/Home.tsx`, `src/index.css`
- **Colors**: Forest green (#2c4a2e), Gold (#b8933a), Parchment (#f5efe0), Terra cotta (#8b4a2b)
- **Fonts**: Cormorant Garamond, Cinzel, Crimson Pro (Google Fonts)
- **Placeholders**: Photo placeholders throughout (dashed gold border) ready to swap with real images

### API Server (`artifacts/api-server`)
- **Type**: Express 5 API server, served at `/api`
- **Purpose**: Backend API (currently minimal — health check only)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
