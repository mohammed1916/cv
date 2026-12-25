export default function OverviewVisual() {
  const arr = [1, 3, 2, 6, 4]
  const cuts = [2, 3]
  const parts = []
  let s = 0
  for (const c of [...cuts, arr.length]) { parts.push(arr.slice(s, c)); s = c }
  return (
    <div className="ov3010" role="img" aria-label="Split the array into three parts; each part costs its first value, and the total cost is minimised">
      <style>{`
        .ov3010 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3010 .row { display: flex; gap: 8px; align-items: center; }
        .ov3010 .part { display: flex; gap: 3px; padding: 4px; border: 2px solid var(--border); border-radius: 8px; }
        .ov3010 .c { width: 24px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); }
        .ov3010 .first { color: var(--primary); border: 1px solid var(--primary); font-weight: 700; animation: ov3010-f 3.2s ease-in-out infinite; }
        .ov3010 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3010-f { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3010 * { animation: none !important } }
      `}</style>
      <div className="row">
        {parts.map((p, pi) => (
          <div key={pi} className="part">
            {p.map((v, i) => <span key={i} className={`c ${i === 0 ? 'first' : ''}`}>{v}</span>)}
          </div>
        ))}
      </div>
      <div className="info">cost = first value of each part; the first part starts at index 0</div>
    </div>
  )
}
