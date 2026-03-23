import { useState } from 'react';

const css = `
.onboard-overlay {
  position: fixed; inset: 0; z-index: 200;
  background: rgba(5,9,5,0.96);
  backdrop-filter: blur(20px);
  display: flex; flex-direction: column;
  animation: fadeIn 0.3s ease forwards;
}
.onboard-topbar {
  padding: 20px 40px;
  display: flex; align-items: center; justify-content: space-between;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
.onboard-logo { display: flex; align-items: center; gap: 10px; font-family: var(--font-serif); font-size: 18px; font-weight: 700; }
.onboard-logo-icon { width: 30px; height: 30px; background: var(--gold); border-radius: 7px; display: flex; align-items: center; justify-content: center; font-size: 15px; }
.onboard-prog-wrap { flex: 1; max-width: 360px; margin: 0 40px; }
.onboard-prog-track { height: 3px; background: var(--border); border-radius: 100px; overflow: hidden; }
.onboard-prog-fill { height: 100%; background: var(--gold); border-radius: 100px; transition: width 0.5s cubic-bezier(.16,1,.3,1); }
.onboard-step-indicator { font-size: 11px; color: var(--muted); margin-top: 6px; font-family: var(--font-mono); text-align: center; }
.onboard-close-btn { background: none; border: 1px solid var(--border-hi); color: var(--muted); border-radius: var(--r-md); padding: 7px 14px; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: var(--font-sans); }
.onboard-close-btn:hover { color: var(--text); border-color: var(--text); }
.onboard-body { flex: 1; display: flex; align-items: center; justify-content: center; padding: 32px 24px; overflow-y: auto; }
.onboard-card { width: 100%; max-width: 540px; animation: stepIn 0.45s cubic-bezier(.16,1,.3,1) forwards; }
.ob-kicker { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--gold); margin-bottom: 10px; }
.ob-title { font-family: var(--font-serif); font-size: clamp(26px,4vw,34px); font-weight: 900; letter-spacing: -0.8px; margin-bottom: 8px; }
.ob-sub { font-size: 15px; color: var(--muted); margin-bottom: 30px; line-height: 1.6; }
.ob-opt-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.ob-opt { background: var(--surface); border: 1px solid var(--border-hi); border-radius: var(--r-lg); padding: 18px 14px; text-align: center; cursor: pointer; transition: all 0.2s; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.ob-opt:hover, .ob-opt.sel { border-color: var(--gold); background: var(--gold-dim); }
.ob-opt.sel .ob-opt-ico { background: var(--gold); }
.ob-opt-ico { width: 40px; height: 40px; background: var(--raised); border-radius: var(--r-md); display: flex; align-items: center; justify-content: center; font-size: 18px; transition: background 0.2s; }
.ob-opt-name { font-size: 13px; font-weight: 700; }
.ob-opt-desc { font-size: 11px; color: var(--muted); }
.ob-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.ob-chip { padding: 10px 20px; background: var(--surface); border: 1px solid var(--border-hi); border-radius: var(--r-md); font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: var(--font-sans); }
.ob-chip:hover, .ob-chip.sel { background: var(--gold-dim); border-color: var(--gold); color: var(--gold); }
.ob-form { display: flex; flex-direction: column; gap: 14px; }
.ob-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.ob-plan-list { display: flex; flex-direction: column; gap: 10px; }
.ob-plan { background: var(--surface); border: 1px solid var(--border-hi); border-radius: var(--r-lg); padding: 18px 20px; cursor: pointer; transition: all 0.2s; }
.ob-plan:hover, .ob-plan.sel { border-color: var(--gold); background: var(--gold-dim); }
.ob-plan-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
.ob-plan-name { font-size: 14px; font-weight: 700; }
.ob-plan-price { font-family: var(--font-mono); font-size: 13px; color: var(--gold); }
.ob-plan-desc { font-size: 12px; color: var(--muted); }
.ob-plan-badge { font-size: 10px; font-weight: 700; padding: 2px 8px; background: var(--gold); color: #050905; border-radius: 100px; }
.ob-nav { display: flex; justify-content: space-between; align-items: center; margin-top: 28px; }
.ob-back { background: transparent; border: 1px solid var(--border-hi); color: var(--muted); border-radius: var(--r-md); padding: 12px 22px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: var(--font-sans); }
.ob-back:hover { color: var(--text); border-color: var(--text); }
.ob-next { background: var(--gold); color: #050905; border: none; border-radius: var(--r-md); padding: 13px 28px; font-size: 14px; font-weight: 800; cursor: pointer; transition: all 0.2s; font-family: var(--font-sans); }
.ob-next:hover { background: var(--gold-hi); transform: translateY(-1px); }
.ob-next:disabled { opacity: 0.4; cursor: default; transform: none; }
.success-overlay { position: fixed; inset: 0; z-index: 200; background: var(--void); display: flex; align-items: center; justify-content: center; padding: 40px; animation: fadeIn 0.4s ease forwards; }
.success-card { max-width: 560px; text-align: center; animation: fadeUp 0.7s cubic-bezier(.16,1,.3,1) forwards; }
.success-ico { width: 72px; height: 72px; background: var(--green-dim); border: 2px solid var(--green-border); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 30px; margin: 0 auto 28px; }
.success-title { font-family: var(--font-serif); font-size: 36px; font-weight: 900; letter-spacing: -1px; margin-bottom: 12px; }
.success-sub { font-size: 16px; color: var(--muted); margin-bottom: 36px; line-height: 1.65; }
.success-pills { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-bottom: 36px; }
.success-pill { padding: 6px 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 100px; font-size: 12px; color: var(--text); display: flex; align-items: center; gap: 6px; }
.success-pill::before { content: '✓'; color: var(--green); font-size: 10px; font-weight: 700; }
@media(max-width:600px){ .onboard-topbar { padding: 14px 20px; } .ob-opt-grid { grid-template-columns: 1fr; } .ob-form-row { grid-template-columns: 1fr; } .onboard-prog-wrap { margin: 0 16px; } }
`;

