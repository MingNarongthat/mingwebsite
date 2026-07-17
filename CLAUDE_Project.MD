# Build Specification — Personal Website + CMS

> **Audience:** Claude Code (implementation agent)
> **Goal:** Ship a production-ready personal portfolio + blog with a self-hosted headless CMS.
> **Owner:** Ming · **Date:** 2026-07-17

This is a complete, self-contained build spec. Follow the milestones in order.
Each milestone ends in a working, committed state. Prefer clarity and type-safety
over cleverness. Ask before introducing dependencies not listed here.

---

## 1. Objective & Scope

Build a personal website where **all content is managed through a CMS** (no
hardcoded content). The site has six public areas — Home, Work, Research,
Credentials, Blog, Contact — and an admin dashboard for the owner.

**The flagship feature** is a Medium-style blog editor: each post is composed of
an ordered list of **content blocks** (rich text, single image, image gallery,
code, quote, video embed, divider), so the owner can freely mix text and multiple
images per section.

**In scope:** frontend, CMS, data models, auth, media handling, SEO, deployment.
**Out of scope (v1):** comments, newsletter, multi-language, e-commerce, analytics
dashboard (basic analytics via a script tag is fine).

---

## 2. Tech Stack (fixed)

| Layer         | Choice                                                        | Notes                                           |
| ------------- | ------------------------------------------------------------- | ----------------------------------------------- |
| Framework     | **Next.js 15**, App Router                                    | React Server Components, TypeScript strict      |
| Language      | **TypeScript**                                                | `strict: true`, no `any` without justification  |
| CMS           | **Payload CMS 3.x**                                           | Runs _inside_ the same Next.js app (`/admin`)   |
| Database      | **PostgreSQL 16**                                             | Via Payload's `@payloadcms/db-postgres` adapter |
| Styling       | **Tailwind CSS 4**                                            | Design tokens from `03-uxui-design-brief.md`    |
| UI primitives | **shadcn/ui** + Radix                                         | Accessible, unstyled base components            |
| Media         | Payload Uploads → local disk (dev) / **S3-compatible** (prod) | `@payloadcms/storage-s3`                        |
| Rich text     | Payload **Lexical** editor                                    | Block-based, extensible                         |
| Forms         | React Hook Form + Zod                                         | Contact form validation                         |
| Deploy        | **Docker** (self-host) + GitHub Actions CI                    | See §9                                          |
| Package mgr   | pnpm                                                          | Lockfile committed                              |

> **Why Payload over Sanity:** Payload is TypeScript-native, self-hostable, owns
> its own Postgres DB (no third-party content cloud), and co-locates with Next.js
> in one repo — best fit for "self-host or GitHub." If the owner later prefers a
> hosted CMS, Sanity is the drop-in alternative; keep the data-access layer
> (`/lib/cms/*`) abstracted so the backend can be swapped.

---

## 3. Repository Structure

```
personal-site/
├─ src/
│  ├─ app/
│  │  ├─ (site)/                 # Public routes group
│  │  │  ├─ page.tsx             # Home / landing
│  │  │  ├─ work/
│  │  │  │  ├─ page.tsx          # Projects list
│  │  │  │  └─ [slug]/page.tsx   # Project detail
│  │  │  ├─ research/
│  │  │  │  ├─ page.tsx
│  │  │  │  └─ [slug]/page.tsx
│  │  │  ├─ credentials/page.tsx # Skills + certs + publications
│  │  │  ├─ blog/
│  │  │  │  ├─ page.tsx          # Blog index (search, tags)
│  │  │  │  └─ [slug]/page.tsx   # Post w/ block renderer
│  │  │  ├─ contact/page.tsx
│  │  │  ├─ sitemap.ts
│  │  │  └─ robots.ts
│  │  ├─ (payload)/admin/[[...segments]]/page.tsx   # CMS admin UI
│  │  └─ api/                    # Route handlers (revalidate, contact)
│  ├─ collections/              # Payload collection configs (§5)
│  ├─ blocks/                   # Payload block configs + React renderers (§6)
│  ├─ components/               # Shared UI (Header, Footer, Card, etc.)
│  ├─ lib/
│  │  ├─ cms/                   # Data-access abstraction over Payload
│  │  ├─ seo.ts                 # Metadata helpers
│  │  └─ utils.ts
│  ├─ payload.config.ts         # Payload root config
│  └─ styles/globals.css
├─ public/
├─ docker-compose.yml
├─ Dockerfile
├─ .github/workflows/ci.yml
├─ .env.example
└─ package.json
```

---

## 4. Environment Variables (`.env.example`)

