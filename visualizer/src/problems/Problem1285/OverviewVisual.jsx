export default function OverviewVisual() {
  return (
    <div className="ov1285" role="img" aria-label="Sorted numbers in a column; runs of consecutive values are grouped with their start and end">
      <style>{`
        .ov1285 svg { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
        .ov1285 .run { fill: var(--primary); opacity: .25; animation: ov1285-glow 4s ease-in-out infinite; }
        .ov1285 .n { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1285 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1285-glow { 0%,100% { opacity: .15; } 50% { opacity: .5; } }
        @media (prefers-reduced-motion: reduce) { .ov1285 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 170">
        <rect className="run" x="20" y="10" width="110" height="60" rx="6" />
        <rect className="run" x="150" y="10" width="40" height="30" rx="6" style={{animationDelay:'1s'}} />
        {[1,2,3,4,5].map((v,i) => <text key={v} className="n" x={45 + i*20} y={40}>{v}</text>)}
        <text className="n" x="100" y="20" />
        <text className="cap" x="20" y="100">Group runs like 1..5 and 8..9: report each run's start and end.</text>
        <text className="cap" x="20" y="120">Ends are included; a single number is its own run.</text>
      </svg>
    </div>
  )
}
