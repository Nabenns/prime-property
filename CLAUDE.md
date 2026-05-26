# Prime Property — CLAUDE.md

> Surat perkenalan project untuk Claude Code / agent. Baca file ini SEBELUM ngerjain task apapun.

## Project Identity

Web platform internal agent + landing publik untuk **Prime Property** (real estate agency Medan).
Bounty submission ke `rtzrd.dev` Discord (deadline 15 Juni 2026).

**Stage:** MVP — single tenant, single deploy.

**Spec source:** `docs/spec/Acceptance_Criteria.md` (kriteria FIXED, no scope change).

## Stack (LOCKED — tidak boleh ganti tanpa explicit approval)

| Layer | Pick | Versi target |
|---|---|---|
| Framework | Next.js App Router | 15.x |
| Language | TypeScript strict | 5.x (no `any`) |
| Styling | Tailwind | v4 |
| UI components | shadcn/ui | latest |
| Database | Supabase Postgres | hosted |
| Auth | Supabase Auth | email + password |
| URL state | `nuqs` | latest |
| Form | `react-hook-form` + `zod` | latest |
| Email | Resend | latest |
| Rate limit | `@upstash/ratelimit` + Upstash Redis | latest |
| Testing | Vitest + Playwright | latest |
| Deploy | Vercel | hobby tier |
| Font | Geist | next/font |
| Package manager | pnpm | 9.x |
| Node | 20.x or 22.x | LTS |

## Coding Conventions

### Naming
- **Functions / variables:** `camelCase`
- **Components / types:** `PascalCase`
- **Database fields:** `snake_case` (Postgres convention)
- **Env vars:** `SCREAMING_SNAKE_CASE`
- **Constants:** `SCREAMING_SNAKE_CASE`
- **Files:** kebab-case (`property-form.tsx`)
- **Routes:** kebab-case (`/agent/login`, `/tentang-kami`)

### File Structure
```
src/
├── app/                              # Next.js App Router
│   ├── (public)/                     # Route group untuk landing publik
│   │   ├── layout.tsx                # Public layout (sticky header gold-on-black)
│   │   ├── page.tsx                  # Landing
│   │   ├── tentang-kami/page.tsx
│   │   └── kontak/page.tsx
│   ├── agent/
│   │   ├── login/page.tsx
│   │   ├── layout.tsx                # Authed layout (sidebar/header dashboard)
│   │   └── properti/
│   │       ├── page.tsx              # List + filter
│   │       ├── [id]/page.tsx         # Detail
│   │       ├── tambah/page.tsx       # Create form (superadmin only)
│   │       └── [id]/edit/page.tsx    # Edit form (superadmin only)
│   ├── api/
│   │   └── health/route.ts
│   └── layout.tsx                    # Root layout (font, metadata)
├── components/
│   ├── ui/                           # shadcn components (button, card, table, etc)
│   ├── public/                       # Landing-specific (HeroSection, etc)
│   ├── agent/                        # Agent dashboard-specific
│   └── property/                     # Property-related (PropertyCard, PropertyForm, etc)
├── lib/
│   ├── supabase/                     # Supabase clients (server, browser, service)
│   ├── format.ts                     # Intl-based formatters (formatRupiah, formatDate)
│   ├── validations/                  # zod schemas (shared client + server)
│   └── utils.ts                      # cn() etc
├── server/
│   ├── auth.ts                       # requireSuperadmin(), requireUser()
│   ├── actions/
│   │   ├── properties.ts             # CRUD Server Actions
│   │   ├── contact.ts                # Submit form kontak
│   │   └── auth.ts                   # Login/logout
│   ├── queries/
│   │   └── properties.ts             # Read queries (filter, search)
│   └── audit.ts                      # logAudit() helper
├── types/
│   └── database.ts                   # Generated dari Supabase schema (supabase gen types)
└── middleware.ts                     # Auth gate untuk /agent/*
```

### Import Order
```typescript
// 1. React & Next.js
import { useState } from 'react'
import Link from 'next/link'

// 2. External libs
import { z } from 'zod'

// 3. Internal absolute imports (@/...)
import { Button } from '@/components/ui/button'
import { formatRupiah } from '@/lib/format'

// 4. Relative imports
import { PropertyCard } from './property-card'

// 5. Type-only imports (last, separate)
import type { Property } from '@/types/database'
```

### TypeScript Strict Mode
- `strict: true` di `tsconfig.json`
- ❌ NO `any` — pakai `unknown` + type narrowing
- ❌ NO `as Foo` casting — pakai zod parse atau type guard
- ✅ Prefer `type` over `interface` (consistent)
- ✅ Generic constraint eksplisit (`<T extends BaseType>`)

### Comment Policy
- **Code comments:** English (consistent dengan ekosistem npm)
- **UI strings (user-facing):** Bahasa Indonesia (per AC-9.3)
- **Commit message:** English, conventional commits (`feat:`, `fix:`, `chore:`)
- **README + docs:** Bahasa Indonesia (target reviewer Indonesia)

## What Claude SHOULD do

1. **Selalu pakai shadcn/ui untuk komponen baru** — jangan tambah library UI lain
2. **Selalu pakai Server Components by default** — `'use client'` cuma kalau perlu interactivity
3. **Selalu pakai Server Actions untuk mutation** — bukan client-side fetch ke API route
4. **Selalu validate input via zod** di client (form) DAN server (Server Action) dengan schema yang sama
5. **Selalu check role di Server Action via `requireSuperadmin()`** sebelum mutasi — jangan rely cuma RLS
6. **Selalu log audit untuk mutation** (`logAudit({ action_type: 'property.update', target_id, before, after })`)
7. **Selalu hormati immutable fields** — `id`, `created_at`, `created_by` tidak boleh di-update via API

