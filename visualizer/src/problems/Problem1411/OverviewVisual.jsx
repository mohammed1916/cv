export default function OverviewVisual() {
  return (
    <div className="ov1411" role="img" aria-label="A three-column grid is coloured row by row; each new row must differ from the row above in every column">
      <style>{`
        .ov1411 svg { width: 100%; max-width: 280px; height: auto; display: block; margin: 0 auto; }
        .ov1411 .a { fill: var(--primary); opacity: .6; }
        .ov1411 .b { fill: var(--text-dim); opacity: .4; }
        .ov1411 .row { animation: ov1411-row 6s steps(1) infinite; }
        .ov1411 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1411-row { 0%,100% { opacity: 1; } 50% { opacity: .5; } }
        @media (prefers-reduced-motion: reduce) { .ov1411 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 150">
        {[0,1,2].map(r => <g key={r} className="row" style={{animationDelay:`${r*.5}s`}}>{[0,1,2].map(c => <rect key={c} className={(r+c)%2?'a':'b'} x={14+c*72} y={12+r*40} width="64" height="32" rx="4" />)}</g>)}
        <text className="cap" x="14" y="144">Every row must differ from the one above in each column.</text>
      </svg>
    </div>
  )
}
