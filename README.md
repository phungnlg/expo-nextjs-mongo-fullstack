# expo-nextjs-mongo-fullstack

POC: monorepo full-stack with Next.js (App Router) + MongoDB + Postgres + React Native (Expo) sharing a single TypeScript core.

Demonstrates the exact stack from the "Mid/Senior Full Stack Developer" job: React, Expo, MongoDB, SQL, TypeScript, Next.js, all wired up as one team would actually run them.

## Layout

```
expo-nextjs-mongo-fullstack/
├── apps/
│   ├── web/          Next.js 15 App Router + Server Actions + Mongo + Postgres
│   └── mobile/       Expo SDK 53 + Expo Router + Zustand
├── packages/
│   └── core/         Shared TS: schemas (zod), types, API client, validators
├── package.json      Workspaces
├── pnpm-workspace.yaml
└── tsconfig.base.json
```

## Stack

- Next.js 15 App Router (Server Components + Server Actions)
- MongoDB (notes, activity feed - flexible schema)
- Postgres via Prisma (users, accounts, transactions - relational)
- TypeScript strict, end to end
- Expo Router + Zustand on mobile
- API client + zod schemas shared via `packages/core`

## Why both DBs

The job mentions Mongo AND SQL. Real teams run both: Mongo for fast-changing doc data (feeds, notes, JSON-shape APIs), Postgres for things that need joins, transactions, and constraints (auth, billing, ledgers). This POC shows that split.

## Run

```bash
pnpm install
pnpm --filter web dev          # Next.js on :3000
pnpm --filter mobile start     # Expo
docker compose up -d           # Mongo + Postgres locally
```

## API surface

- `POST /api/auth/login` - Postgres + bcrypt + JWT
- `GET  /api/notes` - Mongo, current user's notes
- `POST /api/notes` - Mongo, validated via shared zod schema
- `GET  /api/feed` - Mongo aggregation across notes + activity

## Status

Scaffold + core endpoints + shared types. The mobile app talks to the same API as the web app and uses the same zod validators on form input.
