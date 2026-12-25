export default function OverviewVisual() {
  return (
    <div className="ov1444" role="img" aria-label="A round pizza with apples; cuts are made so that every piece gets at least one apple">
      <style>{`
        .ov1444 svg { width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; }
        .ov1444 .cut { stroke: var(--primary); stroke-width: 2.5; animation: ov1444-cut 5s ease-in-out infinite; }
        .ov1444 .dot { fill: var(--primary); }
        .ov1444 circle.pz { fill: var(--surface2); stroke: var(--border); }
        .ov1444 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        @keyframes ov1444-cut { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1444 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 220 230">
        <circle className="pz" cx="110" cy="110" r="90" />
        {[[70,60],[150,80],[120,160],[80,150],[160,140]].map(([x,y],i) => <circle key={i} className="dot" cx={x} cy={y} r="5" />)}
        <line className="cut" x1="110" y1="20" x2="110" y2="200" />
        <line className="cut" x1="20" y1="110" x2="200" y2="110" style={{animationDelay:'1s'}} />
        <text className="cap" x="110" y="222">Count ways to make k pieces, each with at least one apple.</text>
      </svg>
    </div>
  )
}
