export default function OverviewVisual() {
  return (
    <div className="ov-914" role="img" aria-label="Cards sorted into value piles; the pile sizes must share a common group size of at least two">
      <style>{`
        .ov-914 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-914 .grp { animation: ov914-grp 4s ease-in-out infinite; }
        .ov-914 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov914-grp { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-914 .grp { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[4, 2, 2].map((n, c) => Array.from({ length: n }).map((_, r) => (
          <rect key={c + '' + r} className="grp" x={20 + c * 84} y={90 - r * 14} width="50" height="10" rx="2" fill="var(--primary)" />
        )))}
        <text x="20" y="108" fontSize="10" fill="var(--text-dim)">value 1: 4 cards</text>
        <text x="104" y="108" fontSize="10" fill="var(--text-dim)">value 2: 2</text>
        <text x="188" y="108" fontSize="10" fill="var(--text-dim)">value 3: 2</text>
      </svg>
      <p className="cap">Count the cards for each value. A deck works if every count divides evenly by one shared group size of two or more.</p>
    </div>
  );
}
