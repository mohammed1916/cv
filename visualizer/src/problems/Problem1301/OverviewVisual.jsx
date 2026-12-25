export default function OverviewVisual() {
  return (
    <div className="ov1301" role="img" aria-label="A board with digit values; paths from the start to the end collect scores, and the best score is kept with a count">
      <style>{`
        .ov1301 svg { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
        .ov1301 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1301 .best { fill: var(--primary); opacity: .6; animation: ov1301-walk 6s steps(1) infinite; }
        .ov1301 .path { fill: none; stroke: var(--primary); stroke-width: 2.5; stroke-dasharray: 150; stroke-dashoffset: 150; animation: ov1301-draw 6s ease-in-out infinite; }
        .ov1301 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1301 .cap { fill: var(--text-dim); font-size: 9px; }
        @keyframes ov1301-walk { 0%,100% { opacity: .3; } 50% { opacity: .9; } }
        @keyframes ov1301-draw { 0% { stroke-dashoffset: 150; } 70%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1301 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 170">
        {[0,1,2].flatMap(r => [0,1,2].map(c => <g key={r+'-'+c}><rect className={r===c?'best':'c'} x={18+c*70} y={10+r*48} width="58" height="40" rx="4" /><text x={47+c*70} y={30+r*48}>{(r+c)%4}</text></g>))}
        <path className="path" d="M47 30 L47 78 L117 78 L117 126 L187 126" />
        <text className="cap" x="18" y="164">Track the best total and how many routes reach it.</text>
      </svg>
    </div>
  )
}
