# ADR-002 — API: Vercel Serverless as Anthropic Proxy

**Status:** Accepted  
**Date:** 2025-03-23  
**Deciders:** Trade Wire Core Team

---

## Context

The AI tariff calculator calls the Anthropic API. The API key must never be exposed in client-side JavaScript (visible in browser DevTools → Network tab).

Options:
1. **Call Anthropic directly from the browser** — leaks API key. Rejected immediately.
2. **Vercel Serverless Function** (`/api/tariff.js`) — key stored as env var, never leaves server.
3. **Dedicated Express/Fastify backend** on Railway or Render — more infra, more cost, slower cold starts.
4. **Cloudflare Workers** — excellent performance, but requires separate deployment pipeline.

## Decision

**Vercel Serverless Function at `/api/tariff.js`.**

## Rationale

- Zero additional infra. Deployed automatically alongside the frontend on every `git push`.
- `ANTHROPIC_API_KEY` set once in Vercel dashboard; never touches the client bundle.
- Cold start ~200ms on Vercel Edge Network — acceptable for a "calculate" button click.
- CORS headers set to `*` in v1.0 (same-origin in production since frontend + API on same Vercel deployment).
- Pattern is idiomatic Vercel: `vercel.json` rewrites `/api/*` to serverless handlers.

## Consequences

- **Rate limiting:** No IP-based rate limiting in v1.0. Add Upstash Redis + sliding window in v1.1 to prevent API abuse (TODO item).
- **Timeout:** Vercel hobby/pro functions have 10s / 60s timeout. Anthropic responses typically arrive in 3–6s. Safe margin.
- **Cost:** Each calculator query = 1 Anthropic API call (~800–1000 output tokens at claude-sonnet-4-20250514 pricing). Monitor usage via Anthropic console.
- **Model pinning:** Hard-coded to `claude-sonnet-4-20250514`. Upgrade to newer model in CHANGELOG when available.

## Security Notes

- Never commit `.env.local` to git (`.gitignore` covers this).
- Rotate `ANTHROPIC_API_KEY` immediately if accidentally exposed.
- Consider adding a `x-trade-wire-secret` header check in v1.1 so only our frontend can call `/api/tariff`.
