export default function OverviewVisual() {
  return (
    <div className="ov-930" role="img" aria-label="A binary array with a window of running sums; earlier matching prefix sums are tallied to count subarrays hitting the target">
      <style>{`
        .ov-930 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-930 .run { animation: ov930-run 5s steps(5, end) infinite; }
        .ov-930 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov930-run { 0% { transform: translateX(0); } 100% { transform: translateX(120px); } }
        @media (prefers-reduced-motion: reduce) { .ov-930 .run { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 0, 1, 1, 0, 1].map((b, i) => (
          <g key={i}>
            <rect x={14 + i * 40} y="30" width="32" height="26" rx="5" fill={b ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
            <text x={30 + i * 40} y="48" textAnchor="middle" fontSize="12" fill={b ? '#fff' : 'var(--text)'}>{b}</text>
          </g>
        ))}
        <rect className="run" x="10" y="22" width="80" height="42" rx="8" fill="none" stroke="#b45309" strokeWidth="2" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">count earlier prefix sums equal to (current − target)</text>
      </svg>
      <p className="cap">Keep a tally of prefix sums seen so far; each new prefix adds the count of earlier matches.</p>
    </div>
  );
}
