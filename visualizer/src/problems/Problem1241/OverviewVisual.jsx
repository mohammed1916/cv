export default function OverviewVisual() {
  const rows = [['P1', null], ['C1', 'P1'], ['C2', 'P1'], ['P2', null], ['C3', 'P2']]
  return (
    <figure className="ov1241" aria-label="Count distinct comments on each post, where a comment's parent id points at a post">
      <style>{`
        .ov1241 { margin: 0; display: grid; gap: 6px; color: var(--text); }
        .ov1241 .r { display: flex; gap: 10px; font-size: 12px; font-family: ui-monospace, monospace; padding: 3px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1241 .post { border-color: var(--primary); color: var(--primary); animation: ov1241-pulse 3.4s ease-in-out infinite; }
        .ov1241 .r.post:nth-child(4) { animation-delay: 1.2s; }
        @keyframes ov1241-pulse { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1241 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1241 .post { animation: none } }
      `}</style>
      {rows.map(([id, parent]) => <div key={id} className={`r${parent === null ? ' post' : ''}`}><span>{id}</span><span>parent {parent ?? 'none'}</span></div>)}
      <div className="note">rows with no parent are posts; count the distinct comments that point at each one</div>
    </figure>
  )
}
