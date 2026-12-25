export default function OverviewVisual() {
  const len = 5
  return (
    <figure className="ov1269" aria-label="Count the ways to take a set number of steps and end where you started on a short array">
      <style>{`
        .ov1269 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1269 .row { display: flex; gap: 4px; }
        .ov1269 .c { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1269 .at { border-color: var(--primary); color: var(--primary); animation: ov1269-step 3.6s steps(3) infinite; }
        @keyframes ov1269-step { 0%, 100% { transform: translateX(0) } 33% { transform: translateX(-4px) } 66% { transform: translateX(4px) } }
        .ov1269 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1269 .at { animation: none } }
      `}</style>
      <div className="row">{Array.from({ length: len }, (_, i) => <span key={i} className={`c${i === 0 ? ' at' : ''}`}>{i}</span>)}</div>
      <div className="note">each step moves left, right or stays; count the walks that finish on the starting cell without leaving the array</div>
    </figure>
  )
}
