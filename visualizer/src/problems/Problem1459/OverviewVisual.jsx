export default function OverviewVisual() {
  return (
    <div className="ov1459" role="img" aria-label="Points on a plane; four of them that form the corners of an axis-aligned rectangle are highlighted and their area shown">
      <style>{`
        .ov1459 svg { width: 100%; max-width: 340px; height: auto; display: block; margin: 0 auto; }
        .ov1459 .p { fill: var(--surface2); stroke: var(--border); }
        .ov1459 .corner { fill: var(--primary); animation: ov1459-c 4s ease-in-out infinite; }
        .ov1459 .box { fill: var(--primary); opacity: .12; stroke: var(--primary); stroke-width: 2; animation: ov1459-box 4s ease-in-out infinite; }
        .ov1459 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1459-c { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
        @keyframes ov1459-box { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1459 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <rect className="box" x="60" y="40" width="120" height="70" />
        {[[60,40],[180,40],[60,110],[180,110]].map(([x,y],i) => <circle key={i} className="corner" cx={x} cy={y} r="5" />)}
        <circle className="p" cx="230" cy="30" r="5" /><circle className="p" cx="30" cy="130" r="5" />
        <text className="cap" x="14" y="144">Corners of an axis-parallel rectangle; add up the areas.</text>
      </svg>
    </div>
  )
}
