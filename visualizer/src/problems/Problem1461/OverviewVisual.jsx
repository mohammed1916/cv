export default function OverviewVisual() {
  return (
    <div className="ov1461" role="img" aria-label="A binary string is scanned in windows of length k; each distinct window is marked off until all are seen">
      <style>{`
        .ov1461 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1461 .b { fill: var(--surface2); stroke: var(--border); }
        .ov1461 .win { fill: none; stroke: var(--primary); stroke-width: 2.5; animation: ov1461-win 6s steps(6) infinite; }
        .ov1461 .seen { fill: var(--primary); opacity: .35; }
        .ov1461 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1461 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1461-win { 0% { transform: translateX(0); } 100% { transform: translateX(210px); } }
        @media (prefers-reduced-motion: reduce) { .ov1461 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'0110100110'.split('').map((b,i) => <g key={i}><rect className="b" x={10+i*30} y="30" width="24" height="26" rx="4" /><text x={22+i*30} y="43">{b}</text></g>)}
        <rect className="win" x="8" y="24" width="66" height="38" rx="5" />
        <text className="cap" x="10" y="90">Every length-k binary pattern must appear as a window.</text>
      </svg>
    </div>
  )
}
