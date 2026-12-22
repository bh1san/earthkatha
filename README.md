# EarthKatha.com

**Stories that connect our world.**  
*विश्वका कथा, सत्यका आवाज।*

A Nepal-rooted, globally focused bilingual (**English** & **Nepali**) digital news platform built with Next.js App Router, TypeScript, Tailwind CSS, Motion, Supabase, and Cloudflare R2.

## Development Status

- [x] **Phase 1**: Project foundation, branding & logo system, EN/NP typography, global design tokens, core UI primitives, responsive foundation (preserved at `/design-system`)
- [x] **Phase 2**: Public website demo, `[locale]` routing (`en`/`np`), breaking ticker, homepage, all 13 categories, bilingual article pages, video hub, photo gallery lightbox, search with filters, 8 institutional pages, sitemap & robots.txt
- [x] **Phase 3**: `/admin` newsroom CMS UI, all 21 sidebar destinations, Recharts dashboard & analytics, bilingual TipTap rich-text editor with autosave & public-parity preview modal
- [x] **Phase 4**: Supabase PostgreSQL 17-table schema & migrations (`0001_initial_schema.sql`, `0002_rls_policies.sql`, `seed.sql`), SSR/browser/admin clients, RBAC guards, `/admin/login`, middleware auth hook, and `/api/health`
- [ ] **Phase 5**: Media Library, Cloudflare R2 storage & video integration
- [ ] **Phase 6**: AdSense manager, Sponsored Content & analytics
- [ ] **Phase 7**: SEO, Google News sitemap, performance, accessibility & security hardening
- [ ] **Phase 8**: Testing, GitHub workflow & Vercel preview deployment

## Brand Identity

| Token | Hex | Usage |
| --- | --- | --- |
| Primary Dark (`--color-ek-ink`) | `#142B35` | Headers, dark surfaces, wordmark |
| Accent Red (`--color-ek-red`) | `#B94B3A` | Breaking news, key editorial highlights |
| Primary Light (`--color-ek-cream`) | `#F5F1E8` | Editorial light background |
| Secondary Gold (`--color-ek-gold`) | `#D5B77A` | Sparingly for heritage accents & dividers |
| Main White (`--color-ek-white`) | `#FFFFFF` | Cards, reading surfaces |
| Main Text (`--color-ek-text`) | `#20282D` | Primary body copy |
| Muted Text (`--color-ek-muted`) | `#6B7479` | Bylines, timestamps, captions |

### Typography

- **English Headlines**: Playfair Display
- **English Interface / Body**: Inter
- **Nepali Headlines**: Noto Serif Devanagari
- **Nepali Interface / Body**: Noto Sans Devanagari

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Security Notes

- Never commit `.env.local`, API keys, or service-role secrets.
- `SUPABASE_SERVICE_ROLE_KEY` and all `R2_*` credentials must remain server-only.
- Production deployment to `earthkatha.com` requires explicit approval via GitHub → Vercel Preview → Production.
