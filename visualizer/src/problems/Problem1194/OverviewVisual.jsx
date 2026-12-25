export default function OverviewVisual() {
  const matches = [['P1', 'P2', 'P1'], ['P3', 'P1', 'P1']]
  return (
    <figure className="ov1194" aria-label="Tally each player's losses across matches; the players with no losses are winners">
      <style>{`
        .ov1194 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1194 .m { display: flex; gap: 8px; align-items: center; font-size: 13px; }
        .ov1194 .p { padding: 3px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1194 .loser { text-decoration: line-through; opacity: .5; }
        .ov1194 .arrow { color: var(--primary); animation: ov1194-slide 3.4s ease-in-out infinite; }
        @keyframes ov1194-slide { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        .ov1194 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1194 .arrow { animation: none } }
      `}</style>
      {matches.map(([a, b, w], i) => (
        <div className="m" key={i}>
          <span className={`p${w === a ? '' : ' loser'}`}>{a}</span>
          <span className="arrow">vs</span>
          <span className={`p${w === b ? '' : ' loser'}`}>{b}</span>
        </div>
      ))}
      <div className="note">each match gives points to its winner; the group's top scorer wins, with ties going to the lower id</div>
    </figure>
  )
}
