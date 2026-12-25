export default function OverviewVisual() {
  const arr = [1, 4, 2, 5]
  const mid = [2, 4]
  return (
    <div className="ov2967" role="img" aria-label="Make the array a palindrome of equal values; each change costs the absolute difference">
      <style>{`
        .ov2967 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2967 .row { display: flex; gap: 6px; align-items: center; }
        .ov2967 .c { width: 34px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2967 .pull { color: var(--primary); animation: ov2967-pull 3s ease-in-out infinite; }
        .ov2967 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2967-pull { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(6px) } }
        @media (prefers-reduced-motion: reduce) { .ov2967 * { animation: none !important } }
      `}</style>
      <div className="row">{arr.map((v, i) => <div key={i} className={`c ${mid.includes(i) ? 'pull' : ''}`}>{v}</div>)}</div>
      <div className="info">each change costs the absolute difference; the array must read the same both ways</div>
    </div>
  )
}
