export default function OverviewVisual() {
  const arr = [1, 2, 3, 4, 5, 6]
  const k = 3
  return (
    <div className="ov3026" role="img" aria-label="Find the subarray with the largest sum whose first and last values differ by exactly k">
      <style>{`
        .ov3026 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3026 .row { display: flex; gap: 6px; }
        .ov3026 .c { width: 30px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3026 .end { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3026-e 3.4s ease-in-out infinite; }
        .ov3026 .in { background: color-mix(in srgb, var(--primary) 18%, transparent); }
        .ov3026 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3026-e { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3026 * { animation: none !important } }
      `}</style>
      <div className="row">
        {arr.map((v, i) => <div key={i} className={`c ${i >= 0 && i <= 3 ? 'in' : ''} ${i === 0 || i === 3 ? 'end' : ''}`}>{v}</div>)}
      </div>
      <div className="info">ends differ by {k} (here 4 and 1), so this window is a candidate</div>
    </div>
  )
}
