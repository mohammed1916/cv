export default function OverviewVisual() {
  const arr = [1, 2, 3, 5, 4]
  const diff = 1
  return (
    <figure className="ov1218" aria-label="Find the longest subsequence whose consecutive terms differ by a fixed step">
      <style>{`
        .ov1218 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1218 .row { display: flex; gap: 6px; }
        .ov1218 .n { min-width: 28px; text-align: center; padding: 5px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1218 .pick { border-color: var(--primary); color: var(--primary); animation: ov1218-link 3.6s ease-in-out infinite; }
        .ov1218 .pick:nth-child(4) { animation-delay: .6s; }
        @keyframes ov1218-link { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1218 .step { font-size: 12px; color: var(--primary); }
        .ov1218 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1218 .pick { animation: none } }
      `}</style>
      <div className="row">{arr.map((v, i) => <span key={i} className={`n${[0, 1, 2, 4].includes(i) ? ' pick' : ''}`}>{v}</span>)}</div>
      <div className="step">each chosen term is {diff} more than the one before</div>
      <div className="note">keep the best chain ending at each value, looking up the value that is exactly the step below it</div>
    </figure>
  )
}
