export default function OverviewVisual() {
  return (
    <div className="ov-974" role="img" aria-label="Running prefix sums grouped by remainder modulo k; two positions in the same remainder group form a valid subarray">
      <style>{`
        .ov-974 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-974 .grp { animation: ov974-g 4s ease-in-out infinite; }
        .ov-974 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov974-g { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-974 .grp { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 2, 3].map((r) => <g key={r}><text x="14" y={30 + r * 20} fontSize="11" fill="var(--text-dim)">rem {r}</text><rect className="grp" x="70" y={18 + r * 20} width={[3, 1, 2, 0][r] * 30 + 4} height="14" rx="4" fill="var(--primary)" opacity="0.6" /></g>)}
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">pairs in the same remainder bucket give multiples of k</text>
      </svg>
      <p className="cap">Count prefix sums by remainder; each pair inside a bucket forms a subarray whose sum is divisible by k.</p>
    </div>
  );
}
