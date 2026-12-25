export default function OverviewVisual() {
  const map = [['id', 'user_id'], ['name', 'user_name'], ['age', 'user_age']]
  return (
    <div className="ov2885" role="img" aria-label="Column headers swap to new names through a mapping">
      <style>{`
        .ov2885 { display: flex; gap: 14px; align-items: center; justify-content: center; flex-wrap: wrap; padding: 12px 0; }
        .ov2885 .col { display: flex; flex-direction: column; gap: 6px; }
        .ov2885 .h { display: inline-grid; min-width: 120px; padding: 6px 10px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); color: var(--text); font-size: 13px; font-weight: 600; }
        .ov2885 .h span { grid-area: 1 / 1; transition: none; }
        .ov2885 .old { animation: ov2885-a 3.6s ease-in-out infinite; }
        .ov2885 .new { opacity: 0; color: var(--primary); animation: ov2885-b 3.6s ease-in-out infinite; }
        .ov2885 .arr { color: var(--primary); font-size: 20px; animation: ov2885-n 3.6s ease-in-out infinite; }
        @keyframes ov2885-a { 0%, 30% { opacity: 1 } 45%, 100% { opacity: 0 } }
        @keyframes ov2885-b { 0%, 30% { opacity: 0 } 45%, 85% { opacity: 1 } 100% { opacity: 0 } }
        @keyframes ov2885-n { 0%, 100% { opacity: 0.4 } 40%, 80% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2885 * { animation: none !important } .ov2885 .new { opacity: 1 } .ov2885 .old { opacity: 0 } }
      `}</style>
      <div className="col">
        {map.map(([from]) => <div key={from} className="h"><span className="old">{from}</span><span className="new">{map.find(m => m[0] === from)[1]}</span></div>)}
      </div>
      <div className="arr" aria-hidden="true">→</div>
      <div className="col">
        {map.map(([, to]) => <div key={to} className="h" style={{ color: 'var(--primary)' }}>{to}</div>)}
      </div>
    </div>
  )
}
