export default function OverviewVisual() {
  const s = 'abab'
  const starts = [0, 1, 2, 3]
  return (
    <figure className="ov1163" aria-label="Compare every suffix and keep the one that sorts last">
      <style>{`
        .ov1163 { margin: 0; display: grid; gap: 6px; color: var(--text); justify-items: start; }
        .ov1163 .row { font-family: ui-monospace, monospace; font-size: 14px; display: flex; gap: 6px; align-items: center; }
        .ov1163 .sfx { padding: 2px 6px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1163 .best { border-color: var(--primary); color: var(--primary); animation: ov1163-slide 3.6s ease-in-out infinite; }
        @keyframes ov1163-slide { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(6px) } }
        .ov1163 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1163 .best { animation: none } }
      `}</style>
      {starts.map(i => {
        const suffix = s.slice(i)
        const best = suffix === 'bab'
        return <div className="row" key={i}><span className={`sfx${best ? ' best' : ''}`}>{suffix}</span></div>
      })}
      <div className="note">the largest suffix under dictionary order is always a valid answer</div>
    </figure>
  )
}
