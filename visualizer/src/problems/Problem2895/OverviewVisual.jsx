export default function OverviewVisual() {
  const procs = [
    { name: 'P1', free: 2, tasks: [3, 2, 4, 1] },
    { name: 'P2', free: 5, tasks: [2, 2, 3, 1] },
  ]
  return (
    <div className="ov2895" role="img" aria-label="Each processor starts at its free time and runs four tasks; the latest finish is the answer">
      <style>{`
        .ov2895 { display: flex; flex-direction: column; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2895 .lane { display: flex; align-items: center; gap: 6px; }
        .ov2895 .lbl { width: 90px; text-align: right; color: var(--text-dim); }
        .ov2895 .pad { display: inline-block; height: 16px; width: calc(var(--f) * 14px); }
        .ov2895 .seg { display: flex; gap: 3px; }
        .ov2895 .task { height: 20px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); transform-origin: left; animation: ov2895-run 4s ease-in-out infinite; }
        .ov2895 .task:nth-child(2) { animation-delay: 0.3s; }
        .ov2895 .task:nth-child(3) { animation-delay: 0.6s; }
        .ov2895 .task:nth-child(4) { animation-delay: 0.9s; }
        .ov2895 .end { color: var(--primary); font-weight: 700; margin-left: 6px; }
        @keyframes ov2895-run { 0% { opacity: 0.2; transform: scaleX(0.4) } 40%, 100% { opacity: 1; transform: scaleX(1) } }
        @media (prefers-reduced-motion: reduce) { .ov2895 * { animation: none !important } }
      `}</style>
      {procs.map(p => {
        const end = p.free + p.tasks.reduce((a, b) => a + b, 0)
        return (
          <div key={p.name} className="lane">
            <span className="lbl">{p.name} free at {p.free}</span>
            <span className="pad" style={{ '--f': p.free }} />
            <div className="seg">
              {p.tasks.map((t, i) => <div key={i} className="task" style={{ width: t * 16 }} />)}
            </div>
            <span className="end">ends {end}</span>
          </div>
        )
      })}
      <div style={{ color: 'var(--text-dim)' }}>answer = the latest end time</div>
    </div>
  )
}
