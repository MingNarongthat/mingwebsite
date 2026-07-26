# Personal Website + CMS

Personal portfolio, research and blog for Ming Narongthat. Content is managed
entirely through a self-hosted [Payload CMS](https://payloadcms.com) that runs
inside this same Next.js app at `/admin`.

The build is specified in [`CLAUDE_Project.MD`](./CLAUDE_Project.MD); section
references below (§) point there.

**Current state: M4 (public pages).** All six public areas render CMS-driven
content: home (from the Profile global), Work/Research (+detail with the block
renderer), Credentials, Blog (index + post), and a working Contact form. SEO
(per-page metadata, Open Graph/Twitter, JSON-LD, sitemap), ISR with on-demand
revalidation, and admin live preview are wired. Design follows the brief's
tokens (Inter + JetBrains Mono, indigo accent, light/dark).

Dark-mode **toggle**, blog full-text search, the gallery lightbox, and the
loading/error-state polish are M5.

## Stack

| Layer     | Choice                                        |
| --------- | --------------------------------------------- |
| Framework | Next.js 16 (App Router, RSC) — see note below |
| Language  | TypeScript (`strict`)                         |
| CMS       | Payload 3.86 at `/admin`                      |
| Database  | PostgreSQL 16 via `@payloadcms/db-postgres`   |
| Styling   | Tailwind CSS 4                                |
| Tests     | Vitest (unit/int) + Playwright (e2e)          |
| Deploy    | Docker + docker-compose, GitHub Actions CI    |

> **Deviation from the spec:** §2 fixes Next.js 15, but Payload 3.86 scaffolds
> and pins Next.js 16. They are not mix-and-match — Payload's Next integration
> targets one major. Downgrading is possible but fights the framework, so this
> repo tracks Next 16.

## Local development

Requires Node 22+, pnpm 11 and Docker.

```bash
cp .env.example .env         # then set PAYLOAD_SECRET to a 32+ char value
docker compose up -d db      # Postgres 16 on :5432
pnpm install
pnpm dev                     # http://localhost:3000
```

Open http://localhost:3000/admin and follow "Create first user" to make the
owner account. In development Payload pushes schema changes straight to the
database, so no migration step is needed.

### Everything in Docker

```bash
docker compose up            # builds the app image, starts app + Postgres
```

The app container reads `.env` but overrides `DATABASE_URI` to reach Postgres at
`db:5432` instead of `localhost`.

## Commands

| Command               | Purpose                                                            |
| --------------------- | ------------------------------------------------------------------ |
| `pnpm dev`            | Dev server                                                         |
| `pnpm build`          | Production build (standalone output)                               |
| `pnpm typecheck`      | `tsc --noEmit`                                                     |
| `pnpm lint`           | ESLint                                                             |
| `pnpm format`         | Prettier write                                                     |
| `pnpm test:int`       | Vitest integration tests (needs Postgres up)                       |
| `pnpm test:e2e`       | Playwright e2e — run `pnpm exec playwright install chromium` first |
| `pnpm seed`           | Load sample content (clears the collections it owns first)         |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` after editing collections        |

Run `pnpm generate:types` whenever you change a collection — the generated types
are committed and CI typechecks against them.

## Layout

```
src/
├─ app/
│  ├─ (site)/       # Public routes: home, work, research, credentials, blog, contact
│  ├─ (payload)/    # CMS admin UI + Payload's REST/GraphQL routes
│  └─ api/health    # Healthcheck used by the Docker healthcheck (§8)
├─ access/         # Shared collection/field access helpers
├─ collections/     # Payload collections (Users, Media, Projects, Research, …)
├─ fields/          # Reusable field builders (auto-slug, links, content blocks)
├─ globals/         # Single-document globals (Profile, SiteSettings)
├─ blocks/          # Payload block configs (§6)
├─ components/      # Shared UI, incl. blocks/ (the React block renderers)
│  └─ BlockRenderer.tsx  # Maps block.blockType → renderer, with a fallback
├─ lib/cms/         # Data-access seam over Payload — pages import this, not Payload
├─ lib/             # seo, readingTime, livePreview helpers
└─ styles/          # Tailwind entry + design tokens + prose/code styles
```

`lib/cms` exists so the CMS backend stays swappable (§2). Public pages must not
import `getPayload` directly.

## Environment

See [`.env.example`](./.env.example). `.env` is gitignored; never commit secrets.

| Variable                     | Purpose                                  |
| ---------------------------- | ---------------------------------------- |
| `DATABASE_URI`               | Postgres connection string               |
| `PAYLOAD_SECRET`             | Signs auth tokens — 32+ chars, keep safe |
| `NEXT_PUBLIC_SERVER_URL`     | Canonical site URL (SEO, admin, CORS)    |
| `REVALIDATION_SECRET`        | Guards the ISR webhook (M4)              |
| `SMTP_*`, `CONTACT_TO_EMAIL` | Optional contact-form email relay        |

## CI

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs typecheck → lint →
format check → integration tests → e2e → build against a Postgres 16 service on
every push and PR. The image build / registry push / deploy steps from §9 land
in M6.

The e2e suite has only been exercised in CI so far — the Chromium download did
not complete on the machine M1 was built on. Everything else in the list above
was run locally and passes.

## Roadmap

Milestones are defined in §10 of the spec.

- [x] **M1** — Scaffold: Next + Payload + Postgres, `/admin`, auth, healthcheck
- [x] **M2** — Data model: all collections, globals, media sizes, seed script
- [x] **M3** — Block system + `<BlockRenderer />`, drafts/versions, live preview
- [x] **M4** — Public pages, SEO, sitemap, JSON-LD, contact form
- [ ] **M5** — Dark mode, search/filter, lightbox, a11y, Lighthouse
- [ ] **M6** — Docker deploy, CI/CD, migrations, prod media, reverse proxy docs
