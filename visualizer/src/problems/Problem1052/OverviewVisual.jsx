export default function OverviewVisual() {
  return (
    <div className="ov-1052" role="img" aria-label="A day of customer counts; a fixed window of minutes is used to recover grumpy-minute customers, and it slides across the day">
      <style>{`
        .ov-1052 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1052 .win { animation: ov1052-w 5s ease-in-out infinite; }
        .ov-1052 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1052-w { 0% { transform: translateX(0); } 100% { transform: translateX(160px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1052 .win { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[3, 5, 2, 6, 4, 7, 1].map((c, i) => <g key={i}><rect x={14 + i * 36} y={70 - c * 5} width="28" height={c * 5} rx="3" fill={i % 2 ? '#b45309' : 'var(--surface2)'} stroke="var(--border)" /></g>)}
        <rect className="win" x="10" y="12" width="72" height="30" rx="6" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">window of X minutes recovers grumpy customers</text>
      </svg>
      <p className="cap">Count satisfied customers outright, then slide a fixed window and track the grumpy-minute customers it adds.</p>
    </div>
  );
}
