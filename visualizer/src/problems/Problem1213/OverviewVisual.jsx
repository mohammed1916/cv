export default function OverviewVisual() {
  const lists = [[1, 2, 3, 4, 5], [1, 2, 5, 7], [1, 5, 9]]
  const common = new Set([1, 5])
  return (
    <figure className="ov1213" aria-label="Find the values that appear in all three sorted lists">
      <style>{`
        .ov1213 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1213 .r { display: flex; gap: 4px; align-items: center; }
        .ov1213 .c { min-width: 26px; text-align: center; padding: 3px 4px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1213 .all { border-color: var(--primary); color: var(--primary); animation: ov1213-hit 3.6s ease-in-out infinite; }
        .ov1213 .all:nth-child(2) { animation-delay: .6s; }
        @keyframes ov1213-hit { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1213 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1213 .all { animation: none } }
      `}</style>
      {lists.map((l, i) => <div className="r" key={i}>{l.map(v => <span key={v} className={`c${common.has(v) ? ' all' : ''}`}>{v}</span>)}</div>)}
      <div className="note">walk the three sorted lists together; advance the smallest pointer and record a value only when all three agree</div>
    </figure>
  )
}
