import { useState } from 'react';

const ROUTES = [
  { from: 'Mombasa Port', to: 'Nairobi ICD (SGR)', pct: 88, freq: 'Daily', price: 'KES 8,200/ton', mode: '🚂', status: 'green' },
  { from: 'Nairobi', to: 'Kampala', pct: 62, freq: '3× Weekly', price: 'KES 14,000/CBM', mode: '🚛', status: 'yellow' },
  { from: 'Nairobi', to: 'Dar es Salaam', pct: 75, freq: 'Daily', price: 'KES 22,000/CBM', mode: '🚛', status: 'green' },
  { from: 'Mombasa', to: 'Kigali', pct: 45, freq: 'Weekly', price: 'KES 28,000/CBM', mode: '🚛', status: 'green' },
  { from: 'JKIA', to: 'Dubai / London', pct: 91, freq: 'Daily', price: 'KES 450/kg', mode: '✈️', status: 'green' },
  { from: 'Mombasa', to: 'Addis Ababa', pct: 38, freq: '2× Weekly', price: 'KES 18,000/CBM', mode: '🚛', status: 'yellow' },
];

const css = `
.logistics-section {
  padding: 80px 40px;
  position: relative; overflow: hidden;
}
.logistics-section::before {
  content:'';
  position:absolute; bottom:-200px; left:-200px;
  width:600px; height:600px;
  background:radial-gradient(circle, rgba(61,184,104,0.05) 0%, transparent 70%);
  pointer-events:none;
}
.logistics-grid {
  display: grid; grid-template-columns: 1fr 1.3fr;
  gap: 60px; align-items: start;
  max-width: 1100px; margin: 0 auto;
}
.logistics-copy { padding-top: 8px; }
.logistics-copy h2 { margin-bottom: 16px; }
.logistics-copy p { font-size: 15px; color: var(--muted); line-height: 1.75; margin-bottom: 24px; }
.pool-stats {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 12px; margin-bottom: 28px;
}
.pool-stat {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-md); padding: 16px;
}
.pool-stat-num {
  font-family: var(--font-serif);
  font-size: 28px; font-weight: 900;
  color: var(--green); letter-spacing: -0.8px;
}
.pool-stat-lbl { font-size: 12px; color: var(--muted); margin-top: 3px; }

.routes-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-xl);
  overflow: hidden;
}
.routes-panel-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  background: var(--void);
}
.routes-panel-title { font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
.route-row {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  transition: background 0.15s;
}
.route-row:last-child { border-bottom: none; }
.route-row:hover { background: var(--raised); }
.route-row-top {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 8px;
}
.route-title { font-size: 13px; font-weight: 600; color: var(--text); }
.route-price { font-family: var(--font-mono); font-size: 12px; color: var(--gold); }
.route-bar-bg {
  height: 4px; background: var(--dim);
  border-radius: 2px; overflow: hidden;
  margin-bottom: 6px;
}
.route-bar-fill { height: 100%; border-radius: 2px; transition: width 0.8s ease; }
.route-bar-green { background: var(--green); }
.route-bar-yellow { background: var(--gold); }
.route-meta-row {
  display: flex; justify-content: space-between;
  font-size: 11px; color: var(--muted);
}
.join-btn {
  width: 100%; margin-top: 4px; padding: 12px;
  background: var(--gold-dim);
  border: 1px solid rgba(212,160,48,0.18);
  color: var(--gold); border-radius: var(--r-md);
  font-family: var(--font-sans); font-size: 13px; font-weight: 700;
  cursor: pointer; transition: all 0.2s;
}
.join-btn:hover { background: var(--gold); color: #050905; }
.transporter-box {
  margin-top: 12px;
  background: var(--raised);
  border: 1px solid var(--border);
  border-radius: var(--r-lg); padding: 20px;
  text-align: center;
}
.transporter-box h4 { font-size: 15px; font-weight: 700; margin-bottom: 8px; }
.transporter-box p { font-size: 13px; color: var(--muted); margin-bottom: 14px; line-height: 1.5; }
@media(max-width:900px){
  .logistics-section { padding: 56px 20px; }
  .logistics-grid { grid-template-columns: 1fr; gap: 40px; }
}
`;

export default function LogisticsHub({ onStartOnboard }) {
  const [joined, setJoined] = useState(null);

  return (
    <>
      <style>{css}</style>
      <section className="logistics-section" id="logistics">
        <div className="logistics-grid">
          <div className="logistics-copy">
            <div className="label" style={{ marginBottom: 12 }}>LeTaLink Network</div>
            <h2>Cut Logistics Costs by up to 45%</h2>
            <p>
              The biggest hidden cost in Kenyan trade? Half-empty containers.
              Join Trade Wire's cargo pooling network — share space on high-frequency
              EAC routes with verified SMEs. Pay only for the CBM you use.
            </p>

            <div className="pool-stats">
              <div className="pool-stat">
                <div className="pool-stat-num">40%</div>
                <div className="pool-stat-lbl">Average cost saving per shipment</div>
              </div>
              <div className="pool-stat">
                <div className="pool-stat-num">127</div>
                <div className="pool-stat-lbl">Active pool slots this week</div>
              </div>
              <div className="pool-stat">
                <div className="pool-stat-num">M-Pesa</div>
                <div className="pool-stat-lbl">Instant settlement supported</div>
              </div>
              <div className="pool-stat">
                <div className="pool-stat-num">KRA</div>
                <div className="pool-stat-lbl">Verified transporter network</div>
              </div>
            </div>

            <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
              <button className="btn btn-gold" onClick={onStartOnboard}>Join the Network →</button>
              <button className="btn btn-ghost">View All Routes</button>
            </div>
          </div>

          <div>
            <div className="routes-panel">
              <div className="routes-panel-header">
                <span className="routes-panel-title">tradewire://cargo-pool — Live Slot Availability</span>
                <span className="badge badge-live" style={{ fontSize: 10 }}>● LIVE</span>
              </div>

              {ROUTES.map((r, i) => (
                <div className="route-row" key={i}>
                  <div className="route-row-top">
                    <span className="route-title">{r.mode} {r.from} → {r.to}</span>
                    <span className="route-price">{r.price}</span>
                  </div>
                  <div className="route-bar-bg">
                    <div
                      className={`route-bar-fill ${r.status === 'green' ? 'route-bar-green' : 'route-bar-yellow'}`}
                      style={{ width: `${r.pct}%` }}
                    />
                  </div>
                  <div className="route-meta-row">
                    <span>{r.pct}% full · {r.freq}</span>
                    <span style={{ color: r.pct > 80 ? 'var(--red)' : 'var(--green)' }}>
                      {r.pct > 80 ? '⚡ Almost full' : r.pct > 60 ? 'Filling fast' : 'Slots available'}
                    </span>
                  </div>
                </div>
              ))}

              <div style={{ padding: '16px 20px' }}>
                <button className="join-btn" onClick={onStartOnboard}>
                  Reserve My Cargo Slot →
                </button>
              </div>
            </div>

            <div className="transporter-box">
              <h4>🚛 Are You a Transporter?</h4>
              <p>Fill empty return loads and increase revenue by 30%. Get paid instantly via M-Pesa.</p>
              <button className="btn btn-ghost btn-sm" onClick={onStartOnboard}>
                Become a Partner Transporter →
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
