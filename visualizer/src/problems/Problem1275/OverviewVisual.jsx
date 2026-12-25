export default function OverviewVisual() {
  return (
    <div className="ov1275" role="img" aria-label="Moves alternate X and O on a three by three board until one player has a full line">
      <style>{`
        .ov1275 svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; }
        .ov1275 .cell { fill: none; stroke: var(--border); stroke-width: 1.5; }
        .ov1275 text.mk { fill: var(--text); font-size: 20px; font-weight: 700; text-anchor: middle; dominant-baseline: middle; }
        .ov1275 .m1 { animation: ov1275-in 6s infinite; opacity: 0; }
        .ov1275 .m2 { animation: ov1275-in 6s infinite 1s; opacity: 0; }
        .ov1275 .m3 { animation: ov1275-in 6s infinite 2s; opacity: 0; }
        .ov1275 .win { stroke: var(--primary); stroke-width: 4; stroke-linecap: round; animation: ov1275-win 6s infinite; opacity: 0; }
        .ov1275 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        @keyframes ov1275-in { 0%,10% { opacity: 0; } 20%,100% { opacity: 1; } }
        @keyframes ov1275-win { 0%,70% { opacity: 0; } 80%,100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1275 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 200">
        {[0,1,2].flatMap(r => [0,1,2].map(c => <rect key={r+'-'+c} className="cell" x={20+c*68} y={10+r*56} width="64" height="52" />))}
        <text className="mk m1" x="52" y="36">X</text>
        <text className="mk m2" x="120" y="36">O</text>
        <text className="mk m3" x="52" y="92">X</text>
        <line className="win" x1="52" y1="46" x2="52" y2="150" />
        <text className="cap" x="120" y="190">Moves alternate; a full line ends the game.</text>
      </svg>
    </div>
  )
}
