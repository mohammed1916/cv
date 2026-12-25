export default function OverviewVisual() {
  return (
    <div className="ov1281" role="img" aria-label="Digits of a number are multiplied in one lane and added in another, then subtracted">
      <style>{`
        .ov1281 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1281 .d { fill: var(--surface2); stroke: var(--primary); }
        .ov1281 .lane { fill: none; stroke: var(--border); stroke-dasharray: 3 3; }
        .ov1281 .pulse { animation: ov1281-pulse 3s ease-in-out infinite; }
        .ov1281 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; }
        .ov1281 .lbl { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1281-pulse { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1281 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <rect className="d" x="20" y="20" width="36" height="30" rx="4" /><text x="38" y="35">2</text>
        <rect className="d" x="66" y="20" width="36" height="30" rx="4" /><text x="84" y="35">3</text>
        <rect className="d" x="112" y="20" width="36" height="30" rx="4" /><text x="130" y="35">4</text>
        <rect className="lane" x="170" y="10" width="140" height="50" rx="6" />
        <text className="lbl" x="180" y="22">product</text><text className="pulse" x="240" y="40">24</text>
        <text className="lbl" x="180" y="48">sum</text><text className="pulse" x="240" y="56">9</text>
        <text x="160" y="104">24 - 9 = 15</text>
        <text className="lbl" x="160" y="130">Multiply the digits, add them, then subtract.</text>
      </svg>
    </div>
  )
}
