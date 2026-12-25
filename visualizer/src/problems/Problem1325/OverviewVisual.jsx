export default function OverviewVisual() {
  return (
    <div className="ov1325" role="img" aria-label="A tree where leaves equal to the target are removed, exposing parents that may become new leaves">
      <style>{`
        .ov1325 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1325 line { stroke: var(--border); stroke-width: 2; }
        .ov1325 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1325 .leaf circle { fill: var(--primary); animation: ov1325-drop 4s ease-in infinite; }
        .ov1325 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1325 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1325-drop { 0%,40% { opacity: 1; } 60%,100% { opacity: .1; } }
        @media (prefers-reduced-motion: reduce) { .ov1325 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <line x1="160" y1="22" x2="90" y2="66" /><line x1="160" y1="22" x2="230" y2="66" /><line x1="90" y1="66" x2="60" y2="112" /><line x1="90" y1="66" x2="120" y2="112" />
        <circle cx="160" cy="22" r="13" /><text x="160" y="22">1</text>
        <circle cx="90" cy="66" r="13" /><text x="90" y="66">2</text>
        <circle cx="230" cy="66" r="13" /><text x="230" y="66">2</text>
        <g className="leaf"><circle cx="60" cy="112" r="13" /><text x="60" y="112">2</text><circle cx="120" cy="112" r="13" /><text x="120" y="112">3</text></g>
        <text className="cap" x="14" y="142">Remove target leaves again and again until none are left.</text>
      </svg>
    </div>
  )
}
