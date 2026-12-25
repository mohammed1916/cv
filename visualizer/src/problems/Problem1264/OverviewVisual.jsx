export default function OverviewVisual() {
  const friends = ['F2', 'F3']
  const pages = [['P7', 'F2'], ['P9', 'F3'], ['P4', null]]
  return (
    <figure className="ov1264" aria-label="Recommend pages liked by friends that the target user has not yet liked">
      <style>{`
        .ov1264 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1264 .who { display: flex; gap: 6px; font-size: 12px; }
        .ov1264 .f { padding: 3px 8px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1264 .r { display: flex; gap: 10px; align-items: center; font-size: 12px; font-family: ui-monospace, monospace; }
        .ov1264 .pg { padding: 3px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1264 .pg.rec { border-color: var(--primary); color: var(--primary); animation: ov1264-pop 3.6s ease-in-out infinite; }
        .ov1264 .pg.rec:nth-child(2) { animation-delay: .8s; }
        @keyframes ov1264-pop { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1264 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1264 .pg.rec { animation: none } }
      `}</style>
      <div className="who">{friends.map(f => <span key={f} className="f">{f}</span>)}</div>
      {pages.map(([p, liker]) => (
        <div className="r" key={p}><span className={`pg${liker ? ' rec' : ''}`}>{p}</span><span>{liker ? `liked by ${liker}` : 'no friend likes it'}</span></div>
      ))}
      <div className="note">only pages liked by a friend and not already liked by the user are recommended</div>
    </figure>
  )
}
