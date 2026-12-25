export default function OverviewVisual() {
  return (
    <div className="ov1434" role="img" aria-label="People and hats are matched so that each person wears a different hat and each hat is worn by one person">
      <style>{`
        .ov1434 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1434 .p { fill: var(--surface2); stroke: var(--border); }
        .ov1434 .h { fill: var(--primary); opacity: .6; }
        .ov1434 .link { stroke: var(--primary); stroke-width: 2; stroke-dasharray: 5 4; animation: ov1434-link 4s linear infinite; }
        .ov1434 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1434 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1434-link { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -18; } }
        @media (prefers-reduced-motion: reduce) { .ov1434 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[0,1,2].map(i => <g key={i}><circle className="p" cx="40" cy={24+i*38} r="14" /><text x="40" y={24+i*38}>P{i+1}</text></g>)}
        {[0,1,2].map(i => <g key={i}><rect className="h" x="250" y={12+i*38} width="50" height="24" rx="5" /><text x="275" y={24+i*38}>H{i+1}</text></g>)}
        <line className="link" x1="54" y1="24" x2="250" y2="50" /><line className="link" x1="54" y1="62" x2="250" y2="12" /><line className="link" x1="54" y1="100" x2="250" y2="88" />
        <text className="cap" x="14" y="126">Count the ways each person gets a hat, all hats covered.</text>
      </svg>
    </div>
  )
}
