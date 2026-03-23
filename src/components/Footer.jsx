const css = `
.footer-cta { padding: 80px 40px; position: relative; overflow: hidden; text-align: center; }
.footer-cta::before { content:''; position:absolute; inset:0; background: radial-gradient(ellipse at 50% 110%, rgba(212,160,48,0.07) 0%, transparent 65%); pointer-events:none; }
.footer-cta-inner { max-width: 600px; margin: 0 auto; position: relative; }
.footer-cta h2 { margin-bottom: 14px; }
.footer-cta-sub { font-size: 16px; color: var(--muted); margin-bottom: 32px; line-height: 1.65; }
.footer-cta-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-bottom: 16px; }
.footer-cta-note { font-size: 12px; color: var(--muted); }
.site-footer { padding: 40px; border-top: 1px solid var(--border); display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 24px; }
.site-footer-logo { display: flex; align-items: center; gap: 9px; }
.site-footer-logo-icon { width: 24px; height: 24px; background: var(--gold); border-radius: 5px; display: flex; align-items: center; justify-content: center; font-size: 12px; }
.site-footer-logo-name { font-family: var(--font-serif); font-size: 16px; font-weight: 700; }
.site-footer-links { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; }
.site-footer-link { font-size: 12px; color: var(--muted); background: none; border: none; cursor: pointer; transition: color 0.2s; font-family: var(--font-sans); padding: 0; }
.site-footer-link:hover { color: var(--text); }
.site-footer-right { text-align: right; font-size: 12px; color: var(--muted); }
.site-footer-cert { margin-top: 4px; font-size: 11px; color: var(--faint); }
@media(max-width:700px){
  .footer-cta { padding: 56px 20px; }
  .site-footer { grid-template-columns: 1fr; text-align: center; padding: 32px 20px; gap: 20px; }
  .site-footer-logo { justify-content: center; }
  .site-footer-right { text-align: center; }
}
`;

export default function Footer({ onStartOnboard }) {
  const scrollToCalc = () => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <>
      <style>{css}</style>
      <section className="footer-cta">
        <div className="footer-cta-inner">
          <div className="label" style={{ marginBottom: 12 }}>Ready to Trade Smarter?</div>
          <h2>Move Goods Across Africa<br /><em>Without the Chaos.</em></h2>
          <p className="footer-cta-sub">
            Join 2,400+ Kenyan traders already using Trade Wire.
            Start free — no credit card, no customs expertise required.
          </p>
          <div className="footer-cta-btns">
            <button className="btn btn-gold btn-lg" onClick={onStartOnboard}>Create Free Account →</button>
            <button className="btn btn-ghost btn-lg" onClick={scrollToCalc}>Try the Calculator</button>
          </div>
          <div className="footer-cta-note">Free forever · M-Pesa & card · Cancel anytime</div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer-logo">
          <div className="site-footer-logo-icon">🛤️</div>
          <span className="site-footer-logo-name">Trade Wire</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', marginLeft: 4 }}>v1.0</span>
        </div>
        <div className="site-footer-links">
          {['Privacy', 'Terms', 'KRA Data', 'API Docs', 'Help Center', 'Contact'].map(l => (
            <button key={l} className="site-footer-link">{l}</button>
          ))}
        </div>
        <div className="site-footer-right">
          <div>© 2025 Trade Wire Technologies Ltd, Nairobi</div>
          <div className="site-footer-cert">Aligned with: KenTrade · KRA · EAC · AfCFTA</div>
        </div>
      </footer>
    </>
  );
}
