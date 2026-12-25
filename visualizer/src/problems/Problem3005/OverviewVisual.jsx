export default function OverviewVisual() {
  const arr = [2, 5, 2, 7, 5, 2]
  const freq = {}
  arr.forEach(v => { freq[v] = (freq[v] || 0) + 1 })
  const top = Math.max(...Object.values(freq))
  return (
    <div className="ov3005" role="img" aria-label="Count the array elements whose value appears the most often">
      <style>{`
        .ov3005 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3005 .row { display: flex; gap: 14px; }
        .ov3005 .col { display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .ov3005 .bar { width: 22px; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 4px 0 0; }
        .ov3005 .top .bar { background: var(--primary); border-color: var(--primary); animation: ov3005-p 3.2s ease-in-out infinite; }
        .ov3005 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3005-p { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3005 * { animation: none !important } }
      `}</style>
      <div className="row">
        {Object.entries(freq).map(([v, f]) => (
          <div key={v} className={`col ${f === top ? 'top' : ''}`}>
            <div className="bar" style={{ height: f * 14 }} />
            <span>{v}×{f}</span>
          </div>
        ))}
      </div>
      <div className="info">answer = how many elements sit in the tallest bars</div>
    </div>
  )
}
