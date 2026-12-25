export default function OverviewVisual() {
  const projects = [{ p: 'P1', years: [3, 2, 1] }, { p: 'P2', years: [4, 4] }]
  return (
    <figure className="ov1075" aria-label="Average experience per project, rounded to two decimals">
      <style>{`
        .ov1075 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1075 .row { display: flex; align-items: center; gap: 8px; }
        .ov1075 .tag { width: 40px; font-weight: 600; }
        .ov1075 .dot { width: 26px; height: 26px; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); display: grid; place-items: center; font-size: 12px; }
        .ov1075 .avg { margin-left: auto; min-width: 64px; text-align: center; padding: 4px 8px; border-radius: 8px; background: var(--primary); color: var(--surface2); font-variant-numeric: tabular-nums; animation: ov1075-pop 3s ease-in-out infinite; }
        @keyframes ov1075-pop { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.08) } }
        @media (prefers-reduced-motion: reduce) { .ov1075 .avg { animation: none } }
      `}</style>
      {projects.map(({ p, years }) => (
        <div className="row" key={p}>
          <span className="tag">{p}</span>
          {years.map((y, i) => <span className="dot" key={i}>{y}</span>)}
          <span className="avg">{(years.reduce((a, b) => a + b, 0) / years.length).toFixed(2)}</span>
        </div>
      ))}
      <div className="row" style={{ color: 'var(--text-dim)', fontSize: 12 }}>each project: join, group, average, round to 2 places</div>
    </figure>
  )
}
