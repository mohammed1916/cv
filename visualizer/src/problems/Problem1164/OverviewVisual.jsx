export default function OverviewVisual() {
  const changes = [['Day 1', 10], ['Day 5', 12], ['Day 9', 8]]
  return (
    <figure className="ov1164" aria-label="Find a product's price on a given date from its dated price changes, with a default before the first change">
      <style>{`
        .ov1164 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1164 .steps { display: flex; align-items: flex-end; gap: 4px; height: 90px; border-bottom: 2px solid var(--border); }
        .ov1164 .seg { flex: 1; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 4px 0 0; display: grid; place-items: start center; font-size: 11px; padding-top: 2px; }
        .ov1164 .seg.cur { background: var(--primary); color: var(--surface2); animation: ov1164-scan 4.5s steps(3) infinite; }
        @keyframes ov1164-scan { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1164 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1164 .seg.cur { animation: none } }
      `}</style>
      <div className="steps">{changes.map(([d, p], i) => (
        <div key={d} className={`seg${i === 1 ? ' cur' : ''}`} style={{ height: `${p * 7}%` }}>{p}</div>
      ))}</div>
      <div className="note">a query date uses the latest change on or before it; earlier dates use the default price</div>
    </figure>
  )
}
