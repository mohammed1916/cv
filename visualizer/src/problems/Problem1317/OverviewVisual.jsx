export default function OverviewVisual() {
  return (
    <div className="ov1317" role="img" aria-label="Two numbers add to n; a pair is checked to see whether either number contains a zero digit">
      <style>{`
        .ov1317 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1317 .box { fill: var(--surface2); stroke: var(--border); }
        .ov1317 .ok { fill: var(--primary); animation: ov1317-slide 4s ease-in-out infinite; }
        .ov1317 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1317 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1317-slide { 0%,100% { transform: translateX(0); } 50% { transform: translateX(20px); } }
        @media (prefers-reduced-motion: reduce) { .ov1317 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        <rect className="box" x="20" y="20" width="70" height="36" rx="6" /><text x="55" y="38">a</text>
        <text x="120" y="38">+</text>
        <rect className="box" x="140" y="20" width="70" height="36" rx="6" /><text x="175" y="38">b</text>
        <text x="230" y="38">= n</text>
        <text className="cap" x="20" y="90">Neither a nor b may have a zero digit.</text>
      </svg>
    </div>
  )
}
