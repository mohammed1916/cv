export default function OverviewVisual() {
  const arr = [1, 2, 5, 3, 6]
  const removed = [2, 3]
  return (
    <div className="ov2972" role="img" aria-label="Count the removable blocks whose removal leaves a strictly increasing array, for a long input">
      <style>{`
        .ov2972 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2972 .row { display: flex; gap: 6px; }
        .ov2972 .c { width: 30px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2972 .rm { border: 2px dashed var(--primary); color: var(--primary); animation: ov2972-p 3.4s ease-in-out infinite; }
        .ov2972 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2972-p { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2972 * { animation: none !important } }
      `}</style>
      <div className="row">{arr.map((v, i) => <div key={i} className={`c ${removed.includes(i) ? 'rm' : ''}`}>{v}</div>)}</div>
      <div className="info">dashed block removed: the rest reads 1, 2, 6 and is strictly increasing</div>
    </div>
  )
}
