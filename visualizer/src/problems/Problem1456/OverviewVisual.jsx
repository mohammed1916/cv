export default function OverviewVisual() {
  return (
    <div className="ov1456" role="img" aria-label="A window of fixed length slides over a string, counting vowels; the largest count is kept">
      <style>{`
        .ov1456 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1456 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1456 .v { fill: var(--primary); opacity: .5; }
        .ov1456 .win { fill: none; stroke: var(--primary); stroke-width: 2.5; animation: ov1456-slide 6s steps(5) infinite; }
        .ov1456 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1456 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1456-slide { 0% { transform: translateX(0); } 100% { transform: translateX(192px); } }
        @media (prefers-reduced-motion: reduce) { .ov1456 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'abciedoua'.split('').map((ch,i) => <g key={i}><rect className={'aeiou'.includes(ch)?'v':'c'} x={12+i*32} y="28" width="26" height="28" rx="4" /><text x={25+i*32} y="42">{ch}</text></g>)}
        <rect className="win" x="8" y="22" width="90" height="40" rx="6" />
        <text className="cap" x="12" y="92">Fixed-length window: track the most vowels in any window.</text>
      </svg>
    </div>
  )
}
