# Trade Wire v1.0 — Deploy Guide

Copy-paste commands for every deployment scenario.

---

## ① Fresh Deploy to Vercel (recommended)

```bash
unzip ~/Downloads/"Trade Wire V1.0.zip" -d ~/ && \
cd ~/trade-wire-v1 && \
npm install && \
git init && git add . && \
git commit -m "feat: Trade Wire v1.0.0 — East Africa trade intelligence" && \
gh repo create trade-wire --public --source=. --remote=origin --push && \
npx vercel --prod
```

> **Before running:** Set your API key in Vercel dashboard →  
> `Settings → Environment Variables → ANTHROPIC_API_KEY = sk-ant-...`  
> Or pass it inline on first deploy: `ANTHROPIC_API_KEY=sk-ant-... npx vercel --prod`

---

## ② Deploy without GitHub (Vercel CLI only)

```bash
unzip ~/Downloads/"Trade Wire V1.0.zip" -d ~/ && \
cd ~/trade-wire-v1 && \
npm install && \
npx vercel --prod
```

---

## ③ Update an existing deployment (patch / hotfix)

```bash
unzip -o ~/Downloads/"Trade Wire V1.0.zip" -d $TMPDIR/tw10 && \
cp -r $TMPDIR/tw10/trade-wire-v1/src/         ~/trade-wire-v1/src/         && \
cp    $TMPDIR/tw10/trade-wire-v1/api/tariff.js ~/trade-wire-v1/api/         && \
cp    $TMPDIR/tw10/trade-wire-v1/package.json  ~/trade-wire-v1/             && \
cp    $TMPDIR/tw10/trade-wire-v1/vercel.json   ~/trade-wire-v1/             && \
cp    $TMPDIR/tw10/trade-wire-v1/CHANGELOG.md  ~/trade-wire-v1/             && \
cp -r $TMPDIR/tw10/trade-wire-v1/docs/         ~/trade-wire-v1/docs/        && \
cd ~/trade-wire-v1 && \
git add -A && \
git commit -m "feat: Trade Wire v1.0.0 — tariff engine, LeTaLink, AGOA suite" && \
git push
```

> Vercel auto-deploys on `git push` if the repo is linked in the Vercel dashboard.

---

## ④ Local development

```bash
cd ~/trade-wire-v1
cp .env.example .env.local
# Edit .env.local → add ANTHROPIC_API_KEY=sk-ant-...
npm run dev
# → http://localhost:5173
```

---

## ⑤ Manual build + preview before deploying

```bash
cd ~/trade-wire-v1 && \
npm run build && \
npm run preview
# → http://localhost:4173
```

---

## Environment Variables Reference

| Variable | Where to set | Value |
|----------|-------------|-------|
| `ANTHROPIC_API_KEY` | Vercel dashboard → Environment Variables | `sk-ant-api03-...` |

Get your key at: https://console.anthropic.com/settings/keys

---

## Post-Deploy Checklist

- [ ] Calculator returns results (test with "China" + "Electronics" + "50000")  
- [ ] Onboarding 4-step flow completes without errors  
- [ ] Ticker bar scrolls  
- [ ] Mobile layout at 375px (iPhone SE)  
- [ ] Set custom domain in Vercel → `tradewire.africa` or `tradewire.co.ke`  
- [ ] Add Privacy Policy link before collecting real emails  
- [ ] Enable Vercel Analytics (free tier)  
