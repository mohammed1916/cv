export default function OverviewVisual() {
  return (
    <div className="ov-978" role="img" aria-label="A sequence where each step's direction alternates between up and down, and a run grows while the pattern holds">
      <style>{`
        .ov-978 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-978 .sign { animation: ov978-s 3.6s ease-in-out infinite; }
        .ov-978 .s2 { animation-delay: 0.6s; } .ov-978 .s3 { animation-delay: 1.2s; } .ov-978 .s4 { animation-delay: 1.8s; }
        .ov-978 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov978-s { 0%, 100% { opacity: 0.3; } 40%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-978 .sign { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[9, 4, 7, 3, 8].map((v, i) => <text key={i} x={24 + i * 50} y="40" textAnchor="middle" fontSize="13" fill="var(--text)">{v}</text>)}
        {['↓', '↑', '↓', '↑'].map((a, i) => <text key={i} className={'sign' + (i ? ' s' + (i + 1) : '')} x={50 + i * 50} y="66" textAnchor="middle" fontSize="16" fill="var(--primary)">{a}</text>)}
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">signs must alternate at every step</text>
      </svg>
      <p className="cap">Track the length of the current alternating run; restart it at any flat or repeated sign.</p>
    </div>
  );
}
