const FEATURES = [
  {
    icon: '⚖️',
    title: 'Real-Time Tariff Intelligence',
    desc: 'Instant duty rates across EAC CET, COMESA preferences, AfCFTA Phase II, and MFN schedules. Updated when KRA issues new gazettes.',
    tag: 'Core',
    tagClass: 'badge-gold',
  },
  {
    icon: '📄',
    title: 'Smart Documentation Suite',
    desc: 'Auto-generate EAC-compliant IDF entries, certificates of origin, packing lists, and KEBS pre-export orders. Legally recognized under 2025 Customs Act.',
    tag: 'Save 6+ hrs/shipment',
    tagClass: 'badge-green',
  },
  {
    icon: '🗺️',
    title: 'Supply Chain Route Optimizer',
    desc: 'Compare Mombasa SGR, Northern Corridor, Dar es Salaam transit, and JKIA air freight — with live port dwell times and delay alerts.',
    tag: 'New 2025',
    tagClass: 'badge-gold',
  },
  {
    icon: '🇺🇸',
    title: 'AGOA Export Suite',
    desc: 'Maximize Kenya\'s duty-free access to US markets. Track Rules of Origin compliance, manage AGOA certificates, and connect with verified US buyers.',
    tag: 'AGOA 2028',
    tagClass: 'badge-green',
  },
  {
    icon: '🔔',
    title: 'Regulatory Alert Engine',
    desc: 'Push alerts for EAC Council decisions, KRA tariff amendments, KEBS standard changes, and AGOA requirements. Never get caught off-guard at the port.',
    tag: '24/7',
    tagClass: 'badge-gold',
  },
  {
    icon: '🤝',
    title: 'Verified Trade Network',
    desc: 'Connect with KRA-verified clearing agents, freight forwarders, and suppliers across EAC. Digital KYC, trust scoring, and M-Pesa escrow.',
    tag: 'Coming Q2',
    tagClass: 'badge-gold',
  },
];

const css = `
.features-section { padding: 80px 40px; }
.features-header { text-align: center; margin-bottom: 52px; }
.features-header h2 { margin-bottom: 12px; }
.features-header p { font-size: 15px; color: var(--muted); max-width: 560px; margin: 0 auto; }
.features-grid {
  display: grid; grid-template-columns: repeat(3,1fr);
  gap: 14px; max-width: 1100px; margin: 0 auto;
}
.feat-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--r-lg); padding: 28px;
  position: relative; overflow: hidden;
  transition: all 0.3s;
  cursor: default;
}
.feat-card::after {
  content:'';
  position:absolute; bottom:0; left:0; right:0; height:2px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity:0; transition: opacity 0.3s;
}
.feat-card:hover { border-color: var(--border-hi); transform: translateY(-4px); background: var(--raised); }
.feat-card:hover::after { opacity: 0.55; }
.feat-icon {
  width: 44px; height: 44px;
  background: var(--gold-dim);
  border: 1px solid rgba(212,160,48,0.14);
  border-radius: var(--r-md);
  display: flex; align-items: center; justify-content: center;
  font-size: 19px; margin-bottom: 16px;
  transition: transform 0.2s;
}
.feat-card:hover .feat-icon { transform: scale(1.1); }
.feat-title { font-size: 15px; font-weight: 700; margin-bottom: 9px; font-family: var(--font-sans); }
.feat-desc { font-size: 13px; color: var(--muted); line-height: 1.65; margin-bottom: 14px; }
@media(max-width:900px){ .features-section { padding: 56px 20px; } .features-grid { grid-template-columns: 1fr 1fr; } }
@media(max-width:600px){ .features-grid { grid-template-columns: 1fr; } }
`;

export default function Features() {
  return (
    <>
      <style>{css}</style>
      <section className="features-section">
        <div className="features-header">
          <div className="label" style={{ marginBottom: 10 }}>Everything You Need to Trade</div>
          <h2>One platform. Every trade workflow.</h2>
          <p>From first HS code lookup to goods cleared at Mombasa — without the guesswork.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map(f => (
            <div className="feat-card" key={f.title}>
              <div className="feat-icon">{f.icon}</div>
              <div className="feat-title">{f.title}</div>
              <div className="feat-desc">{f.desc}</div>
              <span className={`badge ${f.tagClass}`} style={{ fontSize: 10 }}>{f.tag}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
