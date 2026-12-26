# AGENTS.md

## What this repo is
Marketing site for Thane & Reeve, a Northeast real estate firm with Capital, Development and Management divisions. It also has Vercel `/api` routes for the property, contact and newsletter forms.

## Stack
- Vite 8, React 18, TypeScript, Tailwind CSS 3, shadcn/ui
- Static site generation build; Vercel serverless functions in `api/`
- Neon Postgres, Resend email
- Vitest, ESLint 9

## Commands
- Install: `npm install`
- Dev: `npm run dev`
- Test: `npm run test`
- Lint: `npm run lint`
- Typecheck: `npm run typecheck`
- Build: `npm run build`

## Deploy
Vercel deploys `main` to production. Other branches and pull requests get previews (README, `vercel.json`). CI (`.github/workflows/ci.yml`) runs audit, lint, typecheck, test and build.

## Rules
- Never push to `main`. Open a pull request and do not merge it.
- Secrets come from environment variables only. `.env.example` lists the names.
- Never commit `.env` files.
- No production database changes without the owner.

## Known open issues
- No MX record for thaneandreeve.com, so contact@, acquisitions@ and management@ cannot receive mail (DNS, open, needs Ace).
- Alert email did not escape asking price and phone (fixed in PR #21, pending merge).
- Confirmation email goes to any typed address; needs Turnstile and a shared rate limit (open, needs Ace).
