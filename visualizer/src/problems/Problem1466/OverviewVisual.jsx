export default function OverviewVisual() {
  return (
    <div className="ov1466" role="img" aria-label="Roads point in a direction between cities; the roads that point away from city zero are counted to be reversed">
      <style>{`
        .ov1466 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1466 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1466 .zero { fill: var(--primary); }
        .ov1466 .road { stroke: var(--text-dim); stroke-width: 2.5; }
        .ov1466 .flip { stroke: var(--primary); stroke-width: 2.5; animation: ov1466-flip 4s ease-in-out infinite; }
        .ov1466 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1466 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1466-flip { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1466 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <line className="road" x1="60" y1="30" x2="120" y2="30" /><line className="flip" x1="200" y1="30" x2="260" y2="30" />
        <line className="road" x1="60" y1="100" x2="120" y2="100" />
        <circle className="zero" cx="40" cy="30" r="16" /><text x="40" y="30" style={{fill:'var(--text)'}}>0</text>
        <circle className="c" cx="140" cy="30" r="16" /><text x="140" y="30">1</text>
        <circle className="c" cx="280" cy="30" r="16" /><text x="280" y="30">2</text>
        <circle className="c" cx="140" cy="100" r="16" /><text x="140" y="100">3</text>
        <text className="cap" x="14" y="124">Count roads to flip so every city can reach city 0.</text>
      </svg>
    </div>
  )
}
