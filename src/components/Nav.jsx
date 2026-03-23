import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Calculator', href: '#calculator' },
  { label: 'Logistics Hub', href: '#logistics' },
  { label: 'AGOA Suite', href: '#compliance' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Nav({ onStartOnboard }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <style>{`
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          height: 64px;
          display: flex; align-items: center;
          background: rgba(5,9,5,0.88);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          padding: 0 40px;
        }
        .nav-inner {
          width: 100%; max-width: 1140px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
        }
        .nav-logo {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none;
        }
        .nav-logo-icon {
          width: 34px; height: 34px;
          background: var(--gold);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 17px;
          flex-shrink: 0;
        }
        .nav-logo-name {
          font-family: var(--font-serif);
          font-size: 20px; font-weight: 700;
          color: var(--text); letter-spacing: -0.3px;
        }
        .nav-logo-version {
          font-family: var(--font-mono);
          font-size: 10px; color: var(--muted);
          margin-left: 2px;
        }
        .nav-links {
          display: flex; align-items: center; gap: 6px;
        }
        .nav-link {
          background: none; border: none;
          font-family: var(--font-sans);
          font-size: 13px; font-weight: 500;
          color: var(--muted); cursor: pointer;
          padding: 8px 14px; border-radius: var(--r-md);
          transition: color 0.2s, background 0.2s;
        }
        .nav-link:hover { color: var(--text); background: var(--raised); }
        .nav-cta {
          margin-left: 8px;
          padding: 9px 22px;
          background: var(--gold); color: #050905;
          border: none; border-radius: var(--r-md);
          font-family: var(--font-sans);
          font-size: 13px; font-weight: 800;
          cursor: pointer; transition: all 0.2s;
        }
        .nav-cta:hover { background: var(--gold-hi); transform: translateY(-1px); }
        .nav-hamburger {
          display: none;
          background: none; border: none;
          color: var(--text); cursor: pointer;
          font-size: 20px; padding: 4px;
        }
        .nav-mobile {
          position: fixed; top: 64px; left: 0; right: 0;
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          padding: 16px 24px 20px;
          display: flex; flex-direction: column; gap: 4px;
          z-index: 99;
          animation: fadeUp 0.3s ease forwards;
        }
        .nav-mobile .nav-link {
          text-align: left; padding: 12px 14px;
          font-size: 15px;
        }
        .nav-mobile .nav-cta {
          margin: 8px 0 0; width: 100%;
          text-align: center; padding: 13px;
        }
        @media (max-width: 768px) {
          .nav { padding: 0 20px; }
          .nav-links { display: none; }
          .nav-hamburger { display: block; }
        }
      `}</style>

      <nav className="nav">
        <div className="nav-inner">
          <a className="nav-logo" href="/">
            <div className="nav-logo-icon">🛤️</div>
            <span className="nav-logo-name">Trade Wire</span>
            <span className="nav-logo-version">v1.0</span>
          </a>

          <div className="nav-links">
            {NAV_LINKS.map(l => (
              <button key={l.label} className="nav-link" onClick={() => scrollTo(l.href)}>
                {l.label}
              </button>
            ))}
            <button className="nav-cta" onClick={onStartOnboard}>
              Get Started Free →
            </button>
          </div>

          <button className="nav-hamburger" onClick={() => setMenuOpen(o => !o)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="nav-mobile">
          {NAV_LINKS.map(l => (
            <button key={l.label} className="nav-link" onClick={() => scrollTo(l.href)}>
              {l.label}
            </button>
          ))}
          <button className="nav-cta" onClick={() => { setMenuOpen(false); onStartOnboard(); }}>
            Get Started Free →
          </button>
        </div>
      )}
    </>
  );
}
