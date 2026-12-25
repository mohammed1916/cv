export default function OverviewVisual() {
  return (
    <div className="ov1379" role="img" aria-label="Two identical trees side by side; a marked node in the original is matched to its twin in the copy by walking the same path">
      <style>{`
        .ov1379 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1379 line { stroke: var(--border); stroke-width: 2; }
        .ov1379 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1379 .tgt circle { fill: var(--primary); animation: ov1379-pulse 3s ease-in-out infinite; }
        .ov1379 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1379 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1379-pulse { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1379 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="70" y1="20" x2="40" y2="70" /><line x1="70" y1="20" x2="100" y2="70" />
        <line x1="250" y1="20" x2="220" y2="70" /><line x1="250" y1="20" x2="280" y2="70" />
        <circle cx="70" cy="20" r="11" /><text x="70" y="20">1</text>
        <g className="tgt"><circle cx="100" cy="70" r="11" /><text x="100" y="70">2</text></g>
        <circle cx="40" cy="70" r="11" /><text x="40" y="70">3</text>
        <circle cx="250" cy="20" r="11" /><text x="250" y="20">1</text>
        <circle cx="280" cy="70" r="11" /><text x="280" y="70">2</text>
        <circle cx="220" cy="70" r="11" /><text x="220" y="70">3</text>
        <text className="cap" x="14" y="124">Find the same node in the copy, by reference, not by value.</text>
      </svg>
    </div>
  )
}
