export default function OverviewVisual() {
  return (
    <div className="ov1340" role="img" aria-label="From one bar, jumps go to nearby lower bars within a range, and the longest chain of jumps is counted">
      <style>{`
        .ov1340 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1340 .b { fill: var(--surface2); stroke: var(--border); }
        .ov1340 .hop { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 5 3; animation: ov1340-hop 4s linear infinite; }
        .ov1340 .start { fill: var(--primary); }
        .ov1340 text { fill: var(--text); font-size: 10px; text-anchor: middle; }
        .ov1340 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1340-hop { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -32; } }
        @media (prefers-reduced-motion: reduce) { .ov1340 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        {[6,4,9,3,5,2].map((v,i) => <g key={i}><rect className={i===0?'start':'b'} x={14+i*50} y={100-v*8} width="36" height={v*8} rx="4" /><text x={32+i*50} y="112">{v}</text></g>)}
        <path className="hop" d="M32 60 Q82 20 132 58" />
        <text className="cap" x="14" y="140">Jump to a lower neighbour within reach; find the longest chain.</text>
      </svg>
    </div>
  )
}
