export default function OverviewVisual() {
  const sticks = [9, 2, 4, 3]
  return (
    <div className="ov2971" role="img" aria-label="Sticks form a polygon when the longest side is shorter than the sum of the others">
      <style>{`
        .ov2971 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2971 .row { display: flex; gap: 8px; align-items: center; }
        .ov2971 .s { height: 10px; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2971 .use { background: var(--primary); border-color: var(--primary); }
        .ov2971 .info { color: var(--text-dim); font-size: 11px; }
        .ov2971 .sum { font-weight: 700; color: var(--primary); animation: ov2971-p 3s ease-in-out infinite; }
        @keyframes ov2971-p { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2971 * { animation: none !important } }
      `}</style>
      {sticks.map((v, i) => (
        <div key={i} className="row">
          <div className={`s ${i > 0 ? 'use' : ''}`} style={{ width: v * 14 }} />
          <span>{v}</span>
        </div>
      ))}
      <div className="sum">the 9 stick fails: 2 + 4 + 3 = 9 is not above 9</div>
      <div className="info">take the largest sides that still close the shape</div>
    </div>
  )
}
