export default function OverviewVisual() {
  const happy = [5, 4, 3, 2]
  const picks = [0, 1]
  return (
    <div className="ov3075" role="img" aria-label="Pick children in order of happiness; each later pick loses one point for every earlier pick">
      <style>{`
        .ov3075 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3075 .row { display: flex; gap: 8px; }
        .ov3075 .c { width: 56px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3075 .pick { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3075-p 3.2s ease-in-out infinite; }
        .ov3075 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3075-p { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov3075 * { animation: none !important } }
      `}</style>
      <div className="row">
        {happy.map((h, i) => <div key={i} className={`c ${picks.includes(i) ? 'pick' : ''}`}>{h}{picks.includes(i) && i === 1 ? <small> −1</small> : null}</div>)}
      </div>
      <div className="info">pick the largest first; each later pick is reduced by the number of earlier picks</div>
    </div>
  )
}
