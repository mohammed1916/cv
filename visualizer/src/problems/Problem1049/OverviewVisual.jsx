export default function OverviewVisual() {
  return (
    <div className="ov-1049" role="img" aria-label="Stones split into two piles by a subset-sum table; the reachable totals show the smallest possible difference">
      <style>{`
        .ov-1049 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1049 .reach { animation: ov1049-r 4.5s ease-in-out infinite; }
        .ov-1049 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1049-r { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1049 .reach { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(s => <rect key={s} className="reach" style={{ animationDelay: s * 0.15 + 's' }} x={14 + s * 24} y="30" width="20" height="26" rx="3" fill={[0, 2, 4, 6, 8, 10].includes(s) ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />)}
        <text x="14" y="76" fontSize="10" fill="var(--text-dim)">sums reachable from the stones (shaded)</text>
        <text x="140" y="100" textAnchor="middle" fontSize="11" fill="var(--text-dim)">best = total ÷ 2 closest reachable sum</text>
      </svg>
      <p className="cap">Find which sums are reachable from a subset; the best split puts a reachable sum as close to half the total as possible.</p>
    </div>
  );
}
