export default function OverviewVisual() {
  const a = [3, 0, 2]
  const b = [1, 0]
  return (
    <div className="ov2918" role="img" aria-label="Zeros are replaced with positive numbers until both array sums match">
      <style>{`
        .ov2918 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2918 .arrs { display: flex; gap: 26px; align-items: flex-start; }
        .ov2918 .col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .ov2918 .row { display: flex; gap: 4px; }
        .ov2918 .c { min-width: 30px; text-align: center; padding: 5px 4px; border-radius: 5px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2918 .z { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2918-fill 3.6s ease-in-out infinite; }
        .ov2918 .sum { font-size: 12px; color: var(--text-dim); }
        .ov2918 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2918-fill { 0%, 25% { opacity: 0.35 } 50%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2918 * { animation: none !important } }
      `}</style>
      <div className="arrs">
        {[a, b].map((arr, k) => (
          <div key={k} className="col">
            <div className="row">{arr.map((v, i) => <div key={i} className={`c ${v === 0 ? 'z' : ''}`}>{v === 0 ? '?' : v}</div>)}</div>
            <span className="sum">sum {arr.filter(v => v !== 0).reduce((x, y) => x + y, 0)} + zeros</span>
          </div>
        ))}
      </div>
      <div className="info">fill every 0 with a positive number so both sums meet</div>
    </div>
  )
}
