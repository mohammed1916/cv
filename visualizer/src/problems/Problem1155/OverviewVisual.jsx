export default function OverviewVisual() {
  const rows = [[1, 2], [2, 3], [3, 1]]
  return (
    <figure className="ov1155" aria-label="Count dice rolls that add up to a target, building one die at a time">
      <style>{`
        .ov1155 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1155 .row { display: flex; gap: 4px; align-items: center; font-size: 12px; }
        .ov1155 .face { width: 22px; height: 22px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1155 .face.on { background: var(--primary); color: var(--surface2); animation: ov1155-roll 4s steps(3) infinite; }
        @keyframes ov1155-roll { 0%, 100% { transform: rotate(0deg) } 50% { transform: rotate(60deg) } }
        .ov1155 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1155 .face.on { animation: none } }
      `}</style>
      {rows.map(([n, f], i) => (
        <div className="row" key={i}><span>{n} die(s)</span>{Array.from({ length: f }, (_, j) => <span key={j} className="face on">{j + 1}</span>)}</div>
      ))}
      <div className="note">each new die adds its face to every total so far; count the ways to reach the target</div>
    </figure>
  )
}
