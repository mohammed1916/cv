export default function OverviewVisual() {
  return (
    <div className="ov1313" role="img" aria-label="Pairs of count and value expand into a flat list by repeating each value count times">
      <style>{`
        .ov1313 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1313 .pair { fill: var(--surface2); stroke: var(--border); }
        .ov1313 .out { fill: var(--primary); opacity: .6; animation: ov1313-pop 5s steps(1) infinite; opacity: 0; }
        .ov1313 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1313 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1313-pop { 0%,20% { opacity: 0; } 25%,100% { opacity: .6; } }
        @media (prefers-reduced-motion: reduce) { .ov1313 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="pair" x="12" y="14" width="60" height="26" rx="5" /><text x="42" y="27">2 x 7</text>
        <rect className="pair" x="12" y="48" width="60" height="26" rx="5" /><text x="42" y="61">1 x 4</text>
        {[7,7,4].map((v,i) => <g key={i}><rect className="out" x={110+i*56} y="30" width="46" height="34" rx="5" /><text x={133+i*56} y="47">{v}</text></g>)}
        <text className="cap" x="12" y="106">Each pair repeats its value by the count, in order.</text>
      </svg>
    </div>
  )
}
