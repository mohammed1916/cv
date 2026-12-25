export default function OverviewVisual() {
  const nums = [102, 123, 115, 99]
  const distinct = n => new Set(String(n)).size === String(n).length
  return (
    <div className="ov3032" role="img" aria-label="Count the integers in a range whose digits are all different">
      <style>{`
        .ov3032 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3032 .row { display: flex; gap: 10px; }
        .ov3032 .n { display: flex; gap: 2px; padding: 6px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov3032 .ok { border-color: #16a34a; }
        .ov3032 .bad { border-color: #dc2626; opacity: 0.6; }
        .ov3032 .d { min-width: 10px; text-align: center; }
        .ov3032 .dup { color: #dc2626; font-weight: 700; animation: ov3032-d 3s ease-in-out infinite; }
        .ov3032 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3032-d { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3032 * { animation: none !important } }
      `}</style>
      <div className="row">
        {nums.map(n => {
          const s = String(n)
          const ok = distinct(n)
          return (
            <div key={n} className={`n ${ok ? 'ok' : 'bad'}`}>
              {s.split('').map((d, i) => <span key={i} className={`d ${!ok && s.indexOf(d) !== i ? 'dup' : ''}`}>{d}</span>)}
            </div>
          )
        })}
      </div>
      <div className="info">green = all digits distinct; count the green numbers in the range</div>
    </div>
  )
}
