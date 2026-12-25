export default function OverviewVisual() {
  const m = [[1, 2], [-1, 5], [4, -1]]
  return (
    <div className="ov3033" role="img" aria-label="Every -1 is replaced by the largest value in its column">
      <style>{`
        .ov3033 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3033 .g { display: grid; grid-template-columns: repeat(2, 48px); gap: 6px; }
        .ov3033 .c { height: 34px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-weight: 600; }
        .ov3033 .neg { border-color: #dc2626; color: #dc2626; animation: ov3033-n 3s ease-in-out infinite; }
        .ov3033 .fill { color: var(--primary); font-weight: 700; }
        .ov3033 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3033-n { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3033 * { animation: none !important } }
      `}</style>
      <div className="g">
        {m.flatMap((row, r) => row.map((v, c) => {
          const colMax = Math.max(...m.map(rr => rr[c]))
          return (
            <div key={`${r}-${c}`} className={`c ${v === -1 ? 'neg' : ''}`}>
              {v === -1 ? <span className="fill">{colMax}</span> : v}
            </div>
          )
        }))}
      </div>
      <div className="info">red -1 cells take the largest value of their column</div>
    </div>
  )
}
