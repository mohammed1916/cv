export default function OverviewVisual() {
  return (
    <div className="ov1274" role="img" aria-label="Probe points inside a rectangle; each probe answers yes or no to whether a ship is inside">
      <style>{`
        .ov1274 svg { width: 100%; max-width: 420px; height: auto; display: block; margin: 0 auto; }
        .ov1274 .box { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 5 4; }
        .ov1274 .ship { fill: var(--primary); }
        .ov1274 .probe { fill: none; stroke: var(--text-dim); stroke-width: 1.5; animation: ov1274-scan 3s linear infinite; }
        .ov1274 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1274-scan { 0% { transform: translate(0,0); opacity: 1; } 45% { transform: translate(120px, 40px); opacity: 1; } 50%,100% { transform: translate(120px, 40px); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1274 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <rect className="box" x="20" y="20" width="170" height="100" />
        <rect className="ship" x="60" y="50" width="22" height="10" rx="3" />
        <rect className="ship" x="130" y="90" width="30" height="10" rx="3" />
        <circle className="probe" cx="40" cy="40" r="8" />
        <text className="cap" x="205" y="40">Ask: any ship</text>
        <text className="cap" x="205" y="58">inside this box?</text>
        <text className="cap" x="205" y="90">Only yes/no</text>
        <text className="cap" x="205" y="106">answers allowed.</text>
      </svg>
    </div>
  )
}