## What Claude SHOULD NOT do

1. **JANGAN modifikasi schema Supabase tanpa update RLS** — schema + policy + test cases atomic update
2. **JANGAN hardcode env value** — selalu `process.env.X` dengan default check
3. **JANGAN tambah library deprecated** atau yang gak well-documented (boring stack only)
4. **JANGAN bikin `apps/web` monorepo** — single Next.js app (per Decision D-007)
5. **JANGAN bikin halaman public listing** (`/properti`) — cuma 6 unggulan di landing (per Decision D-008)
6. **JANGAN pakai foto properti** — AC-1.2 explicit no image upload, data tabular only
7. **JANGAN pakai `date-fns` atau `dayjs`** — pakai native `Intl.DateTimeFormat` (per Decision D-013)
8. **JANGAN auto-commit** — selalu show diff, tunggu approval
9. **JANGAN add unrelated changes** ke commit yang sedang lo kerjain — keep PR scope tight

## Communication Style

- **Bahasa:** Indonesia santai dengan istilah teknis EN (`endpoint`, `state`, `payload`, etc)
- **Sebelum task besar:** kasih PLAN dulu (numbered list, max 8 step), tunggu approval gua
- **Saat ada ambiguity:** ajukan 1-2 keputusan teknis sebelum coding (Interview-First pattern)
- **Diff sebelum apply:** untuk file yang ada, tunjukan diff yang clean
- **Verifikasi sebelum claim selesai:** run `pnpm typecheck && pnpm lint && pnpm test` sebelum bilang "done"
- **Honest about uncertainty:** kalau gak yakin, bilang "gua gak yakin, butuh cek X"

## Critical Patterns

### Money Type (per AC-6.1)
```typescript
// ❌ NEVER
const price: number = 1_350_000_000.0  // float = pembulatan error

// ✅ ALWAYS
const price: bigint = 1_350_000_000n     // di TypeScript
// atau
const price: number = 1_350_000_000      // integer (dalam Number.MAX_SAFE_INTEGER)
                                         // di Postgres: bigint column

// Format display:
formatRupiah(1_350_000_000)              // "Rp 1.350.000.000"
```

### Multi-value Field (hadap, kawasan)
```typescript
// Schema: jsonb array
{ hadap: ['Utara', 'Timur'], kawasan: ['Krakatau'] }

// Filter query:
supabase.from('active_properties')
    .select('*')
    .contains('kawasan', ['Krakatau'])    // ?| operator equiv
```

### Role Check di Server Action
```typescript
'use server'
import { requireSuperadmin, requireUser } from '@/lib/auth'

export async function createProperty(input: CreatePropertyInput) {
    const user = await requireSuperadmin()  // throws → caught by error.tsx
    const validated = createPropertySchema.parse(input)

    const { data, error } = await supabase()
        .from('properties')
        .insert({ ...validated, created_by: user.id })
        .select()
        .single()

    if (error) throw error

    await logAudit({
        actor_id: user.id,
        action_type: 'property.create',
        target_type: 'property',
        target_id: data.id,
        additional_data: { record: data }
    })

    revalidatePath('/agent/properti')
    return data
}
```

### Always Use Active View untuk Read
```typescript
// ❌ NEVER (lupa filter deleted)
supabase.from('properties').select('*')

// ✅ ALWAYS
supabase.from('active_properties').select('*')
// View definition exclude deleted_at IS NOT NULL automatically
```

## Quick Reference

### Env Vars (`.env.local`)
```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...      # server-side ONLY

# Resend
RESEND_API_KEY=re_xxx
RESEND_FROM_EMAIL=noreply@prime-property.local
RESEND_TO_ADMIN=admin@prime-property.local

# Upstash Redis (rate limit)
UPSTASH_REDIS_REST_URL=https://xxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxx

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

`.env.example` di repo wajib up-to-date.

### Schema Source of Truth
- `supabase/migrations/*.sql` — DDL files
- `src/types/database.ts` — generated via `pnpm db:types`
- Spec: `docs/spec/Database_Schema.md`

### Common Commands
```bash
pnpm dev                  # Next.js dev server (localhost:3000)
pnpm build                # Production build
pnpm start                # Run production build locally
pnpm typecheck            # tsc --noEmit
pnpm lint                 # eslint
pnpm test                 # vitest
pnpm test:e2e             # playwright
pnpm db:push              # Apply migrations to Supabase
pnpm db:types             # Generate TypeScript types from schema
pnpm db:seed              # Seed 50 properti dummy
pnpm db:reset             # ⚠️  Drop all + re-migrate + seed (dev only)
```

### Deploy
```bash
vercel --prod             # Deploy to production
vercel logs <url>         # Check runtime logs
```

### Git
- Branch naming: `feat/<short-desc>`, `fix/<short-desc>`, `chore/<short-desc>`
- Commit format: conventional commits (`feat(prop): add filter chips`)
- Push to `main` only after `pnpm typecheck && pnpm lint && pnpm test` pass
- Vercel auto-deploy on push to `main`

## Useful Decisions Reference

Lihat `docs/Decisions.md` untuk full ADR. Highlights:

- **D-001:** Email + Password (NOT OTP) auth
- **D-002:** Property detail = halaman terpisah `/agent/properti/[id]` (BUKAN drawer)
- **D-007:** Single repo (NO monorepo)
- **D-008:** No public listing page (cuma 6 unggulan di landing)
- **D-011:** Filter state via `nuqs` library
- **D-012:** Server Actions primary, API routes secondary
- **D-013:** Native `Intl` (NO date-fns/dayjs)
