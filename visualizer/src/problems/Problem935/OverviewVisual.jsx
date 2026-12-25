export default function OverviewVisual() {
  return (
    <div className="ov-935" role="img" aria-label="A phone keypad where a chess knight jumps between digits, and sequence counts are passed along each knight move">
      <style>{`
        .ov-935 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-935 .hop { animation: ov935-hop 4s steps(4, end) infinite; }
        .ov-935 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov935-hop { 0% { transform: translate(0, 0); } 33% { transform: translate(40px, 36px); } 66% { transform: translate(-40px, -36px); } 100% { transform: translate(0, 0); } }
        @media (prefers-reduced-motion: reduce) { .ov-935 .hop { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 130" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d, i) => (
          <g key={d}>
            <rect x={30 + (i % 3) * 40} y={10 + Math.floor(i / 3) * 34} width="32" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" />
            <text x={46 + (i % 3) * 40} y={28 + Math.floor(i / 3) * 34} textAnchor="middle" fontSize="12" fill="var(--text)">{d}</text>
          </g>
        ))}
        <circle className="hop" cx="46" cy="23" r="6" fill="var(--primary)" />
        <text x="140" y="124" textAnchor="middle" fontSize="11" fill="var(--text-dim)">a knight move: two steps one way, one the other</text>
      </svg>
      <p className="cap">Count sequences ending on each key; each new step passes the counts along the knight's legal jumps.</p>
    </div>
  );
}
