export default function OverviewVisual() {
  return (
    <div className="ov-887" role="img" aria-label="Eggs and drops: each extra drop extends the number of floors that can be checked, until the floor is found">
      <style>{`
        .ov-887 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-887 .bar { transform-origin: left center; animation: ov887-grow 5s ease-in-out infinite; }
        .ov-887 .b2 { animation-delay: 0.8s; } .ov-887 .b3 { animation-delay: 1.6s; } .ov-887 .b4 { animation-delay: 2.4s; }
        .ov-887 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov887-grow { 0%, 10% { transform: scaleX(0.1); } 40%, 100% { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) { .ov-887 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 260 120" width="100%" style={{ maxWidth: 330 }} aria-hidden="true">
        <text x="6" y="14" fontSize="10" fill="var(--text-dim)">drops available → floors that can be checked</text>
        {[1, 2, 3, 4].map((d, i) => (
          <g key={d}>
            <text x="6" y={36 + i * 20} fontSize="10" fill="var(--text-dim)">{d} drop{d > 1 ? 's' : ''}</text>
            <rect className={'bar' + (i ? ' b' + (i + 1) : '')} x="70" y={27 + i * 20} width={120 + i * 20} height="12" rx="4" fill="var(--primary)" opacity={0.4 + i * 0.15} />
          </g>
        ))}
      </svg>
      <p className="cap">Each drop budget covers a larger range of floors. Find the fewest drops that cover the building.</p>
    </div>
  );
}
