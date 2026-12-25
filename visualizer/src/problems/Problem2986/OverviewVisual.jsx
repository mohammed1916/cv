export default function OverviewVisual() {
  const user = [30, 20, 45]
  return (
    <div className="ov2986" role="img" aria-label="Keep a user when their third spend is bigger than both of the first two spends">
      <style>{`
        .ov2986 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2986 .row { display: flex; gap: 10px; align-items: flex-end; height: 100px; }
        .ov2986 .bar { width: 46px; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; border-radius: 6px 6px 0 0; background: var(--surface2); border: 1px solid var(--border); padding-bottom: 3px; font-size: 12px; }
        .ov2986 .third { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2986-p 3.2s ease-in-out infinite; }
        .ov2986 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2986-p { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2986 * { animation: none !important } }
      `}</style>
      <div className="row">
        {user.map((v, i) => <div key={i} style={{ height: v * 2 }} className={`bar ${i === 2 ? 'third' : ''}`}>{v}<small>spend {i + 1}</small></div>)}
      </div>
      <div className="info">the third bar must beat both earlier bars</div>
    </div>
  )
}
