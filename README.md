# Prime Property

Web platform & internal agent portal untuk **Prime Property** — agency real estate ruko & villa premium di Medan.

[![Built with](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![Database](https://img.shields.io/badge/Supabase-Postgres-green?logo=supabase)](https://supabase.com/)
[![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com/)
[![Bahasa](https://img.shields.io/badge/Bahasa-Indonesia-red)]()

> Bounty submission untuk `rtzrd.dev` Discord. Deadline: 15 Juni 2026.

---

## Demo

- **Live URL:** _TBD setelah deploy ke Vercel_
- **GitHub repo:** _TBD setelah push_

### Demo Credentials

| Role | Email | Password |
|---|---|---|
| Superadmin | `superadmin@demo.local` | `SuperAdmin@2026!` |
| Admin | `admin@demo.local` | `AdminUser@2026!` |

---

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 App Router (React Server Components) |
| Language | TypeScript strict (no `any`) |
| Styling | Tailwind v4 + shadcn/ui |
| Database | Supabase Postgres + Row Level Security |
| Auth | Supabase Auth (email + password, bcrypt) |
| URL state | nuqs |
| Form | react-hook-form + zod |
| Email | Resend |
| Rate limit | Upstash Redis |
| Testing | Vitest (unit) + Playwright (E2E) |
| Deploy | Vercel |

Detail decision rasional di [`docs/Decisions.md`](docs/Decisions.md).

## Setup Local Development

### Prerequisites

- Node.js ≥20
- pnpm ≥10
- Supabase account (free tier cukup)
- Resend account (3K email/bln free)
- Upstash Redis account (10K commands/day free)

### Steps

```bash
# 1. Clone repo
git clone https://github.com/USERNAME/prime-property.git
cd prime-property

# 2. Install dependencies
pnpm install

# 3. Setup environment variables
cp .env.example .env.local
# Edit .env.local dengan value dari Supabase + Resend + Upstash

# 4. Apply database migrations
pnpm db:push

# 5. Generate TypeScript types dari schema
pnpm db:types

# 6. Seed 50 properti dummy
pnpm db:seed

# 7. Run dev server
pnpm dev
```

Akses di [http://localhost:3000](http://localhost:3000).

## Verify Role-Based Authorization

Per AC-5.2: admin yang try POST mutation endpoint **WAJIB** dapat 403 Forbidden dari backend.

```bash
# Login sebagai admin demo
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@demo.local","password":"AdminUser@2026!"}'

# Coba create property (admin TIDAK BOLEH)
TOKEN=$(curl ... | jq -r '.access_token')
curl -X POST http://localhost:3000/api/properties \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"nama_property":"Hack Try"}'
# Expected: HTTP/1.1 403 Forbidden
```

## Acceptance Criteria

Spec: [`docs/spec/Acceptance_Criteria.md`](docs/spec/Acceptance_Criteria.md) — 10 section, 30+ AC, FIXED scope.

## Performance Target

Per AC-9.1:
- ✅ Time to First Contentful Paint **<1.5s** di koneksi 4G
- ✅ Filter & search response **<500ms** untuk dataset 50 properti
- ✅ Lighthouse Performance Score **≥85** untuk landing page

## Security Notes

Per AC-9.2:
- ✅ Supabase RLS policy untuk semua table
- ✅ Server Action role check via `requireSuperadmin()` (defense in depth)
- ✅ Rate limit: 100 req/menit/IP global, 10 req/menit/IP auth
- ✅ Lockout: 5x gagal login dalam 30min → lockout 15min
- ✅ CSRF protection (Next.js built-in)
- ✅ httpOnly + Secure + SameSite=Lax session cookie
- ✅ bcrypt cost factor ≥10 (Supabase Auth default)
- ✅ HTTPS-only di production (Vercel default)

## Project Structure

```
src/
├── app/                      # Next.js App Router
│   ├── (public)/             # Landing, About, Contact
│   ├── agent/                # Internal portal (login required)
│   └── api/                  # API routes (minimal — most via Server Actions)
├── components/               # shadcn/ui + custom components
├── lib/                      # Helpers (format, supabase clients, validations)
├── server/                   # Server Actions, queries, auth helpers
└── types/                    # Generated DB types
supabase/
├── migrations/               # SQL DDL files
└── seed.ts                   # 50 properti dummy seeder
docs/
├── spec/                     # Acceptance criteria PDF + parsed
└── recon/                    # Competitor analysis
tests/
├── unit/                     # Vitest
└── e2e/                      # Playwright
```

## Commands

```bash
pnpm dev              # Dev server (Turbopack)
pnpm build            # Production build
pnpm typecheck        # TypeScript check
pnpm lint             # ESLint
pnpm test             # Vitest unit tests
pnpm test:e2e         # Playwright E2E
pnpm format           # Prettier write
pnpm db:push          # Apply Supabase migrations
pnpm db:types         # Regenerate types
pnpm db:seed          # Seed 50 properti
```

## Brand Guidelines

| Token | Hex | Use |
|---|---|---|
| Primary Black | `#1A1A1A` | Header, body text |
| Accent Gold | `#C9A961` | CTA, highlights, badges |
| Accent Red | `#B33A3A` | Status urgent, hover |
| Neutral White | `#FFFFFF` | Background utama |
| Soft Gray | `#F5F5F5` | Card, background sekunder |

Typography: **Geist** (sans-serif modern). Bold heading, regular body.

Logo: [`public/logo.webp`](public/logo.webp).

## License

Private — bounty submission untuk `rtzrd.dev`. Boleh di-fork untuk learning, jangan re-deploy untuk komersial.
