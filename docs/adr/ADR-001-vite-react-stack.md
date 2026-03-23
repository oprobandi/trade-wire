# ADR-001 — Frontend: Vite + React 18 (no Next.js)

**Status:** Accepted  
**Date:** 2025-03-23  
**Deciders:** Trade Wire Core Team

---

## Context

We needed a frontend stack that is fast to develop, deploys zero-config to Vercel, and doesn't introduce unnecessary complexity for a v1.0 marketing + tool site.

Options considered:
1. **Next.js 14 (App Router)** — full SSR/SSG, file-based routing, server components
2. **Vite + React 18 SPA** — client-side only, minimal config, fast builds
3. **Remix** — SSR-first, great for forms
4. **Astro** — ideal for mostly-static content

## Decision

**Vite + React 18 SPA.**

## Rationale

- v1.0 is a single-page marketing site + interactive tool. SSR adds zero SEO benefit we can't get with a proper `<head>` and OG tags.
- Vite cold starts in ~300ms vs Next.js ~2s. Developer experience is faster.
- No server components, no hydration complexity. Calculator state is 100% client-side.
- Vercel deploys a Vite SPA identically to Next.js static export, with SPA rewrites in `vercel.json`.
- Serverless functions (`/api/*.js`) work the same regardless of frontend framework on Vercel.

## Consequences

- **No SSR** — first meaningful paint relies on JS bundle. Mitigate with preconnect hints and font preloading in `index.html`.
- **No file-based routing** — when multi-page routes are needed (v1.1: `/dashboard`, `/reports`), add `react-router-dom`.
- Bundle size must be monitored. Target: <150KB gzipped initial chunk.

## Upgrade Path

If SEO becomes critical (organic search for "Kenya import duty calculator"), migrate Hero + landing copy to Next.js static generation while keeping calculator as a client component. Estimated effort: 1 sprint.
