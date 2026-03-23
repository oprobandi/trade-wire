const css = `
.hero {
  min-height: calc(100vh - 88px);
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding: 80px;
  gap: 72px;
  position: relative;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  top: -200px; right: -200px;
  width: 700px; height: 700px;
  background: radial-gradient(circle, rgba(212,160,48,0.055) 0%, transparent 68%);
  pointer-events: none;
}
.hero-eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  margin-bottom: 24px;
}
.hero-title { margin-bottom: 22px; }
.hero-sub {
  font-size: 16px; line-height: 1.75;
  color: var(--muted); max-width: 500px;
  margin-bottom: 40px;
}
.hero-sub strong { color: var(--text); }
.hero-actions {
  display: flex; gap: 12px; flex-wrap: wrap; align-items: center;
  margin-bottom: 16px;
}
.hero-trust {
  display: flex; align-items: center; gap: 10px;
  font-size: 12px; color: var(--muted);
}
.trust-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); }
.hero-social {
  display: flex; gap: 20px; margin-top: 36px;
  padding-top: 28px;
  border-top: 1px solid var(--border);
}
.social-stat .num {
  font-family: var(--font-serif);
  font-size: 22px; font-weight: 900; color: var(--gold);
  letter-spacing: -0.5px;
}
.social-stat .lbl { font-size: 11px; color: var(--muted); margin-top: 2px; }

/* MAP */
.hero-map {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-2xl);
  overflow: hidden;
  padding: 24px;
  position: relative;
  animation: float 6s ease-in-out infinite;
}
.map-svg-wrap { position: relative; width: 100%; aspect-ratio: 1; }
.map-svg { width: 100%; height: 100%; }
.map-route { fill:none; stroke-dasharray:7,5; animation: dash 5s linear infinite; }
.map-route-gold  { stroke: var(--gold); stroke-width: 1.5; opacity: 0.45; }
.map-route-green { stroke: var(--green); stroke-width: 1.5; opacity: 0.3; animation-duration: 8s; }
.map-node-ring {
  fill: none; stroke: var(--gold); stroke-width: 1;
  animation: ringOut 2.5s ease-out infinite;
}
.map-node-ring-g { stroke: var(--green); animation-duration: 3s; }
.map-footer {
  margin-top: 16px;
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 1px; background: var(--border);
  border: 1px solid var(--border); border-radius: var(--r-md);
  overflow: hidden;
}
.map-stat-item {
  background: var(--raised);
  padding: 10px 12px; text-align: center;
}
.map-stat-val {
  font-family: var(--font-mono);
  font-size: 15px; font-weight: 700; color: var(--gold);
}
.map-stat-key { font-size: 10px; color: var(--muted); margin-top: 2px; }

@media (max-width: 960px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 56px 24px 48px;
    gap: 48px;
    text-align: center;
  }
  .hero::before { display: none; }
  .hero-sub { max-width: 100%; }
  .hero-actions { justify-content: center; }
  .hero-trust { justify-content: center; }
  .hero-social { justify-content: center; }
  .hero-map { max-width: 400px; margin: 0 auto; }
}
`;