const ROLES = [
  { icon: '📦', name: 'Importer', desc: 'Bring goods into Kenya' },
  { icon: '✈️', name: 'Exporter', desc: 'Send Kenyan goods abroad' },
  { icon: '🚚', name: 'Clearing Agent', desc: 'Customs for clients' },
  { icon: '🏭', name: 'Manufacturer', desc: 'Import raw materials' },
  { icon: '💼', name: 'Trader / Broker', desc: 'Buy & sell across borders' },
  { icon: '📊', name: 'Finance / Compliance', desc: 'Cost & regulatory control' },
];
const VOLUMES = ['< $10K/mo', '$10K–50K', '$50K–200K', '$200K–1M', '> $1M'];
const CORRIDORS = ['🇨🇳 China', '🇮🇳 India', '🇦🇪 UAE', '🇺🇸 USA (AGOA)', '🇩🇪 Europe', '🇿🇦 South Africa', '🇹🇿 EAC Region', '🌍 Pan-Africa'];
const PLANS = [
  { name: 'Free', price: 'KES 0/mo', desc: 'Unlimited tariff queries · 5 saved reports · EAC + COMESA', badge: null },
  { name: 'Pro', price: 'KES 3,500/mo', desc: 'All features · Document automation · AGOA suite · Cargo pooling', badge: 'Most Popular' },
  { name: 'Team', price: 'KES 9,500/mo', desc: 'Pro + 5 users · Clearing agent integration · Priority support', badge: null },
];
const UNLOCK_FEATURES = ['Tariff Calculator','HS Code Lookup','EAC Rate Tables','COMESA Rates','AfCFTA Schedules','Document Suite','Route Optimizer','KRA Alerts','Cargo Pooling','AGOA Suite'];

