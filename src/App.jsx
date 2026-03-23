import { useState, useEffect } from 'react';
import Nav from './components/Nav';
import Ticker from './components/Ticker';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import StatsBar from './components/StatsBar';
import LogisticsHub from './components/LogisticsHub';
import Features from './components/Features';
import Compliance from './components/Compliance';
import SocialAndHow from './components/SocialAndHow';
import Footer from './components/Footer';
import Onboarding from './components/Onboarding';

export default function App() {
  const [showOnboard, setShowOnboard]     = useState(false);
  const [showFloating, setShowFloating]   = useState(false);
  const [floatingDismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!floatingDismissed) setShowFloating(window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [floatingDismissed]);

  const openOnboard = () => setShowOnboard(true);
  const closeOnboard = () => setShowOnboard(false);
  const scrollToCalc = () => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <>
      <Nav onStartOnboard={openOnboard} />
      <Ticker />

      <main>
        <Hero onCalc={scrollToCalc} onStartOnboard={openOnboard} />
        <Calculator onStartOnboard={openOnboard} />
        <StatsBar />
        <LogisticsHub onStartOnboard={openOnboard} />
        <Features />
        <Compliance onStartOnboard={openOnboard} />
        <SocialAndHow onStartOnboard={openOnboard} />
        <Footer onStartOnboard={openOnboard} />
      </main>

      {/* Floating conversion nudge — appears after scroll */}
      {showFloating && !showOnboard && (
        <div style={{
          position:'fixed', bottom:28, right:28, zIndex:90,
          animation:'fadeUp 0.4s ease forwards',
        }}>
          <div style={{
            background:'var(--surface)',
            border:'1px solid var(--border-hi)',
            borderRadius:'var(--r-xl)',
            padding:'14px 18px',
            display:'flex', alignItems:'center', gap:14,
            boxShadow:'0 8px 40px rgba(0,0,0,0.5)',
            maxWidth:320,
          }}>
            <div style={{
              width:40, height:40, background:'var(--gold)',
              borderRadius:10,
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:18, flexShrink:0,
            }}>🛤️</div>
            <div style={{flex:1}}>
              <div style={{fontSize:13, fontWeight:700, marginBottom:3}}>Save your findings</div>
              <button
                onClick={openOnboard}
                style={{background:'none', border:'none', color:'var(--gold)', fontSize:12, fontWeight:700, cursor:'pointer', padding:0, fontFamily:'var(--font-sans)', textTransform:'uppercase', letterSpacing:'0.06em'}}
              >Create free account →</button>
            </div>
            <button
              onClick={() => { setShowFloating(false); setDismissed(true); }}
              style={{background:'none', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:16, padding:4, lineHeight:1}}
            >✕</button>
          </div>
        </div>
      )}

      {/* 4-step onboarding overlay */}
      {showOnboard && (
        <Onboarding onClose={closeOnboard} onDone={closeOnboard} />
      )}
    </>
  );
}
