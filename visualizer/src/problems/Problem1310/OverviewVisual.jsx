export default function OverviewVisual() {
  return (
    <div className="ov1310" role="img" aria-label="An array with prefix XOR values; a query range is answered by XOR of two stored prefixes">
      <style>{`
        .ov1310 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1310 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1310 .range { fill: var(--primary); opacity: .3; animation: ov1310-range 4s ease-in-out infinite; }
        .ov1310 .arc { fill: none; stroke: var(--primary); stroke-width: 2; }
        .ov1310 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1310 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1310-range { 0%,100% { transform: scaleX(.6); transform-origin: 20px 0; } 50% { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) { .ov1310 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[1,3,5,7,2,4].map((v,i) => <g key={i}><rect className="c" x={12+i*50} y="30" width="42" height="30" rx="4" /><text x={33+i*50} y="45">{v}</text></g>)}
        <rect className="range" x="62" y="26" width="150" height="38" rx="5" />
        <text className="cap" x="12" y="96">Many range queries: answer each as XOR of two prefix values.</text>
        <text className="cap" x="12" y="114">Build prefixes once, then each query is O(1).</text>
      </svg>
    </div>
  )
}
