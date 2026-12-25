export default function OverviewVisual() {
  const cities = ['Oslo', 'Rome']
  const months = ['Jan', 'Feb']
  const cells = [[0, 0], [0, 1], [1, 0], [1, 1]]
  return (
    <div className="ov2889" role="img" aria-label="Long rows drop into a month by city grid">
      <style>{`
        .ov2889 { display: flex; gap: 18px; align-items: center; justify-content: center; flex-wrap: wrap; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2889 .long { display: flex; flex-direction: column; gap: 4px; }
        .ov2889 .row { padding: 3px 8px; border: 1px solid var(--border); border-radius: 4px; background: var(--surface2); white-space: nowrap; animation: ov2889-drop 4s ease-in-out infinite; }
        .ov2889 .row:nth-child(2) { animation-delay: 0.4s; }
        .ov2889 .row:nth-child(3) { animation-delay: 0.8s; }
        .ov2889 .row:nth-child(4) { animation-delay: 1.2s; }
        .ov2889 .grid { display: grid; grid-template-columns: 56px 60px 60px; gap: 4px; }
        .ov2889 .cell { height: 26px; display: grid; place-items: center; border: 1px dashed var(--border); border-radius: 4px; color: var(--primary); font-weight: 700; opacity: 0.25; animation: ov2889-fill 4s ease-in-out infinite; }
        .ov2889 .cell:nth-child(n+4) { animation-delay: 0.6s; }
        @keyframes ov2889-drop { 0%, 10% { transform: translateX(-10px); opacity: 0 } 30%, 100% { transform: translateX(0); opacity: 1 } }
        @keyframes ov2889-fill { 0%, 35% { opacity: 0.25; border-style: dashed } 55%, 100% { opacity: 1; border-style: solid } }
        @media (prefers-reduced-motion: reduce) { .ov2889 * { animation: none !important } }
      `}</style>
      <div className="long">
        <div className="row">Jan · Oslo · 4</div>
        <div className="row">Jan · Rome · 9</div>
        <div className="row">Feb · Oslo · 7</div>
        <div className="row">Feb · Rome · 2</div>
      </div>
      <div className="grid">
        <div />
        {cities.map(c => <div key={c} style={{ textAlign: 'center', color: 'var(--text-dim)' }}>{c}</div>)}
        {months.map((m, r) => [
          <div key={m} style={{ color: 'var(--text-dim)' }}>{m}</div>,
          ...cells.filter(([rr]) => rr === r).map(([, c]) => <div key={`${m}-${c}`} className="cell">{[[4, 9], [7, 2]][r][c]}</div>),
        ])}
      </div>
    </div>
  )
}
