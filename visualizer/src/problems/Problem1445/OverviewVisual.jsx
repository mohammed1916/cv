export default function OverviewVisual() {
  return (
    <div className="ov1445" role="img" aria-label="Two rows of daily sales of apples and oranges; the daily difference is apples minus oranges">
      <style>{`
        .ov1445 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1445 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1445 .ap { fill: var(--primary); opacity: .55; animation: ov1445-a 4s ease-in-out infinite; }
        .ov1445 .or { fill: var(--text-dim); opacity: .35; }
        .ov1445 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1445 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1445-a { 0%,100% { transform: scaleX(.8); transform-origin: 0 0; } 50% { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) { .ov1445 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <text x="14" y="30">apples</text><rect className="ap" x="80" y="18" width="200" height="22" rx="4" />
        <text x="14" y="66">oranges</text><rect className="or" x="80" y="54" width="130" height="22" rx="4" />
        <text className="cap" x="14" y="106">Difference = apples - oranges, for each date.</text>
      </svg>
    </div>
  )
}
