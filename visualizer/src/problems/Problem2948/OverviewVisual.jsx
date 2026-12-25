export default function OverviewVisual() {
  const start = [7, 2, 4, 6]
  const sorted = [2, 4, 6, 7]
  return (
    <div className="ov2948" role="img" aria-label="Values can swap only when their difference is within a limit, so they are sorted as far as the limit allows">
      <style>{`
        .ov2948 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2948 .row { display: flex; gap: 8px; }
        .ov2948 .c { width: 36px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-weight: 600; animation: ov2948-move 4s ease-in-out infinite; }
        .ov2948 .c:nth-child(2) { animation-delay: 0.4s; }
        .ov2948 .c:nth-child(3) { animation-delay: 0.8s; }
        .ov2948 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2948-move { 0%, 30% { transform: translateX(0) } 60%, 100% { transform: translateX(14px) } }
        @media (prefers-reduced-motion: reduce) { .ov2948 * { animation: none !important } }
      `}</style>
      <div className="row">{start.map((v, i) => <div key={i} className="c">{v}</div>)}</div>
      <div className="row">{sorted.map((v, i) => <div key={i} className="c" style={{ color: 'var(--primary)' }}>{v}</div>)}</div>
      <div className="info">swaps only between values within the limit; take the smallest result</div>
    </div>
  )
}
