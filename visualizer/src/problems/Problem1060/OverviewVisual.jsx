export default function OverviewVisual() {
  return (
    <div className="ov-1060" role="img" aria-label="A sorted list with gaps; missing numbers are counted per gap and binary search finds where the k-th missing number falls">
      <style>{`
        .ov-1060 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1060 .probe { animation: ov1060-p 4s ease-in-out infinite; }
        .ov-1060 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1060-p { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(100px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1060 .probe { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[4, 5, 9, 10, 15].map((v, i) => <g key={i}><rect x={14 + i * 52} y="34" width="40" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={34 + i * 52} y="52" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <polygon className="probe" points="30,24 38,14 22,14" fill="var(--primary)" />
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">missing count to the left of each index</text>
      </svg>
      <p className="cap">Binary search for the last index with fewer than k missing numbers before it, then step forward to the answer.</p>
    </div>
  );
}
