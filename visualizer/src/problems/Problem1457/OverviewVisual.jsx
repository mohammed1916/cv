export default function OverviewVisual() {
  return (
    <div className="ov1457" role="img" aria-label="Root-to-leaf digit paths in a tree; a path counts when its digit counts allow a palindrome">
      <style>{`
        .ov1457 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1457 line { stroke: var(--border); stroke-width: 2; }
        .ov1457 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1457 .path circle { fill: var(--primary); animation: ov1457-path 4s ease-in-out infinite; }
        .ov1457 .path line { stroke: var(--primary); }
        .ov1457 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1457 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1457-path { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1457 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line className="path" x1="160" y1="20" x2="100" y2="60" /><line x1="160" y1="20" x2="230" y2="60" /><line className="path" x1="100" y1="60" x2="60" y2="104" /><line x1="100" y1="60" x2="140" y2="104" />
        <g className="path"><circle cx="160" cy="20" r="12" /><text x="160" y="20">2</text><circle cx="100" cy="60" r="12" /><text x="100" y="60">3</text><circle cx="60" cy="104" r="12" /><text x="60" y="104">3</text></g>
        <circle cx="230" cy="60" r="12" /><text x="230" y="60">1</text><circle cx="140" cy="104" r="12" /><text x="140" y="104">4</text>
        <text className="cap" x="14" y="124">Can the digits of this path be rearranged into a palindrome?</text>
      </svg>
    </div>
  )
}
