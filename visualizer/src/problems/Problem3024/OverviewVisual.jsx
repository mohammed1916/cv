export default function OverviewVisual() {
  const sides = [3, 4, 5]
  return (
    <div className="ov3024" role="img" aria-label="Classify a triangle from its three side lengths as equilateral, isosceles, scalene, or not a triangle">
      <style>{`
        .ov3024 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3024 svg { overflow: visible; }
        .ov3024 .tri { fill: color-mix(in srgb, var(--primary) 12%, transparent); stroke: var(--primary); stroke-width: 2; animation: ov3024-p 3.6s ease-in-out infinite; }
        .ov3024 .lbl { fill: var(--text); font-size: 11px; text-anchor: middle; }
        .ov3024 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3024-p { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3024 * { animation: none !important } }
      `}</style>
      <svg width="200" height="130" viewBox="0 0 200 130" role="presentation">
        <polygon className="tri" points="20,110 180,110 110,30" />
        <text className="lbl" x="100" y="125">{sides[0]}</text>
        <text className="lbl" x="55" y="62">{sides[1]}</text>
        <text className="lbl" x="158" y="62">{sides[2]}</text>
      </svg>
      <div className="info">all three equal: equilateral; two equal: isosceles; none: scalene</div>
    </div>
  )
}
