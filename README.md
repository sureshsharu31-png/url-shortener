# URL Shortener

Turns long links into short ones, with optional custom slugs and click counts.
Built with Next.js (App Router), TypeScript and PostgreSQL on Neon.

## Problem
Long URLs are awkward to share, and a plain link tells you nothing about whether it was opened.

## Features
- Random 6-character codes or custom slugs (3-32 characters)
- Server-side URL and slug validation (only `http` and `https`)
- QR code for each new link, with PNG download
- Dark and light theme, remembered in the browser
- Redirects that count each visit in a single SQL statement
- Password-protected dashboard to view, copy and delete links

## Tech stack
Next.js, React, TypeScript, PostgreSQL (Neon serverless driver), nanoid, qrcode, Node test runner

## Architecture
```text
Browser ── form ──> Server Action (validate) ──> Postgres
Browser ── /abc ──> app/[shortcode]/route.ts ──> UPDATE ... RETURNING ──> redirect
Admin ── /dashboard ──> proxy.ts (Basic auth) ──> Server Actions (check again)
```

| Path | Purpose |
|---|---|
| `app/actions/` | Create, list and delete links |
| `app/[shortcode]/route.ts` | Redirect handler |
| `lib/` | Database client, validation, admin check |
| `db/schema.sql` | Table definition |

## Run locally
Requires Node.js 22.18 or newer and a Neon database.

```bash
git clone https://github.com/sureshsharu31-png/url-shortener.git
cd url-shortener
npm install
cp .env.example .env.local   # then fill in both values
```
Run `db/schema.sql` in the Neon SQL Editor, then:
```bash
npm run dev    # http://localhost:3000
npm test
```

## Environment variables
| Name | Purpose |
|---|---|
| `DATABASE_URL` | Neon connection string |
| `ADMIN_PASSWORD` | Dashboard password (username `admin`). The dashboard stays locked if unset |

## HTTP endpoint
`GET /{code}` redirects to the original URL, or returns `404` with `{"error": "Short URL not found"}`.

## Screenshots
To be added.

## Live demo
To be added.

## Known limitations and next steps
- No rate limiting on link creation
- Single admin account; links are not owned by individual users
- Dashboard shows the 100 newest links
