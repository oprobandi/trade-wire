# 🛤️ Trade Wire v1.0
**East Africa's Intelligent Trade Command Center**

> Real-time tariff intelligence · Shared logistics marketplace · AGOA compliance suite · AI-powered duty calculator

---

## Deploy to Vercel in 3 steps

### 1. Clone & install
```bash
git clone <your-repo>
cd trade-wire-v1
npm install
```

### 2. Set environment variable
In your [Vercel project dashboard](https://vercel.com) → Settings → Environment Variables:

| Key | Value |
|-----|-------|
| `ANTHROPIC_API_KEY` | `sk-ant-...` (your key from [console.anthropic.com](https://console.anthropic.com)) |

Or for local development:
```bash
cp .env.example .env.local
# Edit .env.local with your API key
npm run dev
```

### 3. Deploy
```bash
npx vercel --prod
```

Or connect your GitHub repo in the Vercel dashboard for automatic deployments.

---

## Tech Stack
- **Framework**: React 18 + Vite
- **Styling**: Pure CSS (no Tailwind dependency — ships fast)
- **AI Engine**: Anthropic Claude claude-sonnet-4-20250514 via Vercel serverless function
- **Fonts**: Playfair Display · Manrope · JetBrains Mono (Google Fonts)
- **Deployment**: Vercel (zero config)

## Features
- ✅ Live AI tariff calculator — EAC, COMESA, AfCFTA, MFN rates
- ✅ Shared logistics cargo pooling marketplace (LeTaLink)
- ✅ AGOA export compliance suite
- ✅ 2025 EAC regulatory updates & tariff change tracker
- ✅ 4-step personalized onboarding
- ✅ No signup required to use calculator
- ✅ M-Pesa payment mention for Kenya-first UX
- ✅ Mobile responsive

## Project Structure
```
trade-wire-v1/
├── api/
│   └── tariff.js          # Vercel serverless — Anthropic proxy
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css
│   └── components/
│       ├── Nav.jsx
│       ├── Ticker.jsx
│       ├── Hero.jsx
│       ├── Calculator.jsx
│       ├── LogisticsHub.jsx
│       ├── Features.jsx
│       ├── Compliance.jsx
│       ├── SocialProof.jsx
│       ├── HowItWorks.jsx
│       ├── Onboarding.jsx
│       └── Footer.jsx
├── public/
│   └── favicon.svg
├── index.html
├── vite.config.js
├── vercel.json
└── .env.example
```

---

*Trade Wire v1.0 — Built for Kenya. Ready for Africa.*
