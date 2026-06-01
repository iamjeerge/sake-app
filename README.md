# sake

TypeScript monorepo — Next.js + Clerk auth + PostgreSQL (Drizzle ORM).

## Stack

- **Web**: Next.js 15 (App Router) + Clerk auth + Tailwind CSS
- **Database**: PostgreSQL 16 + Drizzle ORM (`packages/db`)
- **API**: Fastify REST service (`apps/api`) — for non-Next routes

## Prerequisites

- Node.js >= 20
- pnpm >= 9
- Docker (for staging / local Postgres)

## Setup

```bash
# Install dependencies
pnpm install

# Copy env file and fill in values
cp .env.example .env.local

# Start everything in dev mode
pnpm dev
```

- Web: http://localhost:3000 (Next.js)
- API: http://localhost:3001 (Fastify)

## Environment variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | Postgres connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | `/sign-in` |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | `/sign-up` |

## Structure

```
apps/
  web/        Next.js frontend + API routes
  api/        Fastify REST API service
packages/
  db/         Drizzle ORM schema + client
```

## Staging deploy

One command — builds all services and starts them via Docker Compose:

```bash
docker compose up --build
```

- Web: http://localhost:3000
- Postgres: localhost:5432

To tear down:

```bash
docker compose down -v
```

## CI

GitHub Actions runs on every PR and push to `main`:

- ESLint
- Prettier format check
- TypeScript typecheck
- Vitest unit tests
- Staging smoke test (main branch only)

## Tests

```bash
pnpm test
```

## Lint & format

```bash
pnpm lint
pnpm format
```

## Database

```bash
# Generate migration from schema
pnpm --filter @sake/db db:generate

# Push schema to dev DB
pnpm --filter @sake/db db:push
```
