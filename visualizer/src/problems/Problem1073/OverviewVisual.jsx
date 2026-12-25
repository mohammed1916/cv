export default function OverviewVisual() {
  return (
    <div className="ov-1073" role="img" aria-label="Two binary numbers stored in base negative two are added digit by digit from the right, with carries moving in base negative two">
      <style>{`
        .ov-1073 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1073 .carry { animation: ov1073-c 4.5s ease-in-out infinite; }
        .ov-1073 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1073-c { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1073 .carry { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 1, 0].map((d, i) => <g key={i}><rect x={100 + i * 40} y="34" width="30" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={115 + i * 40} y="52" textAnchor="middle" fontSize="13" fill="var(--text)">{d}</text></g>)}
        <text x="14" y="52" fontSize="12" fill="var(--text-dim)">1 1 0 +</text>
        <text className="carry" x="200" y="84" fontSize="12" fill="#b45309">carry in base −2</text>
        <text x="14" y="90" fontSize="11" fill="var(--text-dim)">each column: sum, then remainder and carry by dividing by −2</text>
      </svg>
      <p className="cap">Add digit by digit from the right; each column's carry is taken in base negative two until both numbers are used up.</p>
    </div>
  );
}
