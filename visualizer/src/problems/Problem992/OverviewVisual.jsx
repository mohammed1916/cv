export default function OverviewVisual() {
  return (
    <div className="ov-992" role="img" aria-label="A window over a row of values slides right, tracking how many distinct values it holds against the target count">
      <style>{`
        .ov-992 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-992 .win { animation: ov992-w 5s ease-in-out infinite; }
        .ov-992 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov992-w { 0% { transform: translateX(0); } 100% { transform: translateX(120px); } }
        @media (prefers-reduced-motion: reduce) { .ov-992 .win { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 1, 3, 2, 4].map((v, i) => <g key={i}><rect x={14 + i * 42} y="30" width="34" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={31 + i * 42} y="49" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <rect className="win" x="10" y="24" width="90" height="40" rx="7" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">distinct count inside window = k</text>
      </svg>
      <p className="cap">Count windows with at most k distinct minus windows with at most k-1: the difference is exactly k.</p>
    </div>
  );
}
