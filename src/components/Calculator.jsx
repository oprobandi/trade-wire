import { useState } from 'react';

const ORIGINS = [
  'China', 'India', 'UAE / Dubai', 'USA', 'Germany', 'Turkey',
  'South Africa', 'Japan', 'UK', 'Italy', 'Brazil', 'Saudi Arabia',
  'Tanzania (EAC)', 'Uganda (EAC)', 'Rwanda (EAC)', 'Ethiopia (COMESA)',
  'Egypt (COMESA)', 'Zambia (COMESA)', 'DRC'
];

const PRODUCTS = [
  'Electronics & Components', 'Mobile Phones & Tablets',
  'Lithium-Ion Batteries', 'Machinery & Industrial Equipment',
  'Motor Vehicles & Spare Parts', 'Textiles & Apparel',
  'Pharmaceuticals & Medical Equipment', 'Food & Beverages',
  'Steel & Metal Products', 'Plastics & Rubber Products',
  'Agricultural Inputs & Fertilizers', 'Construction Materials',
  'Household Goods & Furniture', 'Solar Equipment & Panels',
  'Coffee & Tea (Export)', 'Cut Flowers (AGOA Export)',
];

const css = `
.calc-section {
  padding: 80px 40px;
  background: var(--surface);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}
.calc-header-row {
  display: flex; align-items: flex-end; justify-content: space-between;
  margin-bottom: 40px; flex-wrap: wrap; gap: 16px;
}
.calc-card {
  background: var(--raised);
  border: 1px solid var(--border);
  border-radius: var(--r-xl);
  overflow: hidden;
  max-width: 960px; margin: 0 auto;
}
.calc-topbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 24px;
  border-bottom: 1px solid var(--border);
  background: var(--void);
}
.calc-topbar-title { font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
.calc-body { padding: 28px; }
.calc-fields {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 12px; align-items: flex-end;
  margin-bottom: 24px;
}
.calc-submit {
  height: 46px;
  padding: 0 24px;
  background: var(--gold); color: #050905;
  border: none; border-radius: var(--r-md);
  font-family: var(--font-sans);
  font-size: 14px; font-weight: 800;
  cursor: pointer; white-space: nowrap;
  transition: all 0.2s;
}
.calc-submit:hover { background: var(--gold-hi); }
.calc-submit:disabled { opacity: 0.45; cursor: default; }

/* Results */
.results-wrap { animation: fadeIn 0.4s ease forwards; }
.results-grid {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 10px; margin-bottom: 14px;
}
.r-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  padding: 16px;
}
.r-card.hi {
  border-color: rgba(212,160,48,0.25);
  background: linear-gradient(135deg, rgba(212,160,48,0.07), var(--surface));
}
.r-card.green { border-color: var(--green-border); }
.r-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--muted); margin-bottom: 7px; }
.r-val { font-family: var(--font-mono); font-size: 20px; font-weight: 700; color: var(--text); }
.r-val.gold { color: var(--gold); }
.r-val.green { color: var(--green); }
.r-val.sm { font-size: 14px; }
.r-sub { font-size: 11px; color: var(--muted); margin-top: 3px; }

.docs-row {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-md); padding: 14px 16px; margin-bottom: 10px;
}
.docs-title { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--muted); margin-bottom: 10px; }
.docs-chips { display: flex; flex-wrap: wrap; gap: 7px; }
.doc-chip {
  padding: 4px 10px;
  background: var(--raised); border: 1px solid var(--border-hi);
  border-radius: var(--r-sm); font-size: 11px; color: var(--text);
}
.routes-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; margin-bottom: 10px; }
.route-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-md); padding: 12px 14px;
  display: flex; flex-direction: column; gap: 4px;
}
.route-mode { font-size: 12px; font-weight: 600; color: var(--text); }
.route-meta { font-size: 11px; color: var(--muted); font-family: var(--font-mono); }
.route-status { font-size: 10px; color: var(--green); font-weight: 700; }

.agoa-banner {
  margin-bottom: 10px;
  background: rgba(61,184,104,0.07);
  border: 1px solid var(--green-border);
  border-radius: var(--r-md);
  padding: 12px 16px;
  display: flex; gap: 10px; align-items: center;
  font-size: 13px; color: var(--text);
}

.upsell-bar {
  margin-top: 18px;
  background: var(--gold-dim);
  border: 1px solid rgba(212,160,48,0.16);
  border-radius: var(--r-md);
  padding: 14px 20px;
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  flex-wrap: wrap;
}
.upsell-text { font-size: 13px; color: var(--text); }

.loading-box {
  padding: 48px; display: flex; flex-direction: column; align-items: center; gap: 14px;
  color: var(--muted); font-size: 12px; font-family: var(--font-mono);
}
.loading-steps { display: flex; flex-direction: column; align-items: center; gap: 6px; margin-top: 6px; }
.loading-step { font-size: 11px; color: var(--faint); }
.loading-step.active { color: var(--gold); }

@media(max-width:900px){
  .calc-section { padding: 56px 20px; }
  .calc-fields { grid-template-columns: 1fr 1fr; }
  .calc-fields > :last-child { grid-column: span 2; }
  .calc-submit { width: 100%; height: 46px; }
  .results-grid { grid-template-columns: 1fr 1fr; }
  .routes-grid { grid-template-columns: 1fr 1fr; }
}
@media(max-width:600px){
  .results-grid { grid-template-columns: 1fr; }
  .routes-grid { grid-template-columns: 1fr; }
}
`;

