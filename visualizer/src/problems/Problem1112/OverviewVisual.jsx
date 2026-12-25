export default function OverviewVisual() {
  const rows = [['S1', 'C2', 91], ['S1', 'C5', 91], ['S2', 'C1', 77]]
  return (
    <figure className="ov1112" aria-label="For each student, pick the highest grade and break ties by lower course number">
      <style>{`
        .ov1112 { margin: 0; display: grid; gap: 6px; color: var(--text); }
        .ov1112 .r { display: grid; grid-template-columns: 48px 56px 52px; gap: 8px; padding: 4px 6px; border-radius: 6px; font-size: 13px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1112 .win { border-color: var(--primary); animation: ov1112-pick 3.2s ease-in-out infinite; }
        @keyframes ov1112-pick { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        .ov1112 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1112 .win { animation: none } }
      `}</style>
      {rows.map(([s, c, g], i) => <div key={i} className={`r${i === 0 ? ' win' : ''}`}><span>{s}</span><span>{c}</span><span>{g}</span></div>)}
      <div className="note">a tie on grade goes to the course with the smaller number</div>
    </figure>
  )
}
