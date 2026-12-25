export default function OverviewVisual() {
  const rows = [['Q1', 4, 1], ['Q1', 2, 3], ['Q2', 5, 4]]
  return (
    <figure className="ov1211" aria-label="For each query name, report the average quality and the percentage of poor results">
      <style>{`
        .ov1211 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1211 .r { display: grid; grid-template-columns: 60px 1fr 1fr; gap: 8px; align-items: center; font-size: 12px; padding: 4px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1211 .poor { color: var(--primary); font-weight: 700; animation: ov1211-pulse 3.4s ease-in-out infinite; }
        @keyframes ov1211-pulse { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1211 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1211 .poor { animation: none } }
      `}</style>
      {rows.map(([q, r, p], i) => (
        <div className="r" key={i}><span>{q}</span><span>position {r}</span><span className={p < 3 ? 'poor' : ''}>rating {p}</span></div>
      ))}
      <div className="note">quality averages the ratio of rating to position; poor queries have ratings below three</div>
    </figure>
  )
}
