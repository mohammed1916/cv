export default function OverviewVisual() {
  return (
    <div className="ov-980" role="img" aria-label="A grid walk from start to end that must visit every empty cell once; dead ends backtrack">
      <style>{`
        .ov-980 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-980 .path { stroke-dasharray: 220; stroke-dashoffset: 220; animation: ov980-p 6s linear infinite; }
        .ov-980 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov980-p { 0% { stroke-dashoffset: 220; } 70%, 100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-980 .path { animation: none; stroke-dashoffset: 0; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => <rect key={r + '' + c} x={20 + c * 50} y={12 + r * 36} width="42" height="30" rx="4" fill="var(--surface2)" stroke="var(--border)" />))}
        <path className="path" pathLength="220" d="M 41 27 L 91 27 L 141 27 L 191 27 L 191 63 L 141 63 L 91 63 L 41 63 L 41 99 L 91 99 L 141 99 L 191 99" fill="none" stroke="var(--primary)" strokeWidth="3" />
        <text x="120" y="116" textAnchor="middle" fontSize="11" fill="var(--text-dim)">snake through every empty cell</text>
      </svg>
      <p className="cap">Depth-first search with a visited set; undo the step whenever the walk cannot continue.</p>
    </div>
  );
}
