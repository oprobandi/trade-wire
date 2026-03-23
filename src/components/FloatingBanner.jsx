import { useState } from 'react';

export default function FloatingBanner({ onStartOnboard }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <>
      <style>{`
        .float-banner {
          position: fixed; bottom: 28px; right: 28px; z-index: 90;
          animation: fadeUp 0.6s cubic-bezier(.16,1,.3,1) forwards;
        }
        .float-banner-inner {
          background: var(--surface);
          border: 1px solid var(--border-hi);
          border-radius: 100px;
          padding: 8px 20px 8px 8px;
          display: flex; align-items: center; gap: 14px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.5);
        }
        .float-banner-icon {
          width: 40px; height: 40px;
          background: var(--gold); border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; flex-shrink: 0;
          transition: transform 0.2s;
        }
        .float-banner-inner:hover .float-banner-icon { transform: rotate(15deg); }
        .float-banner-text {}
        .float-banner-title { font-size: 13px; font-weight: 700; color: var(--text); line-height: 1; margin-bottom: 3px; }
        .float-banner-sub { font-size: 11px; color: var(--muted); }
        .float-banner-cta {
          background: var(--gold); color: #050905;
          border: none; border-radius: 100px;
          padding: 8px 16px; font-size: 12px; font-weight: 800;
          cursor: pointer; font-family: var(--font-sans);
          transition: all 0.2s; white-space: nowrap;
        }
        .float-banner-cta:hover { background: var(--gold-hi); }
        .float-banner-close {
          background: none; border: none; color: var(--muted);
          font-size: 14px; cursor: pointer; padding: 2px; margin-left: 4px;
          transition: color 0.2s;
        }
        .float-banner-close:hover { color: var(--text); }
        @media(max-width:600px){
          .float-banner { bottom: 16px; right: 16px; left: 16px; }
          .float-banner-inner { border-radius: var(--r-xl); }
        }
      `}</style>
      <div className="float-banner">
        <div className="float-banner-inner">
          <div className="float-banner-icon">🛤️</div>
          <div className="float-banner-text">
            <div className="float-banner-title">Save your calculations?</div>
            <div className="float-banner-sub">Free account · 30 seconds</div>
          </div>
          <button className="float-banner-cta" onClick={onStartOnboard}>Sign up free</button>
          <button className="float-banner-close" onClick={() => setVisible(false)}>✕</button>
        </div>
      </div>
    </>
  );
}
