export default function OverviewVisual() {
  return (
    <figure className="ov1080" aria-label="Prune tree branches whose best root-to-leaf path sum is below the limit">
      <style>{`
        .ov1080 { margin: 0; display: grid; justify-items: center; gap: 8px; color: var(--text); }
        .ov1080 svg { width: 220px; height: 120px; overflow: visible; }
        .ov1080 line { stroke: var(--border); stroke-width: 2; }
        .ov1080 circle { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1080 .weak circle, .ov1080 .weak line { animation: ov1080-cut 4s ease-in-out infinite; }
        @keyframes ov1080-cut { 0%, 30% { opacity: 1 } 60%, 100% { opacity: .15 } }
        .ov1080 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1080 .weak circle, .ov1080 .weak line { animation: none; opacity: .3 } }
      `}</style>
      <svg viewBox="0 0 220 120" role="img" aria-label="small tree">
        <line x1="110" y1="20" x2="55" y2="60" /><line x1="110" y1="20" x2="165" y2="60" />
        <g className="weak"><line x1="55" y1="60" x2="30" y2="105" /></g>
        <line x1="165" y1="60" x2="200" y2="105" />
        <circle cx="110" cy="20" r="12" /><circle cx="55" cy="60" r="12" /><circle cx="165" cy="60" r="12" />
        <g className="weak"><circle cx="30" cy="105" r="12" /></g>
        <circle cx="200" cy="105" r="12" />
      </svg>
      <div className="note">a branch whose every path sums below the limit fades away</div>
    </figure>
  )
}
