export default function OverviewVisual() {
  return (
    <div className="ov1335" role="img" aria-label="Jobs in order are split into consecutive days, and each day costs its hardest job">
      <style>{`
        .ov1335 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1335 .job { fill: var(--surface2); stroke: var(--border); }
        .ov1335 .day { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 4 3; }
        .ov1335 .peak { fill: var(--primary); animation: ov1335-peak 4s ease-in-out infinite; }
        .ov1335 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1335 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1335-peak { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1335 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[3,8,2,6,4,5].map((v,i) => <g key={i}><rect className={v>=6?'peak':'job'} x={14+i*50} y={70-v*5} width="40" height={v*5} rx="4" /><text x={34+i*50} y="120">{v}</text></g>)}
        <rect className="day" x="10" y="20" width="96" height="98" rx="6" />
        <text className="cap" x="14" y="16">Each day takes a run of jobs; its cost is the largest job.</text>
      </svg>
    </div>
  )
}
