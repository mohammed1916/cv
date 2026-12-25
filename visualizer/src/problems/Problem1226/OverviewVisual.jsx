export default function OverviewVisual() {
  const n = 5
  return (
    <figure className="ov1226" aria-label="Philosophers around a table pick up forks without ever deadlocking">
      <style>{`
        .ov1226 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1226 svg { width: 180px; height: 170px; overflow: visible; }
        .ov1226 .p { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1226 .eat { fill: var(--primary); stroke: var(--primary); animation: ov1226-eat 4.5s ease-in-out infinite; }
        .ov1226 .eat:nth-of-type(2) { animation-delay: 1s; }
        @keyframes ov1226-eat { 0%, 100% { opacity: .4 } 50% { opacity: 1 } }
        .ov1226 text { font-size: 9px; fill: var(--text); text-anchor: middle; dominant-baseline: middle; }
        .ov1226 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1226 .eat { animation: none } }
      `}</style>
      <svg viewBox="0 0 180 170" role="img" aria-label="five philosophers around a table">
        {Array.from({ length: n }, (_, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2
          const x = 90 + 62 * Math.cos(a); const y = 85 + 62 * Math.sin(a)
          return <g key={i} className={i % 2 === 0 ? 'eat' : ''}><circle className="p" cx={x} cy={y} r="14" /><text x={x} y={y}>P{i}</text></g>
        })}
      </svg>
      <div className="note">a philosopher takes the forks only when both are free, so nobody waits forever for one</div>
    </figure>
  )
}
