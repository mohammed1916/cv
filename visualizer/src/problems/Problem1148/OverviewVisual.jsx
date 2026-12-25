export default function OverviewVisual() {
  const views = [['Ada', 'Ada'], ['Ben', 'Cal'], ['Cal', 'Cal']]
  return (
    <figure className="ov1148" aria-label="Find authors who viewed an article they wrote">
      <style>{`
        .ov1148 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1148 .row { display: grid; grid-template-columns: 90px 90px 1fr; gap: 8px; align-items: center; font-size: 13px; }
        .ov1148 .cell { padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1148 .same { border-color: var(--primary); color: var(--primary); animation: ov1148-hit 3.4s ease-in-out infinite; }
        @keyframes ov1148-hit { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1148 .head { font-size: 11px; color: var(--text-dim); }
        .ov1148 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1148 .same { animation: none } }
      `}</style>
      <div className="row head"><span>author</span><span>viewer</span><span /></div>
      {views.map(([a, v], i) => (
        <div className="row" key={i}><span className={`cell${a === v ? ' same' : ''}`}>{a}</span><span className="cell">{v}</span><span /></div>
      ))}
      <div className="note">a row counts when the author and the viewer are the same person</div>
    </figure>
  )
}
