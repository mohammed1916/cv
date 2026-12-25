export default function OverviewVisual() {
  return (
    <div className="ov1422" role="img" aria-label="A binary string is split at each position; zeros on the left and ones on the right are counted for each split">
      <style>{`
        .ov1422 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1422 .b { fill: var(--surface2); stroke: var(--border); }
        .ov1422 .split { stroke: var(--primary); stroke-width: 2.5; animation: ov1422-slide 5s steps(5) infinite; }
        .ov1422 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1422 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1422-slide { 0% { transform: translateX(0); } 100% { transform: translateX(160px); } }
        @media (prefers-reduced-motion: reduce) { .ov1422 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'011101'.split('').map((b,i) => <g key={i}><rect className="b" x={14+i*48} y="20" width="38" height="34" rx="5" /><text x={33+i*48} y="37">{b}</text></g>)}
        <line className="split" x1="8" y1="12" x2="8" y2="62" />
        <text className="cap" x="14" y="88">Score = zeros left of the split + ones right of it. Maximise.</text>
      </svg>
    </div>
  )
}
