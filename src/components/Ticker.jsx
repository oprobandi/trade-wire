const ITEMS = [
  { label: 'EAC CET 2025', val: 'Mobile Phones 35%', dir: 'up' },
  { label: 'Lithium Batteries', val: '0% — Exempted', dir: 'up' },
  { label: 'KE→UG EAC', val: '0% Intra-bloc', dir: 'up' },
  { label: 'IN→KE Textiles', val: '35% MFN Duty', dir: 'down' },
  { label: 'AGOA Extended', val: 'To 2028 — $737M', dir: 'up' },
  { label: 'SGR Freight', val: 'KES 8,200/ton', dir: 'up' },
  { label: 'Mombasa Dwell', val: '4.2 day avg', dir: 'down' },
  { label: 'AfCFTA Phase II', val: 'Active 2025', dir: 'up' },
  { label: 'IDF Rate', val: '2.25% CIF', dir: 'up' },
  { label: 'DE Minimis', val: '$50 threshold', dir: 'up' },
  { label: 'CN→KE Electronics', val: '25% + IDF + VAT', dir: 'down' },
  { label: 'COMESA Remission', val: 'Up to 90% off', dir: 'up' },
];

export default function Ticker() {
  return (
    <>
      <style>{`
        .ticker-bar {
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          padding: 9px 0;
          overflow: hidden; white-space: nowrap;
          margin-top: 64px;
        }
        .ticker-inner {
          display: inline-flex;
          animation: ticker 35s linear infinite;
        }
        .ticker-inner:hover { animation-play-state: paused; }
        .ticker-item {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 0 28px;
          border-right: 1px solid var(--border);
          font-family: var(--font-mono);
          font-size: 11px; color: var(--muted);
        }
        .ticker-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: currentColor;
          animation: pulse 2s infinite;
          flex-shrink: 0;
        }
        .t-name { color: var(--text); font-weight: 500; }
        .t-up   { color: var(--green); }
        .t-dn   { color: var(--red); }
      `}</style>

      <div className="ticker-bar" aria-hidden="true">
        <div className="ticker-inner">
          {[...ITEMS, ...ITEMS].map((t, i) => (
            <span className="ticker-item" key={i}>
              <span className={`ticker-dot ${t.dir === 'up' ? 't-up' : 't-dn'}`} />
              <span className="t-name">{t.label}</span>
              <span className={t.dir === 'up' ? 't-up' : 't-dn'}>{t.val}</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