```env
# Database
DATABASE_URI=postgres://user:pass@localhost:5432/personal_site
# Payload
PAYLOAD_SECRET=change-me-32-char-min
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
# Media (prod)
On VM or Host in Github
# Revalidation
REVALIDATION_SECRET=change-me
# Contact (optional email relay)
SMTP_HOST=
SMTP_USER=
SMTP_PASS=
CONTACT_TO_EMAIL=narongthat.thanya@gmail.com
```

---

## 5. Data Model — Payload Collections & Globals

### Globals (single documents)

**`SiteSettings`** — nav labels, footer text, social links, SEO defaults, theme flag.
**`Profile`** — the Home/landing data: `fullName`, `headline`, `bio` (rich text),
`avatar` (upload), `location`, `email`, `resumeFile` (upload), `socialLinks[]`,
`ctaButtons[]`, `featuredProjects` (relation), `highlightStats[]`.

### Collections

**`Users`** (auth-enabled) — admin/owner login. Roles: `admin`, `editor`.

**`Projects`** (Work)

| Field           | Type                                     |
| --------------- | ---------------------------------------- |
| title           | text (required)                          |
| slug            | text (unique, auto from title)           |
| summary         | textarea                                 |
| coverImage      | upload                                   |
| content         | blocks (§6)                              |
| techStack       | array of text / relation to `Tags`       |
| role, timeframe | text                                     |
| links           | array `{ label, url }` (repo, live demo) |
| featured        | checkbox                                 |
| status          | select: draft/published/archived         |
| publishedAt     | date                                     |

**`Research`** (Research projects)

- Same base as Projects **plus**: `abstract` (textarea), `collaborators[]`,
  `institution`, `paperPdf` (upload), `externalLinks[]`, `researchArea` (relation to Tags).

**`Publications`**

- `title`, `authors[]`, `venue`, `year`, `type` (journal/conference/preprint),
  `doi`, `url`, `pdf` (upload), `citationText`, `abstract`, `featured`.

**`Certifications`**

- `name`, `issuer`, `issueDate`, `expiryDate`, `credentialId`, `credentialUrl`,
  `badgeImage` (upload).

**`Skills`**

- `name`, `category` (select: language/framework/tool/soft-skill),
  `proficiency` (select: beginner→expert), `icon`, `order`.

**`Posts`** (Blog) — the flagship

| Field       | Type                                            |
| ----------- | ----------------------------------------------- |
| title       | text (required)                                 |
| slug        | text (unique)                                   |
| excerpt     | textarea                                        |
| coverImage  | upload                                          |
| content     | **blocks (§6)** ← multi-block, multi-image      |
| tags        | relation to `Tags` (hasMany)                    |
| readingTime | number (auto-computed hook)                     |
| status      | draft/published/archived                        |
| publishedAt | date                                            |
| author      | relation to Users                               |
| seo         | group `{ metaTitle, metaDescription, ogImage }` |

**`Tags`** — `name`, `slug`, `color`. Shared across Posts/Projects/Research.

**`Media`** — Payload upload collection. Enable image resizing (`imageSizes`:
thumbnail 400w, card 800w, full 1600w), `alt` text required, focal point on.

**`ContactMessages`** — `name`, `email`, `subject`, `message`, `createdAt`,
`read` (checkbox). Admin read-only-ish; optional email notification on create.

> Enable **Drafts + Versions** (`versions: { drafts: true }`) on Projects,
> Research, Posts. Enable **Live Preview** pointing at the frontend preview route.

---

## 6. Block System (Medium-style editor)

Define a reusable `content` blocks field used by `Posts`, `Projects`, `Research`.
Each block is a Payload block config **plus** a React renderer. The frontend maps
`block.blockType` → component.

| Block          | Fields                                                           | Renderer behavior                        |
| -------------- | ---------------------------------------------------------------- | ---------------------------------------- |
| `richText`     | Lexical rich text                                                | Prose typography, headings, links, lists |
| `image`        | image (upload), caption, size (full/wide/inline), alt            | `next/image`, lazy, caption below        |
| `imageGallery` | images[] (upload, 2–10), layout (grid/carousel/masonry), caption | Responsive gallery, lightbox on click    |
| `code`         | language (select), code (textarea), filename                     | Syntax highlight (Shiki), copy button    |
| `quote`        | quote (textarea), attribution                                    | Styled blockquote                        |
| `videoEmbed`   | url (YouTube/Vimeo), caption                                     | Responsive iframe, privacy-friendly      |
| `callout`      | variant (info/warn/tip), body (rich text)                        | Colored callout box                      |
| `divider`      | style (line/dots/space)                                          | Section separator                        |
| `columns`      | columns[] (nested blocks 2–3)                                    | Multi-column layout (desktop)            |

**Rendering contract:** implement `<BlockRenderer blocks={content} />` that iterates
the ordered array and renders each block by type, with a fallback for unknown types.
Blocks must be reorderable and nestable in the admin (Payload supports this natively).

---

## 7. Frontend Requirements

