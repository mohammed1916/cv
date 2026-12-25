export default function OverviewVisual() {
  return (
    <div className="ov-909" role="img" aria-label="A snakes and ladders board numbered in alternating rows; a piece moves by dice rolls and jumps along any ladder it lands on">
      <style>{`
        .ov-909 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-909 .piece { animation: ov909-move 5s steps(3, end) infinite; }
        .ov-909 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov909-move { 0% { transform: translate(0, 0); } 33% { transform: translate(40px, 0); } 66% { transform: translate(40px, -40px); } 100% { transform: translate(80px, -80px); } }
        @media (prefers-reduced-motion: reduce) { .ov-909 .piece { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 130" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        {[0, 1, 2].map(r => [0, 1, 2].map(c => (
          <g key={r + '' + c}>
            <rect x={20 + c * 40} y={14 + r * 38} width="36" height="34" rx="3" fill="var(--surface2)" stroke="var(--border)" />
          </g>
        )))}
        <line x1="60" y1="66" x2="100" y2="28" stroke="#0f766e" strokeWidth="3" />
        <circle className="piece" cx="38" cy="108" r="7" fill="var(--primary)" />
        <text x="150" y="40" fontSize="11" fill="var(--text-dim)">ladder ↗</text>
        <text x="150" y="60" fontSize="11" fill="var(--text-dim)">roll, move, climb</text>
      </svg>
      <p className="cap">Flatten the board into a line with alternating direction, then search over dice rolls for the fewest turns.</p>
    </div>
  );
}
