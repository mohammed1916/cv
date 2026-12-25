export default function OverviewVisual() {
  const order = [2, 1]
  const values = [2, 3, 1, 3, 2, 7]
  const sorted = [2, 2, 1, 3, 3, 7]
  return (
    <figure className="ov1122" aria-label="Sort one array by the order given by a second array, with unlisted values last in ascending order">
      <style>{`
        .ov1122 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: start; }
        .ov1122 .row { display: flex; gap: 6px; }
        .ov1122 .v { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 13px; }
        .ov1122 .v.key { border-color: var(--primary); color: var(--primary); }
        .ov1122 .out .v { animation: ov1122-in 4s ease-in-out infinite; }
        @keyframes ov1122-in { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1122 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1122 .out .v { animation: none } }
      `}</style>
      <div className="row">{values.map((v, i) => <span key={i} className={`v${order.includes(v) ? ' key' : ''}`}>{v}</span>)}</div>
      <div className="row out">{sorted.map((v, i) => <span key={i} className="v">{v}</span>)}</div>
      <div className="note">the second array sets the order; values it lacks come last, smallest first</div>
    </figure>
  )
}
