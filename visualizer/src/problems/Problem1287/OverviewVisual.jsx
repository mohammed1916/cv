export default function OverviewVisual() {
  return (
    <div className="ov1287" role="img" aria-label="A sorted array with a dark block covering more than a quarter of its length">
      <style>{`
        .ov1287 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1287 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1287 .hot { fill: var(--primary); animation: ov1287-hot 3.5s ease-in-out infinite; }
        .ov1287 .q { stroke: var(--primary); stroke-width: 2; fill: none; stroke-dasharray: 4 3; }
        .ov1287 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1287-hot { 0%,100% { opacity: .35; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1287 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {Array.from({length: 12}, (_, i) => <rect key={i} className={i>=3 && i<=6 ? 'hot' : 'c'} x={12+i*25} y="30" width="22" height="30" rx="3" />)}
        <rect className="q" x="12" y="20" width="300" height="50" rx="6" />
        <text className="cap" x="12" y="100">Values sorted. Look for one value filling over a quarter of the slots.</text>
      </svg>
    </div>
  )
}
