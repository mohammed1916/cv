export default function OverviewVisual() {
  return (
    <div className="ov1403" role="img" aria-label="Numbers are added to a group from largest down until the group's sum exceeds the rest">
      <style>{`
        .ov1403 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1403 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1403 .take { fill: var(--primary); opacity: .55; animation: ov1403-take 5s steps(1) infinite; }
        .ov1403 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1403 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1403-take { 0%,100% { opacity: .15; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1403 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[9,6,4,3,2].map((v,i) => <g key={i}><rect className={i<2?'take':'c'} x={14+i*60} y="20" width="46" height="34" rx="5" /><text x={37+i*60} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="86">Take the largest first until the group outweighs the rest.</text>
      </svg>
    </div>
  )
}
