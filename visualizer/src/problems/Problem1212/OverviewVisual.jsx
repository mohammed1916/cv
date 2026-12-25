export default function OverviewVisual() {
  const table = [['Team A', 9], ['Team B', 6], ['Team C', 0]]
  return (
    <figure className="ov1212" aria-label="Rank teams by points from match results, including teams that have not played">
      <style>{`
        .ov1212 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1212 .r { display: grid; grid-template-columns: 26px 1fr 40px; gap: 8px; align-items: center; font-size: 13px; padding: 5px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1212 .r:first-child { border-color: var(--primary); animation: ov1212-lift 3.6s ease-in-out infinite; }
        @keyframes ov1212-lift { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1212 .pts { text-align: right; font-variant-numeric: tabular-nums; }
        .ov1212 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1212 .r:first-child { animation: none } }
      `}</style>
      {table.map(([t, p], i) => <div className="r" key={t}><span>{i + 1}</span><span>{t}</span><span className="pts">{p}</span></div>)}
      <div className="note">wins earn three points, draws one, and a team with no matches still appears with zero</div>
    </figure>
  )
}
