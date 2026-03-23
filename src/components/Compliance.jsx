const TARIFF_CHANGES = [
  { product: 'Mobile Phones', hs: '8517.13/14', rate: '35%', prev: '25%', dir: 'up' },
  { product: 'Lithium-Ion Batteries', hs: '8507.60', rate: '0%', prev: '25%', dir: 'down' },
  { product: 'Refined Edible Oils', hs: 'Various', rate: '25%', prev: '35%', dir: 'down' },
  { product: 'Ceramic Tiles', hs: '7308.90.10', rate: '35%', prev: '25%', dir: 'up' },
  { product: 'Solar Panels (inputs)', hs: '8541.40', rate: '0%', prev: '10%', dir: 'down' },
  { product: 'Passenger Vehicles', hs: '8703', rate: '25%', prev: '25%', dir: 'same' },
];

const COMPLIANCE_ITEMS = [
  {
    icon: '✅', color: 'var(--green)',
    title: 'Digital Documentation Legalized',
    desc: 'Electronic records now have full legal equivalence with paper documents under Section 187 of the 2025 Customs Management Act amendments.'
  },
  {
    icon: '🔄', color: 'var(--gold)',
    title: 'First-Point Entry Customs Active',
    desc: 'Cross-border customs officers deployed at first port of entry, reducing dwell times and redundant inspections across EAC borders.'
  },
  {
    icon: '📦', color: 'var(--gold)',
    title: 'De Minimis Raised to $50',
    desc: 'No duty collected on imports valued at USD 50 or less — up from $1.50. Significant benefit for e-commerce sample shipments.'
  },
  {
    icon: '🌍', color: 'var(--green)',
    title: 'AfCFTA Phase II Active',
    desc: 'Additional product categories under the African Continental Free Trade Area now eligible for preferential rates. Check if your goods qualify.'
  },
];

const css = `
.compliance-section {
  padding: 80px 40px;
  background: var(--surface);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}
.compliance-inner { max-width: 1100px; margin: 0 auto; }
.compliance-grid {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 48px; margin-top: 48px; align-items: start;
}
.compliance-list { display: flex; flex-direction: column; gap: 12px; }
.compliance-item {
  background: var(--raised);
  border: 1px solid var(--border);
  border-radius: var(--r-md); padding: 18px 20px;
  display: flex; gap: 14px; align-items: flex-start;
}
.compliance-item-icon {
  width: 36px; height: 36px;
  border-radius: var(--r-md);
  display: flex; align-items: center; justify-content: center;
  font-size: 16px; flex-shrink: 0;
}
.compliance-item h4 { font-size: 14px; font-weight: 700; font-family: var(--font-sans); margin-bottom: 5px; }
.compliance-item p  { font-size: 13px; color: var(--muted); line-height: 1.55; }

/* Tariff table */
.tariff-panel {
  background: var(--raised);
  border: 1px solid var(--border);
  border-radius: var(--r-xl); overflow: hidden;
}
.tariff-panel-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  background: var(--void);
  display: flex; align-items: center; justify-content: space-between;
}
.tariff-panel-title { font-size: 14px; font-weight: 700; font-family: var(--font-sans); }
.tariff-row {
  padding: 14px 20px;
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
}
.tariff-row:last-child { border-bottom: none; }
.tariff-row:hover { background: var(--surface); }
.tariff-name { font-size: 13px; font-weight: 600; color: var(--text); }
.tariff-hs   { font-size: 10px; color: var(--muted); font-family: var(--font-mono); margin-top: 2px; }
.tariff-rate { font-family: var(--font-mono); font-size: 16px; font-weight: 700; text-align: right; }
.tariff-prev { font-size: 10px; color: var(--muted); text-align: right; margin-top: 2px; }
.dir-up   { color: var(--red); }
.dir-down { color: var(--green); }
.dir-same { color: var(--muted); }

/* AGOA call-out */
.agoa-callout {
  margin-top: 48px;
  background: linear-gradient(135deg, rgba(61,184,104,0.07), var(--raised));
  border: 1px solid var(--green-border);
  border-radius: var(--r-xl); padding: 32px 36px;
  display: flex; gap: 32px; align-items: center;
}
.agoa-flag { font-size: 48px; flex-shrink: 0; }
.agoa-content h3 { font-family: var(--font-sans); font-size: 18px; font-weight: 700; margin-bottom: 8px; }
.agoa-content p  { font-size: 14px; color: var(--muted); line-height: 1.6; }
.agoa-stats {
  display: flex; gap: 24px; margin-top: 16px; flex-wrap: wrap;
}
.agoa-stat .num { font-family: var(--font-serif); font-size: 26px; font-weight: 900; color: var(--green); letter-spacing: -0.5px; }
.agoa-stat .lbl { font-size: 11px; color: var(--muted); }

@media(max-width:900px){
  .compliance-section { padding: 56px 20px; }
  .compliance-grid { grid-template-columns: 1fr; }
  .agoa-callout { flex-direction: column; }
}
`;

