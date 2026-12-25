export default function OverviewVisual() {
  return (
    <div className="ov-862" role="img" aria-label="A sliding window over numbers with a prefix-sum row, looking for the shortest block whose sum reaches a target">
      <style>{`
        .ov-862 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-862 .win { animation: ov862-slide 5s ease-in-out infinite; }
        .ov-862 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov862-slide { 0% { transform: translateX(0); width: 96px; } 40% { transform: translateX(96px); width: 96px; } 70% { transform: translateX(144px); width: 144px; } 100% { transform: translateX(0); width: 96px; } }
        @media (prefers-reduced-motion: reduce) { .ov-862 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 300 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[3, -1, 4, -2, 2, 1].map((v, i) => (
          <g key={i}>
            <rect x={10 + i * 48} y="24" width="42" height="34" rx="5" fill="var(--surface2)" stroke="var(--border)" />
            <text x={31 + i * 48} y="46" textAnchor="middle" fontSize="13" fill="var(--text)">{v}</text>
            <text x={31 + i * 48} y="82" textAnchor="middle" fontSize="10" fill="var(--text-dim)">{['3', '2', '6', '4', '6', '7'][i]}</text>
          </g>
        ))}
        <rect className="win" x="10" y="16" width="96" height="50" rx="7" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
        <text x="10" y="106" fontSize="10" fill="var(--text-dim)">running prefix sums (below each value)</text>
      </svg>
      <p className="cap">Keep the shortest block whose sum reaches the target, even with negative values.</p>
    </div>
  );
}