export default function Hero({ onCalc, onStartOnboard }) {
  return (
    <>
      <style>{css}</style>
      <section className="hero geo-bg">
        {/* Left — Copy */}
        <div>
          <div className="animate-up d1">
            <div className="hero-eyebrow">
              <span className="badge badge-gold">
                <span>🌍</span> East Africa Trade Intelligence · 2025
              </span>
            </div>
          </div>

          <div className="animate-up d2">
            <h1 className="hero-title">
              Trade Across Africa<br />
              Without the<br />
              <em>Guesswork.</em>
            </h1>
          </div>

          <div className="animate-up d3">
            <p className="hero-sub">
              Trade Wire gives Kenyan importers, exporters, and clearing agents{' '}
              <strong>instant tariff intelligence</strong>, a <strong>shared cargo marketplace</strong>,
              and AGOA compliance tools — covering <strong>55 markets</strong> from Mombasa to Mumbai.
            </p>
          </div>

          <div className="animate-up d4">
            <div className="hero-actions">
              <button className="btn btn-gold btn-lg" onClick={onCalc}>
                Try the Calculator Free
              </button>
              <button className="btn btn-ghost btn-lg" onClick={onStartOnboard}>
                Create Account
              </button>
            </div>
            <div className="hero-trust">
              <span className="trust-dot" />
              <span>No credit card required · Free for core features</span>
            </div>
          </div>

          <div className="animate-up d5">
            <div className="hero-social">
              <div className="social-stat">
                <div className="num">2,400+</div>
                <div className="lbl">Kenyan traders</div>
              </div>
              <div className="social-stat">
                <div className="num">$2.1M</div>
                <div className="lbl">Duties saved</div>
              </div>
              <div className="social-stat">
                <div className="num">55</div>
                <div className="lbl">Trade partners</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Route Map */}
        <div className="animate-up d3">
          <div className="hero-map">
            <div className="map-svg-wrap">
              <svg className="map-svg" viewBox="0 0 400 380">
                {/* East Africa polygon */}
                <polygon
                  points="158,42 202,36 248,58 272,86 280,124 264,168 260,210 242,242 200,270 172,278 146,260 124,224 118,180 122,138 132,98 144,70"
                  fill="rgba(61,184,104,0.04)" stroke="rgba(61,184,104,0.12)" strokeWidth="1"
                />

                {/* Sea routes from outside */}
                <path d="M390,90 Q320,180 238,228" className="map-route map-route-green"/>
                <path d="M380,40 Q310,130 238,228" className="map-route map-route-green"/>
                <path d="M390,140 Q300,200 238,228" className="map-route map-route-green"/>

                {/* Internal routes */}
                <path d="M238,228 L200,178" className="map-route map-route-gold"/>
                <path d="M200,178 L152,158" className="map-route map-route-gold"/>
                <path d="M200,178 L138,190" className="map-route map-route-gold"/>
                <path d="M200,178 L195,82" className="map-route map-route-gold"/>
                <path d="M200,178 L220,246" className="map-route map-route-gold" style={{opacity:0.25}}/>

                {/* Pulsing nodes */}
                {/* Mombasa — gold */}
                <circle r="5" fill="var(--gold)" opacity="0.95" cx="238" cy="228"/>
                <circle r="8" className="map-node-ring" cx="238" cy="228"/>
                <circle r="14" className="map-node-ring" cx="238" cy="228" style={{animationDelay:'0.8s'}}/>

                {/* Nairobi — green */}
                <circle r="5" fill="var(--green)" opacity="0.95" cx="200" cy="178"/>
                <circle r="8" className="map-node-ring map-node-ring-g" cx="200" cy="178"/>

                {/* Kampala */}
                <circle r="4" fill="var(--gold)" opacity="0.7" cx="152" cy="158"/>
                {/* Kigali */}
                <circle r="4" fill="var(--gold)" opacity="0.6" cx="138" cy="190"/>
                {/* Addis */}
                <circle r="4" fill="var(--muted)" opacity="0.6" cx="195" cy="82"/>
                {/* Dar */}
                <circle r="4" fill="var(--gold)" opacity="0.5" cx="220" cy="246"/>

                {/* Labels */}
                <text x="244" y="245" fill="var(--gold)" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">Mombasa</text>
                <text x="205" y="174" fill="var(--green)" fontSize="9" fontFamily="JetBrains Mono" fontWeight="700">Nairobi</text>
                <text x="157" y="155" fill="#697563" fontSize="8" fontFamily="JetBrains Mono">Kampala</text>
                <text x="142" y="187" fill="#697563" fontSize="8" fontFamily="JetBrains Mono">Kigali</text>
                <text x="198" y="78" fill="#697563" fontSize="8" fontFamily="JetBrains Mono">Addis</text>
                <text x="224" y="260" fill="#697563" fontSize="8" fontFamily="JetBrains Mono">Dar es Salaam</text>
                <text x="352" y="88" fill="rgba(61,184,104,0.5)" fontSize="9" fontFamily="JetBrains Mono">China →</text>
                <text x="345" y="40" fill="rgba(61,184,104,0.5)" fontSize="9" fontFamily="JetBrains Mono">UAE →</text>
                <text x="345" y="140" fill="rgba(61,184,104,0.5)" fontSize="9" fontFamily="JetBrains Mono">India →</text>
              </svg>
            </div>

            <div className="map-footer">
              <div className="map-stat-item">
                <div className="map-stat-val">55</div>
                <div className="map-stat-key">Markets</div>
              </div>
              <div className="map-stat-item">
                <div className="map-stat-val">8k+</div>
                <div className="map-stat-key">HS Codes</div>
              </div>
              <div className="map-stat-item">
                <div className="map-stat-val">Live</div>
                <div className="map-stat-key">KRA Rates</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