const LOADING_STEPS = [
  'Querying KRA tariff schedules...',
  'Checking EAC CET 2025 rates...',
  'Cross-referencing COMESA preferences...',
  'Verifying AfCFTA Phase II schedules...',
  'Calculating levies & landed cost...',
];

export default function Calculator({ onStartOnboard }) {
  const [origin, setOrigin] = useState('China');
  const [product, setProduct] = useState('Electronics & Components');
  const [value, setValue] = useState('50000');
  const [loading, setLoading] = useState(false);
  const [loadStep, setLoadStep] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const runCalc = async () => {
    if (!value || isNaN(Number(value))) return;
    setLoading(true); setResult(null); setError(null); setLoadStep(0);

    // Animate loading steps
    const stepInterval = setInterval(() => {
      setLoadStep(s => (s + 1) % LOADING_STEPS.length);
    }, 700);

    try {
      const res = await fetch('/api/tariff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin, product, value: Number(value) })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'API error');
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      clearInterval(stepInterval);
      setLoading(false);
    }
  };

  return (
    <>
      <style>{css}</style>
      <section className="calc-section" id="calculator">
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div className="calc-header-row">
            <div>
              <div className="label" style={{ marginBottom: 8 }}>No account required</div>
              <h2>Calculate Your Import Costs</h2>
              <p className="muted" style={{ marginTop: 8, fontSize: 15 }}>
                Full landed cost breakdown — duties, VAT, levies, routing, required documents. Instantly.
              </p>
            </div>
            <span className="badge badge-live">● Live KRA Rates 2025</span>
          </div>

          <div className="calc-card">
            <div className="calc-topbar">
              <span className="calc-topbar-title">tradewire://tariff-engine v1.0 — Kenya Import/Export</span>
              <span className="badge badge-green" style={{ fontSize: 10 }}>AI-POWERED</span>
            </div>

            <div className="calc-body">
              <div className="calc-fields">
                <div className="field">
                  <label className="field-label">Origin Country</label>
                  <select className="field-select" value={origin} onChange={e => setOrigin(e.target.value)}>
                    {ORIGINS.map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label className="field-label">Product Category</label>
                  <select className="field-select" value={product} onChange={e => setProduct(e.target.value)}>
                    {PRODUCTS.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label className="field-label">CIF Value (USD)</label>
                  <input
                    type="number" className="field-input"
                    value={value} placeholder="e.g. 50000"
                    onChange={e => setValue(e.target.value)}
                    min="0"
                  />
                </div>
                <button
                  className="calc-submit"
                  onClick={runCalc}
                  disabled={loading || !value}
                >
                  {loading ? '...' : 'Calculate →'}
                </button>
              </div>

              {/* Loading */}
              {loading && (
                <div className="loading-box">
                  <div className="spinner" />
                  <div className="loading-steps">
                    {LOADING_STEPS.map((s, i) => (
                      <div key={s} className={`loading-step ${i === loadStep ? 'active' : ''}`}>{s}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="alert alert-red" style={{ marginTop: 8 }}>
                  <span className="alert-icon">⚠️</span>
                  <span>
                    <strong>Error:</strong> {error}
                    {error.includes('ANTHROPIC_API_KEY') && (
                      <span> — <a href="#" style={{ color: 'var(--gold)' }}>See README for setup instructions.</a></span>
                    )}
                  </span>
                </div>
              )}

              {/* Results */}
              {result && !error && (
                <div className="results-wrap">
                  {/* AGOA banner */}
                  {result.agoa && result.agoaNote && (
                    <div className="agoa-banner">
                      <span style={{ fontSize: 18 }}>🇺🇸</span>
                      <span><strong style={{ color: 'var(--green)' }}>AGOA Eligible:</strong> {result.agoaNote}</span>
                    </div>
                  )}

                  {/* Main grid */}
                  <div className="results-grid">
                    <div className="r-card hi">
                      <div className="r-label">Total Tax Burden</div>
                      <div className="r-val gold">{result.totalTaxBurden}</div>
                      <div className="r-sub">of invoice value</div>
                    </div>
                    <div className="r-card hi">
                      <div className="r-label">Total Tax Payable</div>
                      <div className="r-val gold">{result.totalPayable}</div>
                      <div className="r-sub">duties + VAT + levies</div>
                    </div>
                    <div className="r-card hi">
                      <div className="r-label">Full Landed Cost</div>
                      <div className="r-val gold">{result.totalLanded}</div>
                      <div className="r-sub">goods + all charges</div>
                    </div>
                    <div className="r-card">
                      <div className="r-label">Import Duty</div>
                      <div className="r-val">{result.importDuty}</div>
                      <div className="r-sub">{result.dutyAmount}</div>
                    </div>
                    <div className="r-card">
                      <div className="r-label">VAT / Excise</div>
                      <div className="r-val">{result.vat} / {result.excise}</div>
                      <div className="r-sub">{result.vatAmount}</div>
                    </div>
                    <div className="r-card green">
                      <div className="r-label">Clearance Time</div>
                      <div className="r-val green">{result.clearanceTime}</div>
                      <div className="r-sub">via {result.portEntry}</div>
                    </div>
                  </div>

                  {/* Trade regime */}
                  <div style={{ display:'flex', gap:8, marginBottom:10, flexWrap:'wrap' }}>
                    <span className="badge badge-gold">📋 {result.tradeRegime}</span>
                    {result.preferentialRate && (
                      <span className="badge badge-green">⭐ Preferential: {result.preferentialRate}</span>
                    )}
                    {result.hsCodeHint && (
                      <span className="badge" style={{background:'var(--raised)',border:'1px solid var(--border-hi)',color:'var(--muted)',fontSize:10}}>
                        HS {result.hsCodeHint}
                      </span>
                    )}
                  </div>

                  {/* IDF & RDL breakdown */}
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:10}}>
                    <div className="r-card"><div className="r-label">IDF (2.25%)</div><div className="r-val sm">{result.idfAmount}</div></div>
                    <div className="r-card"><div className="r-label">RDL (1.5%)</div><div className="r-val sm">{result.rdlAmount}</div></div>
                  </div>

                  {/* Required Docs */}
                  {result.requiredDocs?.length > 0 && (
                    <div className="docs-row">
                      <div className="docs-title">Required Documents</div>
                      <div className="docs-chips">
                        {result.requiredDocs.map((d, i) => (
                          <span className="doc-chip" key={i}>📋 {d}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Routes */}
                  {result.routes?.length > 0 && (
                    <div className="routes-grid">
                      {result.routes.map((r, i) => (
                        <div className="route-card" key={i}>
                          <div className="route-mode">🚢 {r.mode}</div>
                          <div className="route-meta">{r.days} days · {r.costIndex}</div>
                          <div className="route-status">● {r.status}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Alerts */}
                  {result.keyAlert && (
                    <div className="alert alert-gold" style={{ marginBottom: 10 }}>
                      <span className="alert-icon">⚠️</span>
                      <span><strong>Regulatory Alert:</strong> {result.keyAlert}</span>
                    </div>
                  )}
                  {result.savingsTip && (
                    <div className="alert alert-green">
                      <span className="alert-icon">💡</span>
                      <span><strong>Cost-Saving Tip:</strong> {result.savingsTip}</span>
                    </div>
                  )}

                  {/* Upsell CTA */}
                  <div className="upsell-bar">
                    <span className="upsell-text">
                      <strong style={{ color: 'var(--gold)' }}>Want full reports, document automation & regulatory alerts?</strong>{' '}
                      Sign up free — takes 90 seconds.
                    </span>
                    <button className="btn btn-gold btn-sm" onClick={onStartOnboard}>
                      Create Free Account →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
