export default function OverviewVisual() {
  const groups = [[3, 3, 3], [5, 5], [7]]
  return (
    <div className="ov2910" role="img" aria-label="Equal values share a group and group sizes differ by at most one">
      <style>{`
        .ov2910 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2910 .grp { display: flex; gap: 4px; padding: 6px; border: 1px dashed var(--border); border-radius: 8px; background: var(--surface2); }
        .ov2910 .v { width: 24px; height: 24px; display: grid; place-items: center; border-radius: 4px; background: var(--primary); color: #fff; font-size: 11px; font-weight: 700; animation: ov2910-in 4s ease-in-out infinite; }
        .ov2910 .row { display: flex; gap: 10px; }
        .ov2910 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2910-in { 0%, 15% { transform: translateY(-10px); opacity: 0 } 35%, 100% { transform: translateY(0); opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2910 * { animation: none !important } }
      `}</style>
      <div className="row">
        {groups.map((g, gi) => (
          <div key={gi} className="grp">
            {g.map((v, i) => <div key={i} className="v" style={{ background: v === 3 ? '#0ea5e9' : v === 5 ? '#f59e0b' : 'var(--primary)' }}>{v}</div>)}
          </div>
        ))}
      </div>
      <div className="info">same values together; group sizes within one of each other</div>
    </div>
  )
}
