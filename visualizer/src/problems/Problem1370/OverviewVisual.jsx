export default function OverviewVisual() {
  return (
    <div className="ov1370" role="img" aria-label="Characters are picked smallest then largest in alternating sweeps, building a new string">
      <style>{`
        .ov1370 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1370 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1370 .take { fill: var(--primary); animation: ov1370-take 6s steps(1) infinite; }
        .ov1370 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1370 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1370-take { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1370 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {'abcdef'.split('').map((ch,i) => <g key={i}><rect className="c" x={14+i*48} y="14" width="40" height="30" rx="5" /><text x={34+i*48} y="29">{ch}</text></g>)}
        <rect className="take" x="14" y="14" width="40" height="30" rx="5" />
        <rect className="take" x="206" y="14" width="40" height="30" rx="5" style={{animationDelay:'1s'}} />
        <text className="cap" x="14" y="80">Take smallest, then largest, alternating; each pass builds the string.</text>
      </svg>
    </div>
  )
}
