const STATS = [
  { num: '55', label: 'African + global trade partners' },
  { num: '8,200+', label: 'HS codes in Kenya database' },
  { num: '3', label: 'Trade blocs: EAC · COMESA · AfCFTA' },
  { num: '< 2s', label: 'Average tariff query time' },
];

export default function StatsBar() {
  return (
    <>
      <style>{`
        .stats-bar {
          display: grid; grid-template-columns: repeat(4,1fr);
          gap: 1px; background: var(--border);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }
        .stats-item {
          background: var(--void);
          padding: 36px 24px; text-align: center;
        }
        .stats-num {
          font-family: var(--font-serif);
          font-size: 38px; font-weight: 900;
          color: var(--gold); letter-spacing: -1.5px;
          margin-bottom: 6px;
        }
        .stats-label { font-size: 13px; color: var(--muted); }
        @media(max-width:700px){
          .stats-bar { grid-template-columns: repeat(2,1fr); }
          .stats-item { padding: 24px 16px; }
          .stats-num { font-size: 28px; }
        }
      `}</style>
      <div className="stats-bar">
        {STATS.map(s => (
          <div className="stats-item" key={s.num}>
            <div className="stats-num">{s.num}</div>
            <div className="stats-label">{s.label}</div>
          </div>
        ))}
      </div>
    </>
  );
}
