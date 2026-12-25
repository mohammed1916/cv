export default function OverviewVisual() {
  return (
    <div className="ov1306" role="img" aria-label="From a start cell, jumps move forward or backward by the cell's value; a zero cell is the target">
      <style>{`
        .ov1306 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1306 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1306 .z { fill: var(--primary); animation: ov1306-z 3s ease-in-out infinite; }
        .ov1306 .hop { stroke: var(--primary); stroke-width: 2; fill: none; stroke-dasharray: 6 4; animation: ov1306-hop 4s linear infinite; }
        .ov1306 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1306 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1306-z { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @keyframes ov1306-hop { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -40; } }
        @media (prefers-reduced-motion: reduce) { .ov1306 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[4,2,3,0,3,1].map((v,i) => <g key={i}><rect className={v===0?'z':'c'} x={12+i*50} y="24" width="42" height="34" rx="5" /><text x={33+i*50} y="41">{v}</text></g>)}
        <path className="hop" d="M33 24 Q100 0 157 24" />
        <text className="cap" x="12" y="94">From the start, step left or right by the value there.</text>
        <text className="cap" x="12" y="112">Can you land on a cell holding zero?</text>
      </svg>
    </div>
  )
}
