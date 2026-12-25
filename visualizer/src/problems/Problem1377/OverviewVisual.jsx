export default function OverviewVisual() {
  return (
    <div className="ov1377" role="img" aria-label="A frog jumps between tree nodes, splitting its chance evenly among unvisited children each second">
      <style>{`
        .ov1377 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1377 line { stroke: var(--border); stroke-width: 2; }
        .ov1377 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1377 .frog { fill: var(--primary); animation: ov1377-hop 4s steps(1) infinite; }
        .ov1377 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1377 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1377-hop { 0%,30% { opacity: 1; } 31%,100% { opacity: .5; } }
        @media (prefers-reduced-motion: reduce) { .ov1377 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line x1="160" y1="20" x2="90" y2="60" /><line x1="160" y1="20" x2="230" y2="60" /><line x1="90" y1="60" x2="60" y2="104" />
        <circle cx="160" cy="20" r="13" /><text x="160" y="20">1</text>
        <circle className="frog" cx="90" cy="60" r="13" /><text x="90" y="60">2</text>
        <circle cx="230" cy="60" r="13" /><text x="230" y="60">3</text>
        <circle cx="60" cy="104" r="13" /><text x="60" y="104">4</text>
        <text className="cap" x="14" y="124">Probability the frog is on the target after t seconds.</text>
      </svg>
    </div>
  )
}
