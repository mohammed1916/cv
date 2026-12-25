export default function OverviewVisual() {
  const views = [['U1', 'Mon'], ['U1', 'Mon'], ['U2', 'Mon'], ['U2', 'Tue']]
  return (
    <figure className="ov1149" aria-label="Find users who viewed more than one article on the same day">
      <style>{`
        .ov1149 { margin: 0; display: grid; gap: 6px; color: var(--text); }
        .ov1149 .v { display: grid; grid-template-columns: 50px 50px 1fr; gap: 8px; font-size: 13px; padding: 4px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1149 .twice { border-color: var(--primary); animation: ov1149-hit 3.4s ease-in-out infinite; }
        @keyframes ov1149-hit { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1149 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1149 .twice { animation: none } }
      `}</style>
      {views.map(([u, d], i) => {
        const dup = views.filter(([u2, d2]) => u2 === u && d2 === d).length > 1
        return <div className={`v${dup ? ' twice' : ''}`} key={i}><span>{u}</span><span>{d}</span><span>{dup ? 'two views today' : 'one view'}</span></div>
      })}
      <div className="note">count the views per user per day; a user and day pair with two or more views is flagged</div>
    </figure>
  )
}
