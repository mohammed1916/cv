export default function OverviewVisual() {
  const n = 6
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return [100 + 60 * Math.cos(a), 80 + 60 * Math.sin(a)]
  })
  return (
    <figure className="ov1259" aria-label="Count ways to pair people around a circle with handshakes that never cross">
      <style>{`
        .ov1259 { margin: 0; display: grid; justify-items: center; gap: 6px; color: var(--text); }
        .ov1259 svg { width: 200px; height: 160px; overflow: visible; }
        .ov1259 .ring { fill: none; stroke: var(--border); stroke-width: 2; }
        .ov1259 .hs { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 160; animation: ov1259-draw 4s ease-in-out infinite; }
        .ov1259 .hs.b { animation-delay: 1.3s; }
        @keyframes ov1259-draw { 0%, 100% { stroke-dashoffset: 160; opacity: .4 } 50% { stroke-dashoffset: 0; opacity: 1 } }
        .ov1259 .dot { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1259 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1259 .hs { animation: none } }
      `}</style>
      <svg viewBox="0 0 200 160" role="img" aria-label="six people on a circle with two handshake lines">
        <circle className="ring" cx="100" cy="80" r="60" />
        <line className="hs" x1={pts[0][0]} y1={pts[0][1]} x2={pts[1][0]} y2={pts[1][1]} />
        <line className="hs b" x1={pts[2][0]} y1={pts[2][1]} x2={pts[5][0]} y2={pts[5][1]} />
        {pts.map(([x, y], i) => <circle key={i} className="dot" cx={x} cy={y} r="6" />)}
      </svg>
      <div className="note">handshakes drawn as chords must not cross; nested pairings decide the count</div>
    </figure>
  )
}
