export default function OverviewVisual() {
  return (
    <div className="ov1407" role="img" aria-label="Users' travel distances are summed; the top travellers are listed with their totals">
      <style>{`
        .ov1407 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1407 .bar { fill: var(--primary); opacity: .55; }
        .ov1407 .top { opacity: .95; animation: ov1407-hi 3.5s ease-in-out infinite; }
        .ov1407 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1407 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1407-hi { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1407 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[['Ana',120],['Bo',80],['Cem',40]].map(([n,d],i) => <g key={n}><text x="14" y={24+i*26}>{n}</text><rect className={i===0?'bar top':'bar'} x="70" y={14+i*26} width={d*2} height="16" rx="4" /></g>)}
        <text className="cap" x="14" y="110">Total distance per user; users with none still appear as zero.</text>
      </svg>
    </div>
  )
}
