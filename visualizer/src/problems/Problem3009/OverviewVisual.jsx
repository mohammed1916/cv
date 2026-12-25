export default function OverviewVisual() {
  const segs = [{ x: 40, lo: 20, hi: 90 }, { x: 100, lo: 50, hi: 110 }, { x: 160, lo: 60, hi: 100 }]
  const level = 70
  return (
    <div className="ov3009" role="img" aria-label="Vertical segments are crossed by a horizontal line at one height; pick the height that crosses the most segments">
      <style>{`
        .ov3009 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov3009 svg { overflow: visible; }
        .ov3009 .seg { stroke: var(--text-dim); stroke-width: 3; stroke-linecap: round; }
        .ov3009 .hit { stroke: var(--primary); }
        .ov3009 .sweep { stroke: var(--primary); stroke-width: 2; stroke-dasharray: 4 3; animation: ov3009-y 4s ease-in-out infinite; }
        .ov3009 .info { color: var(--text-dim); }
        @keyframes ov3009-y { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-20px) } }
        @media (prefers-reduced-motion: reduce) { .ov3009 * { animation: none !important } }
      `}</style>
      <svg width="210" height="130" viewBox="0 0 210 130" role="presentation">
        {segs.map((s, i) => <line key={i} className={`seg ${level >= s.lo && level <= s.hi ? 'hit' : ''}`} x1={s.x} x2={s.x} y1={120 - s.lo} y2={120 - s.hi} />)}
        <line className="sweep" x1="10" x2="200" y1={120 - level} y2={120 - level} />
      </svg>
      <div className="info">a horizontal level that crosses the most vertical segments is the answer</div>
    </div>
  )
}
