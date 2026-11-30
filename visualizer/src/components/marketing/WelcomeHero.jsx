import { useState } from 'react';
import './marketing.css';
import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function WelcomeHero({ onTutorial, onPlayground, onStart }) {
  const [dismissed, setDismissed] = useState(() => {
    try { return localStorage.getItem('cpviz.welcome.v1') === 'dismissed'; } catch { return false; }
  });
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState(0);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = setInterval(() => setPhase(value => (value + 1) % 3), 2400);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);
  const previewPhase = reducedMotion ? 2 : phase;
  function dismiss() { setDismissed(true); try { localStorage.setItem('cpviz.welcome.v1', 'dismissed'); } catch { /* Optional preference */ } }
  return <section className="welcome-hero" aria-labelledby="welcome-title">
    <div className="welcome-copy">
      <span className="welcome-eyebrow">Visualizer Pro / LEARN BY SEEING</span>
      <h1 id="welcome-title">Make algorithms<br /><em>click.</em></h1>
      <p>See the code. Follow the data. Build the intuition.<br />Explore problems step by step in a workspace that moves with you.</p>
      <div className="welcome-actions"><button className="welcome-primary" onClick={onStart}>Explore N-Queens <span>↗</span></button><button className="welcome-tour-light" onClick={onTutorial}>
        <span className="tour-light-beam" aria-hidden="true" />
        <span className="tour-light-play" aria-hidden="true">▶</span>
        <span className="tour-light-label">Take the guided tour<span className="tour-light-illuminated" aria-hidden="true">Take the guided tour</span></span>
      </button></div>
      <div className="welcome-meta">Free Basics &amp; Easy problems <span>·</span> Python &amp; JavaScript playground</div>
    </div>
    <div className={`welcome-visual ${paused ? 'is-paused' : ''}`}>
      <div className="welcome-demo-head"><span><i /> N-QUEENS / EXECUTION PREVIEW</span><button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play preview animation' : 'Pause preview animation'}>{paused ? 'Play' : 'Pause'}</button></div>
      <svg viewBox="0 0 520 280" role="img" aria-label="N-Queens on a 4 by 4 board: place a queen, mark the squares it attacks, then reach the solution with queens at columns 2, 4, 1 and 3.">
        <defs><pattern id="hero-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" opacity=".08" /></pattern></defs>
        <rect width="520" height="280" fill="url(#hero-grid)" />
        <text x="50" y="33" className="hero-index" fill="currentColor" fontSize="12">n = 4 · place one queen per row</text>
        {Array.from({ length: 16 }, (_, k) => {
          const r = Math.floor(k / 4), c = k % 4;
          const solution = [1, 3, 0, 2];
          const placed = previewPhase === 0 ? (r === 0 && c === 1) : previewPhase === 1 ? ((r === 0 && c === 1) || (r === 1 && c === 3)) : solution[r] === c;
          const attacked = previewPhase === 1 && !placed && (r === 0 || c === 1 || c === 3 || Math.abs(r - 0) === Math.abs(c - 1) || Math.abs(r - 1) === Math.abs(c - 3));
          const dark = (r + c) % 2 === 1;
          return (
            <g key={k}>
              <rect x={50 + c * 56} y={60 + r * 42} width={56} height={42} fill={attacked ? 'rgba(96,165,250,.35)' : dark ? 'rgba(148,163,184,.14)' : 'rgba(148,163,184,.04)'} stroke="currentColor" strokeOpacity=".25" />
              {placed && <text x={50 + c * 56 + 28} y={60 + r * 42 + 29} textAnchor="middle" fontSize="22" fill="#60a5fa">♛</text>}
            </g>
          );
        })}
        {previewPhase === 1 && <g aria-hidden="true" fill="none" strokeWidth="2.5" strokeLinecap="round">
          {/* lasers from the queen at (row 1, column 2) to the squares it attacks: its column (orange) and its diagonal (red) */}
          <line x1="134" y1="81" x2="134" y2="207" stroke="#fb923c" />
          <line x1="134" y1="81" x2="246" y2="165" stroke="#f43f5e" />
        </g>}
        <text x="290" y="86" fill="currentColor" fontSize="13">{previewPhase === 0 ? 'Row 1: try column 2.' : previewPhase === 1 ? 'Shaded squares are attacked.' : 'Row 4 fits: solution found.'}</text>
        <text x="290" y="120" fill="currentColor" fontSize="13">{previewPhase === 2 ? 'Columns 2, 4, 1, 3 · no two queens attack.' : 'Backtrack when a row has no safe column.'}</text>
        <text x="50" y="256" className="hero-result">{previewPhase === 0 ? 'queen at (1, 2) · 0 conflicts' : previewPhase === 1 ? 'queen at (2, 4) · next row' : '4 queens placed · return [[2,4,1,3]]'}</text>
      </svg>
      <div className="welcome-code"><span>01</span> <strong>for</strong> col in row: <strong>if</strong> safe: place queen<br /><span>02</span> <strong>if</strong> row == n: <strong>return</strong> board</div>
    </div>
    {!dismissed && <aside className="welcome-start"><div><strong>First time here? Start with a quick tour.</strong><p>Learn to step through code, arrange panels, and run your own examples.</p></div><button className="welcome-primary" onClick={onTutorial}>Start here →</button><button onClick={dismiss} aria-label="Dismiss first visit guide">×</button></aside>}
    <div className="welcome-features"><span>01 / <strong>Watch each step</strong></span><span>02 / <strong>Arrange your workspace</strong></span><button onClick={onPlayground}>03 / <strong>Try your own code ↗</strong></button></div>
  </section>;
}
