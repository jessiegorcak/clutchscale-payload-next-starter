# ClutchScale — Payload CMS 3 + Next.js + PostgreSQL Starter

Production agency starter with **Payload CMS 3 running natively inside Next.js (App Router)**, backed by **PostgreSQL** through the Drizzle-based Postgres adapter — pre-wired for **Master Brain V2** Client Builds health checks and Medic monitoring.

## What's Included
- **Payload Admin** at `/admin` (the admin view): content editing, media library, users/roles, drafts & versions, REST (`/api/*`) and GraphQL (`/api/graphql`)
- **Collections**: `leads` (sales pipeline with status + internal notes), `posts` (drafts, slugs, rich text, cover image), `media`, `users` (admin/editor roles); **Global**: `site-settings`
- **Leads / Contact Form** on the home page posting to `POST /api/leads/submit` (public create, validation, spam honeypot); reading leads requires an admin login (`GET /api/leads` → 403 anonymously)
- **Committed migrations** (`src/migrations`) applied automatically on production boot via `prodMigrations`; schema push in development
- **Master Brain Ops Endpoints**: `GET /api/health` (checks PostgreSQL) and `GET /api/stats` (lead telemetry)
- **Deploy configs**: `Dockerfile`, `docker-compose.yml` (app + Postgres), Vercel-compatible
- **GitHub Actions CI** (`.github/workflows/ci.yml`): `lint`, `typecheck`, `build` and a smoke test against Postgres
- **ClutchScale branding**: obsidian dark theme, lime `#C8FF2E` / teal `#14F1C9` accents, ClutchScale mark and favicon

## Quick Start
```bash
npm install
cp .env.example .env        # set DATABASE_URL and PAYLOAD_SECRET
npm run dev
```
Open http://localhost:3000, then http://localhost:3000/admin and create the first admin user.

## Scripts
| Script | Purpose |
| --- | --- |
| `npm run dev` | Next.js dev server (Payload admin included) |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` / `npm run typecheck` | ESLint / `tsc --noEmit` |
| `npm run generate:types` | Regenerate `src/payload-types.ts` after schema changes |
| `npm run migrate:create` | Create a migration after schema changes |
| `npm run payload -- migrate` | Run migrations manually |

## Deploying
**Railway**: create a service from this repo, add PostgreSQL, set `DATABASE_URL=${{Postgres.DATABASE_URL}}` and `PAYLOAD_SECRET`. Migrations run on boot.

**Vercel**: import the repo, attach a Postgres database (Neon), set `DATABASE_URL` and `PAYLOAD_SECRET`, and use a pooled connection string. Run `npm run payload -- migrate` once if you prefer not to rely on boot migrations.

**Docker**: `docker compose up --build`.

## Routes
| Route | Description |
| --- | --- |
| `/` | Landing page, latest posts, leads form |
| `/admin` | Payload CMS admin |
| `/api/leads/submit` | Public lead capture |
| `/api/leads` | Payload REST for leads (admin only for reads) |
| `/api/health` | Health check (`database: ready \| unconfigured \| error`) |
| `/api/stats` | Lead telemetry for Master Brain |
