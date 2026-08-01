# Personal Website + CMS

Personal portfolio, research and blog for Ming Narongthat. Content is managed
entirely through a self-hosted [Payload CMS](https://payloadcms.com) that runs
inside this same Next.js app at `/admin`.

The build is specified in [`CLAUDE_Project.MD`](./CLAUDE_Project.MD); section
references below (§) point there.

**Current state: M5 (polish).** On top of the full public site (M4), the site
now has a cookie-persisted dark-mode toggle (system default, no flash),
client-side blog search, a keyboard-accessible lightbox gallery, and
loading/error/404 states. Design follows the brief's tokens (Inter + JetBrains
Mono, indigo accent, light/dark).

Remaining for **M6 (ship):** Docker/compose, CI/CD, migrations, prod media
(S3), reverse-proxy docs.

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
| `POSTGRES_DB/USER/PASSWORD`  | Postgres container credentials (compose) |
| `DATABASE_URI`               | Postgres connection string               |
| `PAYLOAD_SECRET`             | Signs auth tokens — 32+ chars, keep safe |
| `NEXT_PUBLIC_SERVER_URL`     | Canonical site URL (SEO, admin, CORS)    |
| `REVALIDATION_SECRET`        | Guards the ISR webhook (M4)              |
| `SMTP_*`, `CONTACT_TO_EMAIL` | Optional contact-form email relay        |

## Deployment (self-host with Docker)

The stack is one app image (Next.js + Payload) plus Postgres, via
`docker-compose.yml`. On `docker compose up` the order is: **db** starts →
**migrate** runs the committed migrations to create/update the schema → **web**
starts once migrate succeeds. Migrations are required in production (Payload only
auto-creates tables in dev).

**Server sizing (important).** Building the image compiles the Next.js app,
which needs memory. On a small VPS the build gets OOM-killed — the symptom is
`docker compose up --build` failing with **exit code 137** during `pnpm install`
or `next build`. Give the machine **≥ 2 GB RAM**, or add swap so the build has
headroom:

```bash
sudo fallocate -l 4G /swapfile && sudo chmod 600 /swapfile
sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab   # persist across reboots
free -h                                                      # confirm swap is on
```

Alternatively, don't build on the server at all — build the image in CI and have
the server `docker compose pull` it (roadmap M6, not yet wired).

**On the server (needs Docker + Docker Compose, and a domain for TLS):**

```bash
git clone <your-repo> && cd mingwebsite
cp .env.example .env          # then edit .env — see below

# Set strong, unique values in .env:
#   POSTGRES_USER      a non-default user name
#   POSTGRES_PASSWORD  openssl rand -hex 24
#   PAYLOAD_SECRET     openssl rand -hex 32
#   REVALIDATION_SECRET openssl rand -hex 16
#   NEXT_PUBLIC_SERVER_URL=https://yourdomain.com
# DATABASE_URI is overridden by compose to reach `db`, so its value doesn't
# matter under compose — but keep the credentials in it consistent anyway.

docker compose up --build -d   # builds, migrates, starts
docker compose logs -f web     # watch it come up; healthcheck hits /api/health
```

Then open `https://yourdomain.com/admin` and create the first admin user.

**HTTPS is automatic.** The stack includes a **Caddy** service that terminates
TLS with a free Let's Encrypt certificate and **auto-renews** it — no certbot,
no cron. `web` is only bound to localhost; Caddy (ports 80/443) is the public
entrypoint and proxies to it. To enable it:

1. Point DNS at the server: an **A record** for your domain → the server's public
   IP (add `www` too if you want it).
2. Open ports **80 and 443** in the firewall (and keep 3000/5432 closed — both
   are already bound to `127.0.0.1`).
3. In `.env` set `SITE_DOMAIN=yourdomain.com` and
   `NEXT_PUBLIC_SERVER_URL=https://yourdomain.com`.
4. `docker compose up -d` — Caddy fetches the cert within a few seconds.

The cert lives in the `caddy_data` volume and renews on its own. The Caddyfile
([`./Caddyfile`](./Caddyfile)) is a 3-liner; add security headers or `www`
redirects there if you like.

**Updating after a code change:**

```bash
git pull
docker compose up --build -d   # migrate re-runs and applies any new migrations
```

**Changing the data model** (adding a field/collection): edit the config, then
generate a migration and commit it — never rely on auto-push in production:

```bash
pnpm migrate:create some_change   # writes src/migrations/*, commit these files
```

**Backups:** dump the DB and copy the media volume regularly.

```bash
docker compose exec db pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB" > backup.sql
docker run --rm -v mingwebsite_media:/m -v "$PWD":/out alpine tar czf /out/media.tgz -C /m .
```

**Media uploads fail with "There was a problem while uploading the file"?** The
app runs as a non-root user; a `media` volume created before the image set its
ownership stays root-owned, so writes are denied. Chown it once:

```bash
docker compose exec -u root web chown -R 1001:1001 /app/media
```

**Still optional / not yet wired (see roadmap M6):** moving media to S3 so the
container is stateless, and automated CI/CD (build image → push to GHCR → deploy).
Today's flow is build-on-server via `docker compose up --build`.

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
- [x] **M5** — Dark mode, search/filter, lightbox, a11y, loading/error states
- [~] **M6** — Migrations, hardened docker-compose (auto-migrate), deploy runbook
  ✓ · prod media on S3 and automated CI/CD deploy still to do
