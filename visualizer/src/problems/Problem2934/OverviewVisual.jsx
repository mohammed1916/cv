export default function OverviewVisual() {
  const a = [2, 9, 4]
  const b = [7, 1, 8]
  return (
    <div className="ov2934" role="img" aria-label="Swap the last elements of two arrays when needed so each array ends with its own maximum">
      <style>{`
        .ov2934 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2934 .arr { display: flex; gap: 6px; align-items: center; }
        .ov2934 .c { width: 34px; text-align: center; padding: 6px 0; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2934 .last { border-color: var(--primary); color: var(--primary); font-weight: 700; }
        .ov2934 .sw { color: var(--primary); font-size: 18px; animation: ov2934-sw 3s ease-in-out infinite; }
        .ov2934 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2934-sw { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(6px) } }
        @media (prefers-reduced-motion: reduce) { .ov2934 * { animation: none !important } }
      `}</style>
      <div className="arr">{a.map((v, i) => <div key={i} className={`c ${i === a.length - 1 ? 'last' : ''}`}>{v}</div>)}</div>
      <div className="sw" aria-hidden="true">⇅ swap last</div>
      <div className="arr">{b.map((v, i) => <div key={i} className={`c ${i === b.length - 1 ? 'last' : ''}`}>{v}</div>)}</div>
      <div className="info">fewest swaps so each last element is its array's maximum</div>
    </div>
  )
}