- **Rendering strategy:** Static generation with ISR. `generateStaticParams` for
  all published slugs; `revalidate` via on-demand webhook triggered by Payload
  `afterChange` hooks → `POST /api/revalidate?secret=...&path=...`.
- **SEO:** per-page `generateMetadata`, Open Graph + Twitter cards, JSON-LD
  (`Person` on Home, `BlogPosting` on posts, `ScholarlyArticle` on research),
  `sitemap.ts`, `robots.ts`, canonical URLs.
- **Blog index:** paginated, tag filter, client-side search over title/excerpt,
  sorted by `publishedAt` desc.
- **Images:** always `next/image` with the Payload-generated sizes; `alt` required.
- **Accessibility:** semantic landmarks, skip-link, focus-visible, keyboard-navigable
  gallery/lightbox, prefers-reduced-motion respected. Target WCAG 2.1 AA.
- **Performance budget:** Lighthouse ≥ 95 perf/SEO/best-practices, ≥ 100 a11y on
  Home and a sample post. LCP < 2.5s, CLS < 0.1.
- **Theme:** light/dark toggle (system default), persisted in a cookie (not
  localStorage in SSR-critical path).
- **Contact form:** RHF + Zod, honeypot + rate-limit, stores to `ContactMessages`,
  optional SMTP notify. Server action or route handler.

---

## 8. Non-Functional Requirements

- **Auth:** Payload local auth; admin behind login; `/admin` not indexed.
- **Security:** input validation everywhere, CSRF for mutations, secure headers
  (`next-safe` or middleware), rate-limit public POST routes, secrets via env only.
- **Testing:** Vitest for unit (utils, hooks, block renderers), Playwright for e2e
  (home loads, post renders blocks, contact submits, admin login). CI must pass.
- **Quality gates:** `tsc --noEmit`, ESLint, Prettier, `pnpm build` all green.
- **Migrations:** use `payload migrate` in the deploy step; commit migration files.
- **Observability:** structured server logs; healthcheck route `/api/health`.

---

## 9. Deployment (self-host + GitHub CI)

**Dockerized single-image** app (Next.js + Payload) + Postgres via `docker-compose`.

```yaml
# docker-compose.yml (sketch)
services:
  web:
    build: .
    env_file: .env
    ports: ['3000:3000']
    depends_on: [db]
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: personal_site
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
    volumes: [pgdata:/var/lib/postgresql/data]
volumes: { pgdata: {} }
```

**CI (`.github/workflows/ci.yml`):** on push → install → typecheck → lint → test →
`pnpm build`. On `main` and green: build Docker image, push to registry (GHCR),
SSH/deploy to server, run migrations, healthcheck.

Put a reverse proxy (Caddy/Nginx) in front for TLS. Point media at S3-compatible
storage in prod so the container stays stateless.

---

## 10. Milestones (build in this order)

1. **M1 — Scaffold:** Next.js + TS + Tailwind + Payload wired, Postgres connected,
   `/admin` loads, `Users` auth works, `.env.example` committed. Deployable "hello".
2. **M2 — Data model:** all collections + globals from §5, Media uploads with image
   sizes, Tags. Seed script with sample content.
3. **M3 — Block system:** all blocks from §6 + `<BlockRenderer />`. Drafts/versions
   - live preview enabled.
4. **M4 — Public pages:** Home, Work (+detail), Research (+detail), Credentials,
   Blog index + post, Contact. SEO + sitemap + JSON-LD.
5. **M5 — Polish:** dark mode, search/filter, lightbox gallery, a11y pass,
   Lighthouse tuning, error/loading/empty states.
6. **M6 — Ship:** Docker, docker-compose, CI/CD, migrations, prod media (S3),
   reverse proxy docs, README with runbook.

Each milestone: implement → test → `pnpm build` → commit with a clear message.

---

## 11. Acceptance Criteria (definition of done)

- Owner can create/edit/publish a **blog post with multiple text sections and
  multiple images per section** entirely from `/admin`, and it appears live.
- All six public areas render CMS-driven content; **nothing is hardcoded**.
- Draft → Preview → Publish flow works with live preview.
- Lighthouse a11y = 100; perf/SEO ≥ 95 on Home and a sample post.
- `pnpm build`, typecheck, lint, unit + e2e tests all pass in CI.
- One-command local start (`docker compose up`) and documented deploy.

---

## 12. Open Questions for Owner

1. Media in prod: local disk on the server, or S3-compatible bucket (recommended)?
2. Domain name + TLS provider (Caddy auto-HTTPS is easiest for self-host).
3. Do you want the optional **Editor** role now, or single-admin for v1?
4. Contact form: store-only, or also email you on each submission?

> Companion docs: **`01-workflow-swimlane.md`** (flows) and
> **`03-uxui-design-brief.md`** (visual/UX system).
