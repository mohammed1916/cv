export default function OverviewVisual() {
  return (
    <div className="ov1353" role="img" aria-label="Events with start and end days; each day one event is attended, choosing the one ending soonest">
      <style>{`
        .ov1353 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1353 .ev { fill: var(--surface2); stroke: var(--border); }
        .ov1353 .pick { fill: var(--primary); opacity: .6; animation: ov1353-pick 5s steps(1) infinite; }
        .ov1353 .day { stroke: var(--border); stroke-dasharray: 3 3; }
        .ov1353 text { fill: var(--text-dim); font-size: 9px; }
        .ov1353 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1353-pick { 0%,100% { transform: translateX(0); } 50% { transform: translateX(40px); } }
        @media (prefers-reduced-motion: reduce) { .ov1353 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[0,1,2,3,4,5,6,7].map(i => <line key={i} className="day" x1={20+i*38} y1="18" x2={20+i*38} y2="92" />)}
        <rect className="ev" x="20" y="24" width="76" height="18" rx="4" />
        <rect className="ev" x="60" y="50" width="100" height="18" rx="4" />
        <rect className="ev" x="130" y="76" width="50" height="18" rx="4" />
        <rect className="pick" x="20" y="24" width="76" height="18" rx="4" />
        <text className="cap" x="12" y="118">Each day, attend the open event that ends soonest.</text>
      </svg>
    </div>
  )
}
