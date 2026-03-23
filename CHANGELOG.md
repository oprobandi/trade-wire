# Changelog — Trade Wire

All notable changes to this project follow [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [1.0.0] — 2025-03-23 · Initial Release

### Added
- **AI Tariff Calculator** — Claude claude-sonnet-4-20250514 via `/api/tariff` Vercel serverless function.
  Full landed cost: import duty, VAT (16%), IDF (2.25%), RDL (1.5%), excise, total payable.
- **EAC / COMESA / AfCFTA / MFN regime detection** with preferential rate surfacing.
- **Required documents checklist** auto-generated per shipment (IDF, BoL, COO, KEBS PVoC, etc.).
- **Route comparison** — Sea/Mombasa, SGR ICD, JKIA Air Cargo with days + cost index.
- **Regulatory Alert** + **Cost-Saving Tip** per query, powered by Claude.
- **LeTaLink Logistics Hub** — cargo pooling marketplace UI with 6 live EAC/air routes,
  fill-level progress bars, M-Pesa settlement callout, partner transporter CTA.
- **AGOA Export Suite** section with $737M stat, Rules of Origin callout, 2028 extension banner.
- **2025 EAC Tariff Change Table** — 6 products with HS codes, old vs new rates, direction indicators.
- **Compliance Updates Panel** — digital docs, first-point entry, de minimis $50, AfCFTA Phase II.
- **4-step Onboarding** — role selection → trade profile (volume + corridors) → account form → plan picker.
- **3-tier Pricing** — Free (KES 0), Pro (KES 3,500/mo), Team (KES 9,500/mo).
- **Live Ticker Bar** — 12 trade data points, auto-scrolling, pauses on hover.
- **Animated East Africa Route Map** in hero — SVG with pulsing nodes, animated sea + land routes.
- **Stats Bar** — 55 markets, 8,200+ HS codes, 3 trade blocs, <2s query time.
- **Social Proof** — 3 named testimonials with specific outcomes ($savings, clearance time).
- **Floating Conversion Nudge** — appears at scroll >600px, dismissible.
- **Vercel Serverless API** at `/api/tariff.js` — proxies Anthropic with server-side key management.
- **Google Fonts** — Playfair Display + Manrope + JetBrains Mono.
- **Noise texture overlay**, geo grid background pattern, `radial-gradient` glows.
- **Mobile responsive** — all sections reflow at 768px / 600px breakpoints.
- `vercel.json` — SPA rewrite rules + build config.
- `.env.example` — `ANTHROPIC_API_KEY` documentation.
- `README.md` — 3-step deploy guide.

### Architecture Decisions
- See `docs/adr/` for all ADRs (ADR-001 through ADR-007).

### Known Limitations (v1.0)
- Calculator results are AI-generated estimates; not a substitute for a licensed clearing agent.
- Cargo pooling routes are UI mockups — backend matching engine is v1.1 scope (see TODO).
- No auth backend wired; onboarding form captures data locally only.
- No persistent storage; saved reports deferred to v1.1.

---

## [Unreleased] — Upcoming

### Planned for v1.1
- Supabase auth + user persistence (ADR-008 pending).
- Real cargo pool matching engine with slot reservation.
- HS Code lookup autocomplete (8,200+ codes).
- PDF export of tariff reports.
- M-Pesa STK push integration for Pro subscriptions.
- Swahili language toggle (ADR-009 pending).
- Email notification on KRA regulatory alerts.
