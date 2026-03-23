const TESTIMONIALS = [
  {
    stars: 5,
    quote: 'The AGOA compliance suite alone saved us KES 3.2M in rejected shipments last quarter. The real-time tariff alerts are genuinely game-changing.',
    name: 'James Mwangi',
    role: 'CEO, Uzuri Textile Exports Ltd',
    initials: 'JM',
  },
  {
    stars: 5,
    quote: 'We reduced Mombasa clearance time from 7 days to under 36 hours using the SGR routing suggestions and document checklist. Incredible ROI.',
    name: 'Alice Ochieng',
    role: 'Logistics Manager, Nairobi Auto Imports',
    initials: 'AO',
  },
  {
    stars: 5,
    quote: 'Found out we qualified for 0% duty on lithium batteries. That\'s money we\'ve been paying unnecessarily for 2 years. Trade Wire paid for itself in day one.',
    name: 'Peter Kimani',
    role: 'Director, Solar Solutions East Africa',
    initials: 'PK',
  },
];

const STEPS = [
  { n: '01', t: 'Try the Calculator', d: 'No account needed. Get full tariff intelligence, route options, and document requirements for any shipment — right now.' },
  { n: '02', t: 'Build Your Profile', d: 'Tell us your business type and trade corridors. 90 seconds to a personalized workspace.' },
  { n: '03', t: 'Join the Network', d: 'Pool cargo with verified traders. Invite your clearing agent and finance team for free.' },
  { n: '04', t: 'Import with Confidence', d: 'Full landed cost, compliance alerts, route recommendations, and document generation — every shipment.' },
];

const css = `
.social-section { padding: 80px 40px; }
.social-header { text-align: center; margin-bottom: 48px; }
.social-header h2 { margin-bottom: 10px; }
.testimonials-grid {
  display: grid; grid-template-columns: repeat(3,1fr);
  gap: 16px; max-width: 1100px; margin: 0 auto;
}
.testi-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-xl); padding: 28px;
  transition: all 0.3s;
}
.testi-card:hover { border-color: var(--border-hi); transform: translateY(-3px); }
.stars { display: flex; gap: 3px; margin-bottom: 14px; font-size: 13px; }
.testi-quote { font-size: 14px; color: var(--muted); line-height: 1.7; margin-bottom: 20px; font-style: italic; }
.testi-author { display: flex; align-items: center; gap: 12px; }
.testi-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  background: var(--gold-dim);
  border: 1px solid rgba(212,160,48,0.2);
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-serif); font-size: 13px; font-weight: 700; color: var(--gold);
  flex-shrink: 0;
}
.testi-name { font-size: 13px; font-weight: 700; }
.testi-role { font-size: 11px; color: var(--muted); margin-top: 2px; }

/* How it works */
.how-section {
  padding: 80px 40px;
  background: var(--surface);
  border-top: 1px solid var(--border);
}
.how-header { text-align: center; margin-bottom: 56px; }
.how-header h2 { margin-bottom: 10px; }
.steps-row {
  display: grid; grid-template-columns: repeat(4,1fr);
  gap: 0; max-width: 900px; margin: 0 auto;
  position: relative;
}
.steps-row::before {
  content:'';
  position:absolute; top:23px; left:10%; right:10%;
  height:1px;
  background:linear-gradient(90deg,transparent,var(--border),var(--border),transparent);
}
.step-item { padding: 20px 16px; text-align: center; position: relative; }
.step-num {
  width: 46px; height: 46px;
  background: var(--void);
  border: 2px solid var(--border-hi);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--gold);
  margin: 0 auto 16px;
  position: relative; z-index: 1;
}
.step-title { font-size: 14px; font-weight: 700; margin-bottom: 7px; font-family: var(--font-sans); }
.step-desc  { font-size: 12px; color: var(--muted); line-height: 1.6; }

/* Pricing */
.pricing-section { padding: 80px 40px; }
.pricing-header { text-align:center; margin-bottom: 48px; }
.pricing-grid {
  display: grid; grid-template-columns: repeat(3,1fr);
  gap: 16px; max-width: 900px; margin: 0 auto;
}
.plan-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-xl); padding: 28px;
  transition: all 0.2s; position: relative; overflow: hidden;
}
.plan-card.featured {
  border-color: rgba(212,160,48,0.3);
  background: linear-gradient(160deg, rgba(212,160,48,0.06), var(--surface));
}
.plan-badge {
  position: absolute; top: 16px; right: 16px;
  padding: 3px 10px; border-radius: 100px;
  font-size: 10px; font-weight: 700;
  background: var(--gold); color: #050905;
}
.plan-name { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); margin-bottom: 12px; }
.plan-price {
  font-family: var(--font-serif); font-size: 36px; font-weight: 900;
  color: var(--text); letter-spacing: -1px; margin-bottom: 4px;
}
.plan-price span { font-size: 14px; font-weight: 400; color: var(--muted); letter-spacing: 0; }
.plan-desc { font-size: 13px; color: var(--muted); margin-bottom: 20px; line-height: 1.5; }
.plan-features { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
.plan-feat {
  display: flex; align-items: center; gap: 8px;
  font-size: 13px; color: var(--text);
}
.plan-feat::before { content: '✓'; color: var(--green); font-size: 11px; font-weight: 700; flex-shrink: 0; }
.plan-feat.dim { color: var(--muted); }
.plan-feat.dim::before { content: '—'; color: var(--faint); }

@media(max-width:900px){
  .social-section, .how-section, .pricing-section { padding: 56px 20px; }
  .testimonials-grid { grid-template-columns: 1fr; }
  .steps-row { grid-template-columns: 1fr 1fr; }
  .steps-row::before { display:none; }
  .pricing-grid { grid-template-columns: 1fr; max-width: 400px; }
}
`;

