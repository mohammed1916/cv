export default function OverviewVisual() {
  return (
    <div className="ov1365" role="img" aria-label="Each number is compared with every other number; the count of smaller values is written below it">
      <style>{`
        .ov1365 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1365 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1365 .less { fill: var(--primary); opacity: .4; animation: ov1365-less 4s ease-in-out infinite; }
        .ov1365 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1365 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1365-less { 0%,100% { opacity: .2; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1365 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {[8,1,2,2,3].map((v,i) => <g key={i}><rect className="c" x={14+i*60} y="16" width="48" height="28" rx="4" /><text x={38+i*60} y="30">{v}</text><rect className="less" x={14+i*60} y="52" width="48" height="22" rx="4" style={{animationDelay:`${i*.2}s`}} /><text x={38+i*60} y="63">{[4,0,1,1,3][i]}</text></g>)}
        <text className="cap" x="14" y="100">Below each value: how many values are smaller than it.</text>
      </svg>
    </div>
  )
}
