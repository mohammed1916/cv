export default function OverviewVisual() {
  return (
    <div className="ov1443" role="img" aria-label="A tree with apples on some nodes; a walk from the root collects them, and edges used twice cost two steps">
      <style>{`
        .ov1443 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1443 line { stroke: var(--border); stroke-width: 2; }
        .ov1443 .walk { stroke: var(--primary); stroke-width: 3; stroke-dasharray: 6 4; animation: ov1443-walk 4s linear infinite; }
        .ov1443 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1443 .apple { fill: var(--primary); }
        .ov1443 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1443 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1443-walk { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -20; } }
        @media (prefers-reduced-motion: reduce) { .ov1443 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line className="walk" x1="160" y1="20" x2="100" y2="60" /><line className="walk" x1="100" y1="60" x2="60" y2="104" />
        <line x1="160" y1="20" x2="230" y2="60" /><line x1="230" y1="60" x2="270" y2="104" />
        <circle cx="160" cy="20" r="12" /><text x="160" y="20">root</text>
        <circle cx="100" cy="60" r="12" /><circle className="apple" cx="60" cy="104" r="8" />
        <circle cx="230" cy="60" r="12" /><circle className="apple" cx="270" cy="104" r="8" />
        <text className="cap" x="14" y="124">Return to the root after collecting every apple; count the steps.</text>
      </svg>
    </div>
  )
}
