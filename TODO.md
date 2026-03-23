# Trade Wire — TODO & Roadmap

Legend: `[ ]` todo · `[~]` in progress · `[x]` done · `[!]` blocked

---

## 🔴 v1.0 — Launch Blockers (before going live)

- [x] AI tariff calculator with Vercel serverless API proxy
- [x] EAC / COMESA / AfCFTA / MFN rate detection
- [x] Landed cost breakdown (duty + VAT + IDF + RDL + excise)
- [x] Document checklist per shipment
- [x] Route comparison (sea / SGR / air)
- [x] Regulatory alert + savings tip per query
- [x] 4-step onboarding flow with role + plan selection
- [x] LeTaLink logistics hub UI
- [x] AGOA suite section
- [x] 2025 EAC tariff change table
- [x] Floating conversion nudge
- [x] Mobile responsive layout
- [x] vercel.json + .env.example
- [ ] **Set `ANTHROPIC_API_KEY` in Vercel dashboard** ← deploy blocker
- [ ] **Connect custom domain** (tradewire.africa or .co.ke)
- [ ] **Privacy Policy page** — required before collecting emails
- [ ] **Terms of Service page**

---

## 🟡 v1.1 — Post-Launch (Month 1)

### Auth & User Accounts
- [ ] Supabase project setup (ADR-008)
- [ ] Email/password sign-up with magic link option
- [ ] Google OAuth via Supabase
- [ ] User profile persistence (role, corridors, saved reports)
- [ ] KRA PIN verification stub

### Calculator Enhancements
- [ ] HS Code lookup autocomplete (8,200+ KRA codes database)
- [ ] Export direction (Kenya → abroad) with EAC/AGOA rates
- [ ] PDF export of tariff report (react-pdf or Puppeteer)
- [ ] Save report to user dashboard
- [ ] Batch calculator (multiple products in one request)
- [ ] Rate accuracy disclaimer + "Report an error" link

### Cargo Pooling Backend
- [ ] Supabase table: `routes`, `slots`, `bookings`
- [ ] Real slot availability API
- [ ] Slot reservation flow with confirmation email
- [ ] M-Pesa STK push for booking deposit (Daraja API — ADR-010)
- [ ] Transporter onboarding form + KRA verification

### Payments
- [ ] Stripe integration for international cards
- [ ] M-Pesa recurring billing via Safaricom Daraja v3
- [ ] Subscription management dashboard

---

## 🟢 v1.2 — Growth Features (Month 2–3)

### Alerts & Notifications
- [ ] Email digest: weekly tariff changes relevant to user's corridors
- [ ] SMS alerts via Africa's Talking for critical KRA updates
- [ ] In-app notification bell
- [ ] Webhook API for enterprise integrations

### AGOA Suite (full)
- [ ] Rules of Origin (RoO) compliance checker per product
- [ ] Certificate of Origin digital request form
- [ ] AGOA-eligible product catalogue (KRA + USITC cross-reference)
- [ ] US buyer directory integration

### Document Automation
- [ ] Auto-generate Import Declaration Form (IDF)
- [ ] Customs Entry C17 template
- [ ] Packing List generator
- [ ] Certificate of Origin template (EAC / AfCFTA / AGOA)
- [ ] KEBS Pre-Export Verification of Conformity (PVoC) checklist

### Compliance Vault
- [ ] KRA gazette scraper (new tariff amendments → database)
- [ ] EAC Council decision tracker
- [ ] Searchable compliance history

---

## 🔵 v1.3 — Platform (Month 4–6)

- [ ] Swahili language toggle (ADR-009)
- [ ] Trade Network marketplace (verified agents, forwarders)
- [ ] Digital escrow for buyer-supplier transactions
- [ ] API tier for enterprise / clearing agent integrations
- [ ] White-label option for freight forwarder firms
- [ ] Mobile app (React Native) — Nairobi-first

---

## 🧹 Tech Debt

- [ ] Replace emoji favicon with proper SVG icon set
- [ ] Extract inline `<style>` tags to CSS modules or Tailwind
- [ ] Add error boundaries around Calculator and Onboarding
- [ ] Add React.lazy + Suspense for above-fold perf
- [ ] Lighthouse audit — target 90+ performance score
- [ ] Add unit tests for tariff API (Vitest)
- [ ] Rate-limit `/api/tariff` by IP (Upstash Redis)
- [ ] Add `robots.txt` + `sitemap.xml`
- [ ] OG image for social sharing

---

## 💡 Backlog / Ideas

- Mombasa Port live dwell time feed (KPA API if available)
- SGR freight schedule integration (Kenya Railways API)
- Currency converter (KES/USD/EUR/CNY) inline in calculator
- "Compare two products" side-by-side calculator
- Broker/agent referral program
- Community forum for traders (EAC regulations Q&A)
- Integration with KenTrade Single Window
