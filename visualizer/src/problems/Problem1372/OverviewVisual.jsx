export default function OverviewVisual() {
  return (
    <div className="ov1372" role="img" aria-label="A path in a binary tree that alternates left and right turns at each step; its length is counted">
      <style>{`
        .ov1372 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1372 line { stroke: var(--border); stroke-width: 2; }
        .ov1372 .zz { stroke: var(--primary); stroke-width: 3.5; stroke-dasharray: 150; stroke-dashoffset: 150; animation: ov1372-draw 5s ease-in-out infinite; }
        .ov1372 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1372 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1372 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1372-draw { 0% { stroke-dashoffset: 150; } 70%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1372 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="160" y1="20" x2="100" y2="60" /><line x1="160" y1="20" x2="220" y2="60" />
        <line x1="100" y1="60" x2="140" y2="100" /><line x1="140" y1="100" x2="180" y2="60" />
        <line x1="220" y1="60" x2="260" y2="100" />
        <path className="zz" d="M100 60 L160 20 L220 60 L140 100 L180 60" />
        <circle cx="160" cy="20" r="11" /><circle cx="100" cy="60" r="11" /><circle cx="220" cy="60" r="11" /><circle cx="140" cy="100" r="11" /><circle cx="180" cy="60" r="11" /><circle cx="260" cy="100" r="11" />
        <text className="cap" x="14" y="124">Count the edges of the longest path that turns each time.</text>
      </svg>
    </div>
  )
}
