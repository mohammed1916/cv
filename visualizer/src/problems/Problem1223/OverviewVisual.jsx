export default function OverviewVisual() {
  const rolls = [3, 3, 1, 2]
  const cap = 1
  return (
    <figure className="ov1223" aria-label="Count die roll sequences where no face repeats more than a set number of times in a row">
      <style>{`
        .ov1223 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1223 .row { display: flex; gap: 4px; }
        .ov1223 .d { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 13px; }
        .ov1223 .over { border-color: var(--primary); color: var(--primary); animation: ov1223-flash 3s ease-in-out infinite; }
        @keyframes ov1223-flash { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1223 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1223 .over { animation: none } }
      `}</style>
      <div className="row">{rolls.map((v, i) => {
        const run = rolls.slice(0, i + 1).reverse().findIndex(x => x !== v)
        const length = run === -1 ? i + 1 : run
        return <span key={i} className={`d${length > cap ? ' over' : ''}`}>{v}</span>
      })}</div>
      <div className="note">a face may repeat only up to the limit in a row; a run that goes past it is not allowed</div>
    </figure>
  )
}
