export default function OverviewVisual() {
  return (
    <div className="ov-874" role="img" aria-label="A robot on a grid turns on commands, stops at obstacles and tracks its farthest point">
      <style>{`
        .ov-874 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-874 .bot { animation: ov874-path 6s steps(4, end) infinite; }
        .ov-874 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov874-path { 0% { transform: translate(0, 0); } 25% { transform: translate(0, -40px); } 50% { transform: translate(40px, -40px); } 75% { transform: translate(40px, -40px); } 100% { transform: translate(40px, -40px); } }
        @media (prefers-reduced-motion: reduce) { .ov-874 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 130" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        {[0, 1, 2].map(r => [0, 1, 2].map(c => (
          <rect key={r + '' + c} x={20 + c * 40} y={14 + r * 36} width="36" height="32" rx="3" fill="var(--surface2)" stroke="var(--border)" />
        )))}
        <rect x="100" y="50" width="36" height="32" rx="3" fill="#b45309" />
        <g transform="translate(0, 100)">
          <circle className="bot" cx="38" cy="28" r="8" fill="var(--primary)" />
        </g>
        <text x="180" y="40" fontSize="11" fill="var(--text-dim)">commands:</text>
        <text x="180" y="58" fontSize="11" fill="var(--text)">F forward</text>
        <text x="180" y="74" fontSize="11" fill="var(--text)">R turn right</text>
      </svg>
      <p className="cap">Each command moves or turns the robot. An obstacle blocks the step, and the score is the farthest distance reached.</p>
    </div>
  );
}
