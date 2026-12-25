export default function OverviewVisual() {
  const arr = ['a', 'b', 'a']
  const subs = [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2], [2, 2]]
  const distinct = (l, r) => new Set(arr.slice(l, r + 1)).size
  return (
    <div className="ov2913" role="img" aria-label="Every subarray contributes the square of its number of distinct values">
      <style>{`
        .ov2913 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2913 .row { display: flex; gap: 6px; }
        .ov2913 .c { width: 30px; height: 28px; display: grid; place-items: center; border-radius: 5px; border: 1px solid var(--border); background: var(--surface2); font-weight: 600; }
        .ov2913 .sub { display: flex; gap: 4px; align-items: center; opacity: 0; animation: ov2913-show 6s ease-in-out infinite; }
        .ov2913 .box { display: inline-block; height: 8px; border-radius: 3px; background: var(--primary); }
        .ov2913 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2913-show { 0%, 100% { opacity: 0.2 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2913 * { animation: none !important } .ov2913 .sub { opacity: 1 } }
      `}</style>
      <div className="row">{arr.map((v, i) => <div key={i} className="c">{v}</div>)}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {subs.map(([l, r], i) => (
          <div key={`${l}-${r}`} className="sub" style={{ animationDelay: `${i * 0.3}s` }}>
            <span className="box" style={{ width: (r - l + 1) * 22 }} />
            <span>distinct {distinct(l, r)} → {distinct(l, r) ** 2}</span>
          </div>
        ))}
      </div>
      <div className="info">add distinct-count squared over all subarrays</div>
    </div>
  )
}
