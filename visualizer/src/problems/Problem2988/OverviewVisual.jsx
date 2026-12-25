export default function OverviewVisual() {
  const depts = [['Sales', 4], ['Tech', 9], ['Ops', 6]]
  return (
    <div className="ov2988" role="img" aria-label="Find the department with the most staff and report its manager">
      <style>{`
        .ov2988 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2988 .row { display: flex; gap: 14px; align-items: flex-end; height: 100px; }
        .ov2988 .col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .ov2988 .bar { width: 46px; background: var(--surface2); border: 1px solid var(--border); border-radius: 5px 5px 0 0; }
        .ov2988 .top .bar { background: var(--primary); border-color: var(--primary); animation: ov2988-p 3s ease-in-out infinite; }
        .ov2988 .crown { color: var(--primary); font-weight: 700; }
        .ov2988 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2988-p { 0%, 100% { opacity: 0.7 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2988 * { animation: none !important } }
      `}</style>
      <div className="row">
        {depts.map(([n, staff]) => (
          <div key={n} className={`col ${staff === 9 ? 'top' : ''}`}>
            {staff === 9 && <span className="crown">largest</span>}
            <div className="bar" style={{ height: staff * 8 }} />
            <span>{n}: {staff}</span>
          </div>
        ))}
      </div>
      <div className="info">the manager of the largest department is the answer</div>
    </div>
  )
}
