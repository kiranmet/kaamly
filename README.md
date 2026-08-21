# Kaamly

India-first service marketplace (lead generation). Customers post requirements; professionals unlock leads with credits.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- PostgreSQL + Prisma
- Zod validation
- Deploy: Vercel + custom domain (GoDaddy DNS)

## Phase 1 — Foundation (current)

- App scaffold, design system, marketing shell
- Prisma schema for marketplace entities
- India helpers (states, PIN, phone) and INR money utils
- Env template and health check API

## Getting started

```bash
cp .env.example .env
# Set DATABASE_URL to your Postgres connection string

npm install
npx prisma generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Database

When Postgres is ready:

```bash
npx prisma migrate dev --name init
```

Until then, the UI and `npm run build` work without a live DB. Prisma client is only required when server code imports `@/db/client`.

### Custom domain (GoDaddy → Vercel)

1. Deploy to Vercel
2. Add your domain in the Vercel project
3. Point GoDaddy DNS A/CNAME records as Vercel instructs
4. Set `NEXT_PUBLIC_APP_URL=https://yourdomain.com` in Vercel env

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm run start` | Run production server |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Run migrations |
| `npm run db:studio` | Prisma Studio |

## Next

**Phase 2 — Authentication** (registration, login, roles, protected routes)
