export default function OverviewVisual() {
  return (
    <div className="ov1279" role="img" aria-label="Two crossing roads take turns with green lights, and cars only move on the green road">
      <style>{`
        .ov1279 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1279 .road { fill: var(--surface2); stroke: var(--border); }
        .ov1279 .g1 { fill: var(--primary); animation: ov1279-a 4s steps(1) infinite; }
        .ov1279 .g2 { fill: var(--primary); animation: ov1279-b 4s steps(1) infinite; }
        .ov1279 .car { fill: var(--text-dim); animation: ov1279-car 4s linear infinite; }
        .ov1279 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        @keyframes ov1279-a { 0%,49% { opacity: 1; } 50%,100% { opacity: .15; } }
        @keyframes ov1279-b { 0%,49% { opacity: .15; } 50%,100% { opacity: 1; } }
        @keyframes ov1279-car { 0% { transform: translateX(0); } 100% { transform: translateX(60px); } }
        @media (prefers-reduced-motion: reduce) { .ov1279 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 260 180">
        <rect className="road" x="110" y="0" width="40" height="180" />
        <rect className="road" x="0" y="70" width="260" height="40" />
        <circle className="g1" cx="130" cy="40" r="8" />
        <circle className="g2" cx="230" cy="90" r="8" />
        <rect className="car" x="40" y="80" width="14" height="10" rx="2" />
        <text className="cap" x="130" y="170">One direction at a time. Lights switch, cars wait.</text>
      </svg>
    </div>
  )
}
