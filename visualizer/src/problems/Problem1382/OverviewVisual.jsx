export default function OverviewVisual() {
  return (
    <div className="ov1382" role="img" aria-label="A lopsided tree is reshaped into a balanced tree that keeps the same values in order">
      <style>{`
        .ov1382 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1382 line { stroke: var(--border); stroke-width: 2; }
        .ov1382 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1382 .bal { animation: ov1382-morph 5s ease-in-out infinite; }
        .ov1382 .bal circle { fill: var(--primary); opacity: .6; }
        .ov1382 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1382 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1382-morph { 0%,100% { opacity: 1; } 50% { opacity: .6; } }
        @media (prefers-reduced-motion: reduce) { .ov1382 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <line x1="60" y1="20" x2="100" y2="50" /><line x1="100" y1="50" x2="140" y2="80" /><line x1="140" y1="80" x2="180" y2="110" />
        <circle cx="60" cy="20" r="11" /><text x="60" y="20">1</text><circle cx="100" cy="50" r="11" /><text x="100" y="50">2</text>
        <circle cx="140" cy="80" r="11" /><text x="140" y="80">3</text><circle cx="180" cy="110" r="11" /><text x="180" y="110">4</text>
        <g className="bal"><line x1="250" y1="30" x2="220" y2="70" /><line x1="250" y1="30" x2="280" y2="70" />
          <circle cx="250" cy="30" r="11" /><text x="250" y="30">2</text><circle cx="220" cy="70" r="11" /><text x="220" y="70">1</text><circle cx="280" cy="70" r="11" /><text x="280" y="70">3</text></g>
        <text className="cap" x="14" y="142">Same in-order values; height should be balanced.</text>
      </svg>
    </div>
  )
}