export default function Onboarding({ onClose, onDone }) {
  const [step, setStep]   = useState(1);
  const [done, setDone]   = useState(false);
  const [form, setForm]   = useState({ role:'', volume:'', corridors:[], name:'', email:'', company:'', phone:'', kraPin:'', plan:'Free' });
  const upd = (k,v) => setForm(f => ({...f,[k]:v}));
  const toggleC = (c) => { const cur=form.corridors; upd('corridors', cur.includes(c)?cur.filter(x=>x!==c):[...cur,c]); };
  const canNext = () => { if(step===1)return!!form.role; if(step===2)return!!form.volume; if(step===3)return!!form.name&&!!form.email; return true; };
  const next = () => { if(step<4) setStep(s=>s+1); else setDone(true); };
  const back = () => { if(step>1) setStep(s=>s-1); else onClose(); };

  if (done) return (
    <>
      <style>{css}</style>
      <div className="success-overlay">
        <div className="success-card">
          <div className="success-ico">✅</div>
          <h1 className="success-title">Welcome to Trade Wire{form.name ? `, ${form.name.split(' ')[0]}` : ''}!</h1>
          <p className="success-sub">
            Your workspace is live. Confirmation sent to{' '}
            <strong style={{color:'var(--gold)'}}>{form.email||'your inbox'}</strong>.{' '}
            Plan: <strong style={{color:'var(--green)'}}>{form.plan}</strong>.
          </p>
          <div className="success-pills">
            {UNLOCK_FEATURES.map(f => <span className="success-pill" key={f}>{f}</span>)}
          </div>
          <button className="btn btn-gold btn-lg" style={{width:'100%'}} onClick={onDone}>Open My Dashboard →</button>
          <p style={{fontSize:12,color:'var(--muted)',marginTop:16}}>🌍 Nairobi · Mombasa · Kampala · Dar es Salaam · Kigali</p>
        </div>
      </div>
    </>
  );

  return (
    <>
      <style>{css}</style>
      <div className="onboard-overlay">
        <div className="onboard-topbar">
          <div className="onboard-logo"><div className="onboard-logo-icon">🛤️</div>Trade Wire</div>
          <div className="onboard-prog-wrap">
            <div className="onboard-prog-track"><div className="onboard-prog-fill" style={{width:`${(step/4)*100}%`}}/></div>
            <div className="onboard-step-indicator">Step {step} of 4</div>
          </div>
          <button className="onboard-close-btn" onClick={onClose}>✕ Close</button>
        </div>

        <div className="onboard-body">
          <div className="onboard-card" key={step}>

            {step===1 && <>
              <div className="ob-kicker">Step 1 — Your Role</div>
              <h2 className="ob-title">How do you use trade?</h2>
              <p className="ob-sub">We'll tailor Trade Wire to what matters most for your business.</p>
              <div className="ob-opt-grid">
                {ROLES.map(r => (
                  <div key={r.name} className={`ob-opt ${form.role===r.name?'sel':''}`} onClick={()=>upd('role',r.name)}>
                    <div className="ob-opt-ico">{r.icon}</div>
                    <div className="ob-opt-name">{r.name}</div>
                    <div className="ob-opt-desc">{r.desc}</div>
                  </div>
                ))}
              </div>
            </>}

            {step===2 && <>
              <div className="ob-kicker">Step 2 — Trade Profile</div>
              <h2 className="ob-title">Tell us about your trade.</h2>
              <p className="ob-sub">Helps us recommend the right routes and cargo pooling opportunities for you.</p>
              <div className="field-label" style={{marginBottom:10}}>Monthly Trade Value</div>
              <div className="ob-chips" style={{marginBottom:24}}>
                {VOLUMES.map(v => <div key={v} className={`ob-chip ${form.volume===v?'sel':''}`} onClick={()=>upd('volume',v)}>{v}</div>)}
              </div>
              <div className="field-label" style={{marginBottom:10}}>Primary Corridors <span style={{color:'var(--muted)',fontWeight:400,textTransform:'none',letterSpacing:0}}>(select all that apply)</span></div>
              <div className="ob-chips">
                {CORRIDORS.map(c => <div key={c} className={`ob-chip ${form.corridors.includes(c)?'sel':''}`} onClick={()=>toggleC(c)}>{c}</div>)}
              </div>
            </>}

            {step===3 && <>
              <div className="ob-kicker">Step 3 — Create Your Account</div>
              <h2 className="ob-title">Almost there.</h2>
              <p className="ob-sub">No credit card required. Free forever for core features.</p>
              <div className="ob-form">
                <div className="ob-form-row">
                  <div className="field"><label className="field-label">Full Name</label><input className="field-input" placeholder="Your name" value={form.name} onChange={e=>upd('name',e.target.value)}/></div>
                  <div className="field"><label className="field-label">Company Name</label><input className="field-input" placeholder="e.g. Uzuri Exports Ltd" value={form.company} onChange={e=>upd('company',e.target.value)}/></div>
                </div>
                <div className="field"><label className="field-label">Business Email</label><input className="field-input" type="email" placeholder="you@company.co.ke" value={form.email} onChange={e=>upd('email',e.target.value)}/></div>
                <div className="ob-form-row">
                  <div className="field"><label className="field-label">Phone (M-Pesa / Alerts)</label><input className="field-input" type="tel" placeholder="+254 7XX XXX XXX" value={form.phone} onChange={e=>upd('phone',e.target.value)}/></div>
                  <div className="field"><label className="field-label">KRA PIN (optional)</label><input className="field-input" placeholder="P05..." value={form.kraPin} onChange={e=>upd('kraPin',e.target.value)}/></div>
                </div>
              </div>
            </>}

            {step===4 && <>
              <div className="ob-kicker">Step 4 — Choose Your Plan</div>
              <h2 className="ob-title">Pick your workspace.</h2>
              <p className="ob-sub">Start free and upgrade as your volume grows. M-Pesa & card accepted. Cancel anytime.</p>
              <div className="ob-plan-list">
                {PLANS.map(p => (
                  <div key={p.name} className={`ob-plan ${form.plan===p.name?'sel':''}`} onClick={()=>upd('plan',p.name)}>
                    <div className="ob-plan-row">
                      <span className="ob-plan-name">{p.name}</span>
                      <div style={{display:'flex',gap:8,alignItems:'center'}}>
                        {p.badge && <span className="ob-plan-badge">{p.badge}</span>}
                        <span className="ob-plan-price">{p.price}</span>
                      </div>
                    </div>
                    <div className="ob-plan-desc">{p.desc}</div>
                  </div>
                ))}
              </div>
              <div className="alert alert-green" style={{marginTop:16}}>
                <span className="alert-icon">💡</span>
                <span>All plans include a <strong>14-day free trial</strong> of Pro features. No commitment.</span>
              </div>
            </>}

            <div className="ob-nav">
              <button className="ob-back" onClick={back}>← Back</button>
              <button className="ob-next" disabled={!canNext()} onClick={next}>
                {step===4 ? 'Launch My Workspace →' : 'Continue →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
