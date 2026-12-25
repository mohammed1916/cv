export default function OverviewVisual() {
  const arr = [1, 2, 1, 3]
  const cuts = [1, 3]
  const parts = []
  let s = 0
  for (const c of [...cuts, arr.length]) { parts.push(arr.slice(s, c)); s = c }
  return (
    <div className="ov2963" role="img" aria-label="Split the array into contiguous parts so that no value appears in two different parts">
      <style>{`
        .ov2963 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2963 .row { display: flex; gap: 10px; }
        .ov2963 .part { display: flex; gap: 3px; padding: 4px; border-radius: 8px; border: 2px dashed var(--border); }
        .ov2963 .c { width: 26px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); }
        .ov2963 .dup { color: #dc2626; font-weight: 700; animation: ov2963-dup 3s ease-in-out infinite; }
        .ov2963 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2963-dup { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2963 * { animation: none !important } }
      `}</style>
      <div className="row">
        {parts.map((p, pi) => (
          <div key={pi} className="part">
            {p.map((v, i) => <span key={i} className={`c ${v === 1 && pi > 0 ? 'dup' : ''}`}>{v}</span>)}
          </div>
        ))}
      </div>
      <div className="info">a value that repeats across two parts makes that split invalid</div>
    </div>
  )
}
