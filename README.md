# Thane &amp; Reeve

**Real Property · Northeast · Est. MMXXVI**

*Land held. Land managed.*

A Northeast real estate firm organized around the refusal to separate ownership
from operations. Thane &amp; Reeve acquires, develops, and manages institutional-quality
property through three divisions — **Capital**, **Development**, and **Management** —
operated under one balance sheet and one accountable team.

This repository is the marketing site for the firm. See `CMS.md` for editing
content.

## Stack

- Vite + React + TypeScript
- Tailwind CSS + shadcn/ui
- Deployed on Vercel (with Node/Edge serverless routes under `/api`)

## Local development

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run test     # vitest
npm run lint     # eslint
npm run typecheck # app + serverless API TypeScript
```

Pull requests run linting, production dependency audit, typechecking, tests, and the SSG build in GitHub Actions.

## Environment

Copy `.env.example` to `.env.local` for local use. In production these are set in the Vercel project.

| Variable | Used by | Required |
| --- | --- | --- |
| `NEON_DATABASE_URL` | property and newsletter forms | yes |
| `RESEND_API_KEY` | all three forms | yes |
| `NOTIFICATION_EMAIL` | where form alerts go; must be an inbox that receives mail | recommended |
| `VITE_GA_MEASUREMENT_ID` | analytics | no |

## Deploy

Vercel deploys `main` to production. Other branches and pull requests get previews.
Before the first deploy, apply `db/schema.sql` to the Neon database and verify the sending domain in Resend.

## Brand primitives

- `src/components/brand/Wordmark.tsx` — primary THANE &amp; REEVE wordmark
- `src/components/brand/Ampersand.tsx` — italic ampersand seal with brass rule
- Palette tokens: `--ink` `#161814`, `--paper` `#F2EFE7`, `--brass` `#836634`
- Type: Fraunces (display, italic) + Inter Tight (body, light)

## Partners

- **Patrick Barrett** — Founder &amp; Managing Partner
- **Timothy Johnson** — Partner
