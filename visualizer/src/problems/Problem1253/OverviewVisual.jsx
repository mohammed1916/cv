export default function OverviewVisual() {
  const colsum = [2, 1, 1]
  const upper = [1, 0, 1]
  const lower = [1, 1, 0]
  return (
    <figure className="ov1253" aria-label="Fill a two-row binary matrix so each column has its sum and the rows have the given totals">
      <style>{`
        .ov1253 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1253 .r { display: flex; gap: 4px; align-items: center; }
        .ov1253 .c { width: 30px; height: 28px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1253 .one { color: var(--primary); border-color: var(--primary); animation: ov1253-fill 3.6s ease-in-out infinite; }
        @keyframes ov1253-fill { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1253 .tot { font-size: 11px; color: var(--text-dim); }
        .ov1253 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1253 .one { animation: none } }
      `}</style>
      <div className="r"><span className="tot">upper</span>{upper.map((v, i) => <span key={i} className={`c${v ? ' one' : ''}`}>{v}</span>)}</div>
      <div className="r"><span className="tot">lower</span>{lower.map((v, i) => <span key={i} className={`c${v ? ' one' : ''}`}>{v}</span>)}</div>
      <div className="r"><span className="tot">column sums</span>{colsum.map((v, i) => <span key={i} className="c">{v}</span>)}</div>
      <div className="note">a column with sum two gets a one in both rows; a column with sum zero gets none; the rest are split to match the row totals</div>
    </figure>
  )
}
