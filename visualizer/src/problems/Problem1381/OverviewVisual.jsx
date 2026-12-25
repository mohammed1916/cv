export default function OverviewVisual() {
  return (
    <div className="ov1381" role="img" aria-label="A stack of blocks; an increment operation adds to the bottom k blocks at once">
      <style>{`
        .ov1381 svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; }
        .ov1381 .blk { fill: var(--surface2); stroke: var(--border); }
        .ov1381 .inc { fill: var(--primary); opacity: .5; animation: ov1381-inc 4s steps(1) infinite; }
        .ov1381 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1381 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1381-inc { 0%,50% { opacity: .15; } 51%,100% { opacity: .6; } }
        @media (prefers-reduced-motion: reduce) { .ov1381 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 170">
        {[1,2,3,4].map((v,i) => <g key={i}><rect className="blk" x="60" y={120-i*28} width="120" height="24" rx="4" /><text x="120" y={132-i*28}>{v}</text></g>)}
        <rect className="inc" x="60" y="92" width="120" height="52" rx="4" />
        <text className="cap" x="14" y="160">increment(k, v): add v to the bottom k items.</text>
      </svg>
    </div>
  )
}
