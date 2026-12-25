export default function OverviewVisual() {
  return (
    <div className="ov1361" role="img" aria-label="Nodes point to parents; the check is that exactly one root exists and every node reaches it without a loop">
      <style>{`
        .ov1361 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1361 line { stroke: var(--border); stroke-width: 2; marker-end: none; }
        .ov1361 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1361 .root circle { fill: var(--primary); animation: ov1361-root 3s ease-in-out infinite; }
        .ov1361 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1361 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1361-root { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1361 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="90" y1="70" x2="160" y2="30" /><line x1="230" y1="70" x2="160" y2="30" /><line x1="60" y1="110" x2="90" y2="70" />
        <g className="root"><circle cx="160" cy="30" r="14" /><text x="160" y="30">root</text></g>
        <circle cx="90" cy="70" r="14" /><text x="90" y="70">2</text>
        <circle cx="230" cy="70" r="14" /><text x="230" y="70">3</text>
        <circle cx="60" cy="110" r="14" /><text x="60" y="110">4</text>
        <text className="cap" x="200" y="112">Exactly one root, no cycles.</text>
      </svg>
    </div>
  )
}
