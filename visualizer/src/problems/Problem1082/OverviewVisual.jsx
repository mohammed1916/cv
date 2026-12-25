export default function OverviewVisual() {
  const sellers = [['S1', 40], ['S2', 75], ['S3', 60]]
  return (
    <figure className="ov1082" aria-label="Add up each seller's sales and pick the highest total">
      <style>{`
        .ov1082 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1082 .col { display: flex; align-items: flex-end; gap: 16px; height: 110px; padding: 0 6px; border-bottom: 2px solid var(--border); }
        .ov1082 .c { width: 36px; display: grid; justify-items: center; font-size: 12px; }
        .ov1082 .b { width: 100%; background: var(--surface2); border: 1px solid var(--border); border-radius: 6px 6px 0 0; transform-origin: bottom; animation: ov1082-rise 4s ease-in-out infinite; }
        .ov1082 .top .b { background: var(--primary); }
        @keyframes ov1082-rise { 0%, 100% { transform: scaleY(.85) } 50% { transform: scaleY(1) } }
        @media (prefers-reduced-motion: reduce) { .ov1082 .b { animation: none } }
      `}</style>
      <div className="col">
        {sellers.map(([s, v]) => (
          <div className={`c${v === 75 ? ' top' : ''}`} key={s} style={{ height: '100%', justifyContent: 'flex-end' }}>
            <div className="b" style={{ height: `${v}%` }} />
            <span>{s}</span>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>sum per seller, then keep the tallest total</div>
    </figure>
  )
}
