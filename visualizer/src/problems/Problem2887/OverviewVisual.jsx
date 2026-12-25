export default function OverviewVisual() {
  const vals = ['5', null, '2', null]
  return (
    <div className="ov2887" role="img" aria-label="Blank quantity cells fill with zero">
      <style>{`
        .ov2887 { display: flex; flex-direction: column; gap: 6px; align-items: center; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2887 .c { width: 150px; display: flex; justify-content: space-between; padding: 6px 12px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); }
        .ov2887 .gap { color: var(--text-dim); font-style: italic; }
        .ov2887 .fill { color: var(--primary); font-weight: 700; opacity: 0; animation: ov2887-fill 3.2s ease-in-out infinite; }
        @keyframes ov2887-fill { 0%, 30% { opacity: 0 } 50%, 90% { opacity: 1 } 100% { opacity: 0 } }
        @media (prefers-reduced-motion: reduce) { .ov2887 * { animation: none !important } .ov2887 .fill { opacity: 1 } }
      `}</style>
      <span style={{ color: 'var(--text-dim)', fontSize: 12 }}>quantity</span>
      {vals.map((v, i) => (
        <div key={i} className="c">
          <span>product {i + 1}</span>
          {v === null ? <span className="gap">? <span className="fill">0</span></span> : <strong>{v}</strong>}
        </div>
      ))}
    </div>
  )
}
