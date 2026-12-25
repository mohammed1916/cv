export default function OverviewVisual() {
  return (
    <div className="ov-891" role="img" aria-label="Sorted values where each value's contribution is weighted by how many subsets have it as their largest or smallest element">
      <style>{`
        .ov-891 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-891 .w { animation: ov891-w 4s ease-in-out infinite; }
        .ov-891 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov891-w { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-891 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 3, 4, 6].map((v, i) => (
          <g key={i} className="w" style={{ animationDelay: i * 0.4 + 's' }}>
            <rect x={14 + i * 64} y="30" width="52" height="30" rx="5" fill="var(--surface2)" stroke="var(--border)" />
            <text x={40 + i * 64} y="50" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text>
            <text x={40 + i * 64} y="82" textAnchor="middle" fontSize="10" fill="var(--primary)">{'+' + (2 ** i - 0) + ' −' + (2 ** (3 - i))}</text>
          </g>
        ))}
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">sorted values: each counted as a max and as a min</text>
      </svg>
      <p className="cap">After sorting, each value is the largest in 2^i subsets and the smallest in 2^(n-1-i) subsets.</p>
    </div>
  );
}
