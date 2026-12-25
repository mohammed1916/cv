export default function OverviewVisual() {
  const rows = [[1, 2, 3], [2, 3, 4], [2, 3, 5]]
  const common = new Set(rows[0].filter(v => rows.every(r => r.includes(v))))
  return (
    <figure className="ov1198" aria-label="Find the smallest value present in every sorted row">
      <style>{`
        .ov1198 { margin: 0; display: grid; gap: 6px; color: var(--text); justify-items: center; }
        .ov1198 .r { display: flex; gap: 4px; }
        .ov1198 .c { width: 30px; height: 26px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1198 .hit { border-color: var(--primary); color: var(--primary); animation: ov1198-glow 3.6s ease-in-out infinite; }
        @keyframes ov1198-glow { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1198 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1198 .hit { animation: none } }
      `}</style>
      {rows.map((r, i) => <div className="r" key={i}>{r.map((v, j) => <span key={j} className={`c${common.has(v) ? ' hit' : ''}`}>{v}</span>)}</div>)}
      <div className="note">shared values are highlighted; the answer is the smallest of them</div>
    </figure>
  )
}
