export default function OverviewVisual() {
  const needed = ['A', 'B', 'C']
  const people = [{ n: 'P1', s: ['A', 'B'] }, { n: 'P2', s: ['C'] }, { n: 'P3', s: ['A', 'C'] }]
  return (
    <figure className="ov1125" aria-label="Choose the fewest people whose skills together cover every required skill">
      <style>{`
        .ov1125 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1125 .need { display: flex; gap: 6px; }
        .ov1125 .k { padding: 2px 10px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface2); font-size: 12px; }
        .ov1125 .p { display: flex; gap: 6px; align-items: center; font-size: 13px; }
        .ov1125 .p b { width: 28px; }
        .ov1125 .pick { border: 1px solid var(--primary); border-radius: 8px; padding: 2px 6px; animation: ov1125-take 3.6s ease-in-out infinite; }
        .ov1125 .pick:nth-child(3) { animation-delay: 1.2s; }
        @keyframes ov1125-take { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1125 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1125 .pick { animation: none } }
      `}</style>
      <div className="need">{needed.map(k => <span key={k} className="k">{k}</span>)}</div>
      {people.map(p => (
        <div className="p" key={p.n}><b>{p.n}</b>{p.s.map(k => <span key={k} className="pick">{k}</span>)}</div>
      ))}
      <div className="note">pick people whose skills cover the list with the fewest people</div>
    </figure>
  )
}
