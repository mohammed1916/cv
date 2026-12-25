export default function OverviewVisual() {
  return (
    <div className="ov-1043" role="img" aria-label="An array split into blocks of at most k; each block contributes its maximum times its length, and a table holds the best total per prefix">
      <style>{`
        .ov-1043 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1043 .blk { animation: ov1043-b 4.5s ease-in-out infinite; }
        .ov-1043 .b2 { animation-delay: 1.5s; }
        .ov-1043 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1043-b { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1043 .blk { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 15, 7, 9, 2, 5].map((v, i) => <g key={i}><rect className={i < 2 ? 'blk' : i < 4 ? 'blk b2' : ''} x={14 + i * 42} y="30" width="34" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={31 + i * 42} y="49" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">block of length 2 → 15 × 2 = 30</text>
      </svg>
      <p className="cap">dp[i] = best over block lengths up to k of (block maximum × length + dp of the prefix before it).</p>
    </div>
  );
}
