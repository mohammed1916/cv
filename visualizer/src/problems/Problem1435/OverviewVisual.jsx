export default function OverviewVisual() {
  return (
    <div className="ov1435" role="img" aria-label="Session durations are dropped into fixed bins, and empty bins still show as zero-height bars">
      <style>{`
        .ov1435 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1435 .bar { fill: var(--primary); opacity: .55; transform-origin: 0 100%; animation: ov1435-grow 4.5s ease-out infinite; }
        .ov1435 text { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        .ov1435 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1435-grow { 0%,100% { transform: scaleY(.6); } 50% { transform: scaleY(1); } }
        @media (prefers-reduced-motion: reduce) { .ov1435 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[[0,5,'<5'],[1,2,'5-10'],[2,0,'10-15'],[3,4,'15+']].map(([i,h,l]) => <g key={i}><rect className="bar" x={20+i*74} y={100-h*12} width="50" height={h*12} rx="4" style={{animationDelay:`${i*.2}s`}} /><text x={45+i*74} y="116">{l}</text></g>)}
        <text className="cap" x="14" y="14">Count sessions per duration bin; keep the empty bins.</text>
      </svg>
    </div>
  )
}
