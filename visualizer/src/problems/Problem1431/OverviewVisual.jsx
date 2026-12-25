export default function OverviewVisual() {
  return (
    <div className="ov1431" role="img" aria-label="Each child gets the extra candies in turn; a child is marked when the total reaches the largest pile">
      <style>{`
        .ov1431 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1431 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1431 .yes { fill: var(--primary); opacity: .6; animation: ov1431-yes 4s ease-in-out infinite; }
        .ov1431 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1431 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1431-yes { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1431 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[2,7,4,6].map((v,i) => <g key={i}><rect className={i!==2?'yes':'c'} x={14+i*76} y="20" width="60" height="34" rx="5" /><text x={44+i*76} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="86">Add the extra candies to each child; compare with the biggest pile.</text>
      </svg>
    </div>
  )
}
