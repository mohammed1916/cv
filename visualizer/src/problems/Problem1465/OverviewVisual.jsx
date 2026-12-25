export default function OverviewVisual() {
  return (
    <div className="ov1465" role="img" aria-label="A cake with horizontal and vertical cuts; the largest piece formed by the cuts is highlighted">
      <style>{`
        .ov1465 svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; }
        .ov1465 .cake { fill: var(--surface2); stroke: var(--border); }
        .ov1465 .big { fill: var(--primary); opacity: .35; animation: ov1465-big 4s ease-in-out infinite; }
        .ov1465 .cut { stroke: var(--text-dim); stroke-width: 2; stroke-dasharray: 4 3; }
        .ov1465 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1465-big { 0%,100% { opacity: .2; } 50% { opacity: .7; } }
        @media (prefers-reduced-motion: reduce) { .ov1465 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 170">
        <rect className="cake" x="14" y="14" width="200" height="130" rx="6" />
        <rect className="big" x="14" y="14" width="120" height="70" rx="6" />
        <line className="cut" x1="134" y1="14" x2="134" y2="144" /><line className="cut" x1="14" y1="84" x2="214" y2="84" />
        <text className="cap" x="14" y="162">Largest piece left after all the cuts.</text>
      </svg>
    </div>
  )
}
