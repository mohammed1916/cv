export default function OverviewVisual() {
  return (
    <div className="ov1289" role="img" aria-label="A falling path moves one row down per step, never reusing the same column in consecutive rows">
      <style>{`
        .ov1289 svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; }
        .ov1289 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1289 .step { fill: var(--primary); animation: ov1289-step 4s steps(1) infinite; }
        .ov1289 .cap { fill: var(--text-dim); font-size: 10px; }
        .ov1289 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        @keyframes ov1289-step { 0%,24% { opacity: 1; transform: translate(0,0); } 25%,49% { transform: translate(40px, 40px); } 50%,100% { transform: translate(40px, 40px); } }
        @media (prefers-reduced-motion: reduce) { .ov1289 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 170">
        {[0,1,2,3].flatMap(r => [0,1,2].map(c => <g key={r+'-'+c}><rect className="c" x={20+c*60} y={8+r*38} width="50" height="30" rx="4" /><text x={45+c*60} y={23+r*38}>{(r*3+c)%7+1}</text></g>))}
        <rect className="step" x="20" y="8" width="50" height="30" rx="4" opacity=".4" />
        <text className="cap" x="20" y="164">Next row: any column except the one just used.</text>
      </svg>
    </div>
  )
}