export default function SocialAndHow({ onStartOnboard }) {
  return (
    <>
      <style>{css}</style>

      {/* Testimonials */}
      <section className="social-section">
        <div className="social-header">
          <div className="label" style={{ marginBottom: 10 }}>Trusted by East Africa's Traders</div>
          <h2>From Mombasa to Kigali — they switched to Trade Wire</h2>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map(t => (
            <div className="testi-card" key={t.name}>
              <div className="stars">
                {'★★★★★'.split('').map((s, i) => (
                  <span key={i} style={{ color: 'var(--gold)' }}>{s}</span>
                ))}
              </div>
              <p className="testi-quote">"{t.quote}"</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.initials}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="how-section">
        <div className="how-header">
          <div className="label" style={{ marginBottom: 10 }}>Simple by Design</div>
          <h2>Up and running in 4 steps</h2>
          <p className="muted" style={{ marginTop: 8, fontSize: 15 }}>Start using Trade Wire in minutes, not days.</p>
        </div>
        <div className="steps-row">
          {STEPS.map(s => (
            <div className="step-item" key={s.n}>
              <div className="step-num">{s.n}</div>
              <div className="step-title">{s.t}</div>
              <div className="step-desc">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing-section" id="pricing">
        <div className="pricing-header">
          <div className="label" style={{ marginBottom: 10 }}>Pricing</div>
          <h2>Free to start. Scales with your trade.</h2>
          <p className="muted" style={{ marginTop: 8, fontSize: 15 }}>M-Pesa & card accepted. Cancel anytime.</p>
        </div>
        <div className="pricing-grid">
          <div className="plan-card">
            <div className="plan-name">Free</div>
            <div className="plan-price">KES 0 <span>/ mo</span></div>
            <div className="plan-desc">For individuals & small traders getting started</div>
            <div className="plan-features">
              <div className="plan-feat">Unlimited tariff queries</div>
              <div className="plan-feat">5 saved reports / month</div>
              <div className="plan-feat">EAC + COMESA rate tables</div>
              <div className="plan-feat">Basic route comparison</div>
              <div className="plan-feat dim">Document automation</div>
              <div className="plan-feat dim">Regulatory alerts</div>
            </div>
            <button className="btn btn-ghost" style={{ width:'100%' }} onClick={onStartOnboard}>
              Get Started Free
            </button>
          </div>

          <div className="plan-card featured">
            <div className="plan-badge">Most Popular</div>
            <div className="plan-name">Pro</div>
            <div className="plan-price">KES 3,500 <span>/ mo</span></div>
            <div className="plan-desc">For active importers & exporters</div>
            <div className="plan-features">
              <div className="plan-feat">Unlimited reports & queries</div>
              <div className="plan-feat">Document automation suite</div>
              <div className="plan-feat">KRA / EAC alert engine</div>
              <div className="plan-feat">AGOA compliance tools</div>
              <div className="plan-feat">Cargo pooling access</div>
              <div className="plan-feat">API access (500 calls/mo)</div>
            </div>
            <button className="btn btn-gold" style={{ width:'100%' }} onClick={onStartOnboard}>
              Start 14-Day Free Trial
            </button>
          </div>

          <div className="plan-card">
            <div className="plan-name">Team</div>
            <div className="plan-price">KES 9,500 <span>/ mo</span></div>
            <div className="plan-desc">For logistics firms & trade desks</div>
            <div className="plan-features">
              <div className="plan-feat">Everything in Pro</div>
              <div className="plan-feat">5 team members</div>
              <div className="plan-feat">Clearing agent integration</div>
              <div className="plan-feat">Custom HS code library</div>
              <div className="plan-feat">Dedicated onboarding</div>
              <div className="plan-feat">API (unlimited calls)</div>
            </div>
            <button className="btn btn-ghost" style={{ width:'100%' }} onClick={onStartOnboard}>
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