export default function Compliance({ onStartOnboard }) {
  return (
    <>
      <style>{css}</style>
      <section className="compliance-section" id="compliance">
        <div className="compliance-inner">
          <div className="label" style={{ marginBottom: 10 }}>Regulatory Intelligence</div>
          <h2>2025 EAC Compliance — Always Current</h2>
          <p className="muted" style={{ marginTop: 8, fontSize: 15, maxWidth: 620 }}>
            Trade Wire tracks the East African Community Customs Management Act, KRA gazette notices,
            and AGOA requirements in real time — so you don't have to.
          </p>

          <div className="compliance-grid">
            {/* Left — regulatory updates */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>
                Key 2025 Regulatory Updates
              </h3>
              <div className="compliance-list">
                {COMPLIANCE_ITEMS.map(item => (
                  <div className="compliance-item" key={item.title}>
                    <div className="compliance-item-icon" style={{ background: item.color + '18' }}>
                      {item.icon}
                    </div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — tariff changes */}
            <div className="tariff-panel">
              <div className="tariff-panel-header">
                <span className="tariff-panel-title">EAC Gazette Tariff Changes 2025</span>
                <span className="badge badge-gold" style={{ fontSize: 10 }}>KRA Verified</span>
              </div>

              {TARIFF_CHANGES.map(t => (
                <div className="tariff-row" key={t.product}>
                  <div>
                    <div className="tariff-name">{t.product}</div>
                    <div className="tariff-hs">HS {t.hs}</div>
                  </div>
                  <div>
                    <div className={`tariff-rate ${t.dir === 'up' ? 'dir-up' : t.dir === 'down' ? 'dir-down' : 'dir-same'}`}>
                      {t.rate}
                      {' '}
                      {t.dir === 'up' ? '↑' : t.dir === 'down' ? '↓' : '→'}
                    </div>
                    <div className="tariff-prev">was {t.prev}</div>
                  </div>
                </div>
              ))}

              <div style={{ padding: '16px 20px' }}>
                <button
                  style={{ width:'100%', padding:'12px', background:'var(--surface)', border:'1px solid var(--border-hi)', color:'var(--text)', borderRadius:'var(--r-md)', fontFamily:'var(--font-sans)', fontSize:13, fontWeight:600, cursor:'pointer', transition:'all 0.2s' }}
                  onMouseOver={e => e.target.style.borderColor='var(--gold)'}
                  onMouseOut={e => e.target.style.borderColor='var(--border-hi)'}
                  onClick={onStartOnboard}
                >
                  View Full Tariff Database →
                </button>
              </div>
            </div>
          </div>

          {/* AGOA callout */}
          <div className="agoa-callout">
            <div className="agoa-flag">🇺🇸</div>
            <div className="agoa-content">
              <h3>AGOA Extended to 2028 — Is Your Business Ready?</h3>
              <p>
                Kenya's AGOA status protects <strong style={{ color: 'var(--green)' }}>$737M</strong> in annual exports and{' '}
                <strong style={{ color: 'var(--green)' }}>330,000+ jobs</strong>. Trade Wire's AGOA Export Suite
                helps you track Rules of Origin compliance, manage certificates, and access verified US buyers — all in one place.
              </p>
              <div className="agoa-stats">
                <div className="agoa-stat"><div className="num">$737M</div><div className="lbl">Kenya AGOA exports</div></div>
                <div className="agoa-stat"><div className="num">330k+</div><div className="lbl">Jobs protected</div></div>
                <div className="agoa-stat"><div className="num">2028</div><div className="lbl">Extended through</div></div>
              </div>
            </div>
            <div style={{ flexShrink: 0 }}>
              <button className="btn btn-gold" onClick={onStartOnboard}>
                Access AGOA Suite →
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
