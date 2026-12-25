export default function OverviewVisual() {
  return (
    <div className="ov1345" role="img" aria-label="Jumps from an index reach neighbours and any index with the same value, and the fewest jumps to the end are counted">
      <style>{`
        .ov1345 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1345 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1345 .same { fill: var(--primary); opacity: .4; animation: ov1345-same 4s ease-in-out infinite; }
        .ov1345 .arc { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 5 3; }
        .ov1345 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1345 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1345-same { 0%,100% { opacity: .15; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1345 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[7,3,7,5,3,9].map((v,i) => <g key={i}><rect className={v===7?'same':'c'} x={12+i*50} y="44" width="40" height="30" rx="4" /><text x={32+i*50} y="59">{v}</text></g>)}
        <path className="arc" d="M32 40 Q112 6 192 40" />
        <text className="cap" x="12" y="104">Jump to a neighbour or to any equal value; count the fewest jumps.</text>
      </svg>
    </div>
  )
}
