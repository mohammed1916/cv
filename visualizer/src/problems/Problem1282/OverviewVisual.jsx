export default function OverviewVisual() {
  return (
    <div className="ov1282" role="img" aria-label="People with requested group sizes gather into groups that match each request">
      <style>{`
        .ov1282 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1282 .p { fill: var(--primary); }
        .ov1282 .g { fill: none; stroke: var(--border); stroke-width: 1.5; stroke-dasharray: 4 3; }
        .ov1282 .move { animation: ov1282-gather 5s ease-in-out infinite; }
        .ov1282 text { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1282-gather { 0%,20% { transform: translate(0,0); } 60%,100% { transform: translate(var(--dx), var(--dy)); } }
        @media (prefers-reduced-motion: reduce) { .ov1282 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <rect className="g" x="20" y="20" width="130" height="50" rx="8" />
        <rect className="g" x="170" y="20" width="130" height="50" rx="8" />
        <rect className="g" x="20" y="88" width="280" height="44" rx="8" />
        <circle className="p move" cx="50" cy="45" r="7" style={{'--dx':'0px','--dy':'0px'}} />
        <circle className="p move" cx="80" cy="45" r="7" style={{'--dx':'0px','--dy':'0px'}} />
        <circle className="p move" cx="200" cy="40" r="7" style={{'--dx':'-30px','--dy':'0px'}} />
        <circle className="p move" cx="230" cy="40" r="7" style={{'--dx':'-30px','--dy':'0px'}} />
        <circle className="p move" cx="260" cy="40" r="7" style={{'--dx':'-30px','--dy':'0px'}} />
        <text x="20" y="144">Each group must contain exactly the size each member asked for.</text>
      </svg>
    </div>
  )
}
