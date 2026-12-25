export default function OverviewVisual() {
  const q = 'bbb'
  const words = ['aa', 'bb', 'b']
  return (
    <figure className="ov1170" aria-label="Count words whose smallest letter appears more often than the query's smallest letter">
      <style>{`
        .ov1170 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1170 .q { font-family: ui-monospace, monospace; padding: 4px 10px; border-radius: 6px; border: 1px solid var(--primary); color: var(--primary); }
        .ov1170 .list { display: flex; gap: 8px; }
        .ov1170 .w { font-family: ui-monospace, monospace; padding: 3px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); animation: ov1170-cmp 3.6s ease-in-out infinite; }
        .ov1170 .w:nth-child(2) { animation-delay: .6s; }
        .ov1170 .w:nth-child(3) { animation-delay: 1.2s; }
        @keyframes ov1170-cmp { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1170 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1170 .w { animation: none } }
      `}</style>
      <div className="q">query {q}: smallest letter count = 3</div>
      <div className="list">{words.map(w => <span key={w} className="w">{w}</span>)}</div>
      <div className="note">compare each word's smallest-letter count with the query's; count the words with a larger count</div>
    </figure>
  )
}
