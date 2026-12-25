export default function OverviewVisual() {
  return (
    <div className="ov1330" role="img" aria-label="A subarray is reversed in place, and the adjacent differences of the whole array are compared before and after">
      <style>{`
        .ov1330 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1330 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1330 .rev { fill: var(--primary); opacity: .4; animation: ov1330-flip 5s ease-in-out infinite; }
        .ov1330 .arc { fill: none; stroke: var(--primary); stroke-width: 2; }
        .ov1330 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1330 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1330-flip { 0%,100% { transform: scaleX(1); } 50% { transform: scaleX(.97); } }
        @media (prefers-reduced-motion: reduce) { .ov1330 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[2,9,4,7,1,8].map((v,i) => <g key={i}><rect className={i>=1&&i<=3?'rev':'c'} x={14+i*48} y="20" width="40" height="34" rx="5" /><text x={34+i*48} y="37">{v}</text></g>)}
        <path className="arc" d="M62 60 Q140 96 206 60" />
        <text className="cap" x="14" y="112">Flip one stretch. Total gaps between neighbours may rise.</text>
      </svg>
    </div>
  )
}
