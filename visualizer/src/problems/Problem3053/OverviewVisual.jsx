export default function OverviewVisual() {
  const rows = [[3, 3, 3], [3, 3, 5], [3, 4, 5], [1, 2, 9]]
  const kind = ([a, b, c]) => {
    if (a + b <= c || a + c <= b || b + c <= a) return 'not a triangle'
    if (a === b && b === c) return 'equilateral'
    if (a === b || b === c || a === c) return 'isosceles'
    return 'scalene'
  }
  return (
    <div className="ov3053" role="img" aria-label="Each row of three sides is classified as equilateral, isosceles, scalene, or not a triangle">
      <style>{`
        .ov3053 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3053 .r { display: grid; grid-template-columns: 110px 130px; gap: 10px; align-items: center; padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3053 .k { color: var(--primary); font-weight: 700; animation: ov3053-k 3.2s ease-in-out infinite; }
        .ov3053 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3053-k { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3053 * { animation: none !important } }
      `}</style>
      {rows.map((r, i) => (
        <div key={i} className="r">
          <span style={{ fontFamily: 'monospace' }}>{r.join(', ')}</span>
          <span className="k">{kind(r)}</span>
        </div>
      ))}
      <div className="info">check the triangle inequality first, then count equal sides</div>
    </div>
  )
}
