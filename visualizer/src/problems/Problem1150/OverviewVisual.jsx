export default function OverviewVisual() {
  const arr = [1, 2, 2, 2, 2, 5, 9]
  const target = 2
  const count = arr.filter(v => v === target).length
  return (
    <figure className="ov1150" aria-label="Check whether a target occupies more than half of a sorted array">
      <style>{`
        .ov1150 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1150 .arr { display: flex; gap: 4px; }
        .ov1150 .c { width: 26px; height: 26px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1150 .run { border-color: var(--primary); color: var(--primary); animation: ov1150-glow 3.4s ease-in-out infinite; }
        @keyframes ov1150-glow { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1150 .verdict { font-size: 12px; color: var(--primary); }
        .ov1150 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1150 .run { animation: none } }
      `}</style>
      <div className="arr">{arr.map((v, i) => <span key={i} className={`c${v === target ? ' run' : ''}`}>{v}</span>)}</div>
      <div className="verdict">{count} of {arr.length} equal {target}: more than half</div>
      <div className="note">in a sorted array, a value that fills over half the slots has to cover the middle</div>
    </figure>
  )
}
