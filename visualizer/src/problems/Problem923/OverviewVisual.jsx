export default function OverviewVisual() {
  return (
    <div className="ov-923" role="img" aria-label="A sorted list with three pointers: a fixed first value and two pointers that count combinations, grouping equal values">
      <style>{`
        .ov-923 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-923 .lo { animation: ov923-lo 4.5s ease-in-out infinite; }
        .ov-923 .hi { animation: ov923-hi 4.5s ease-in-out infinite; }
        .ov-923 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov923-lo { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(48px); } }
        @keyframes ov923-hi { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-48px); } }
        @media (prefers-reduced-motion: reduce) { .ov-923 .lo, .ov-923 .hi { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 1, 2, 2, 3, 4].map((v, i) => (
          <g key={i}>
            <rect x={14 + i * 42} y="36" width="34" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" />
            <text x={31 + i * 42} y="54" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text>
          </g>
        ))}
        <polygon points="31,20 39,10 23,10" fill="#b45309" />
        <polygon className="lo" points="73,80 81,90 65,90" fill="var(--primary)" />
        <polygon className="hi" points="241,80 249,90 233,90" fill="var(--primary)" />
        <text x="140" y="26" textAnchor="middle" fontSize="11" fill="var(--text-dim)">fixed first value, two moving ends</text>
      </svg>
      <p className="cap">Sort, fix one value, then close in from both ends. Equal values form runs whose sizes give the combinations.</p>
    </div>
  );
}
