export default function OverviewVisual() {
  return (
    <div className="ov1362" role="img" aria-label="Pairs of factors of num+1 and num+2 are tried; the pair whose product is closest to the target wins">
      <style>{`
        .ov1362 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1362 .rect { fill: none; stroke: var(--primary); stroke-width: 2.5; animation: ov1362-shape 6s steps(1) infinite; }
        .ov1362 .box { fill: var(--surface2); stroke: var(--border); }
        .ov1362 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1362 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1362-shape { 0%,45% { width: 120px; height: 40px; } 50%,100% { width: 60px; height: 80px; } }
        @media (prefers-reduced-motion: reduce) { .ov1362 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="box" x="20" y="20" width="260" height="70" rx="8" />
        <rect className="rect" x="40" y="34" width="120" height="40" rx="6" />
        <text x="100" y="54">2 x 6 = 12</text>
        <text x="220" y="54">close to 13?</text>
        <text className="cap" x="20" y="116">Compare the rectangles that fit near the target area.</text>
      </svg>
    </div>
  )
}
