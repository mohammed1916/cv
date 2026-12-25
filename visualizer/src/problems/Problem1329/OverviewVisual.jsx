export default function OverviewVisual() {
  return (
    <div className="ov1329" role="img" aria-label="Values on each diagonal slide into ascending order along their diagonal">
      <style>{`
        .ov1329 svg { width: 100%; max-width: 320px; height: auto; display: block; margin: 0 auto; }
        .ov1329 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1329 .diag { fill: var(--primary); opacity: .25; animation: ov1329-diag 5s ease-in-out infinite; }
        .ov1329 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1329 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1329-diag { 0%,100% { opacity: .15; } 50% { opacity: .6; } }
        @media (prefers-reduced-motion: reduce) { .ov1329 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 170">
        {[0,1,2,3].flatMap(r => [0,1,2,3].map(c => <g key={r+'-'+c}><rect className={r-c===0?'diag':'c'} x={12+c*54} y={10+r*36} width="48" height="30" rx="4" /><text x={36+c*54} y={25+r*36}>{(r*7+c*3)%9}</text></g>))}
        <text className="cap" x="12" y="164">Each diagonal is sorted from smallest to largest.</text>
      </svg>
    </div>
  )
}
