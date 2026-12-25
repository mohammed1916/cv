export default function OverviewVisual() {
  const typed = ['m', 'mo', 'mou']
  const hits = { m: ['mobile', 'monitor', 'mouse'], mo: ['monitor', 'mouse', 'mousepad'], mou: ['mouse', 'mousepad'] }
  return (
    <figure className="ov1268" aria-label="After each typed letter, suggest up to three products that start with the typed prefix">
      <style>{`
        .ov1268 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1268 .step { display: grid; grid-template-columns: 40px 1fr; gap: 8px; align-items: start; font-size: 12px; }
        .ov1268 .pre { font-family: ui-monospace, monospace; color: var(--primary); font-weight: 700; }
        .ov1268 .list { display: flex; gap: 4px; flex-wrap: wrap; }
        .ov1268 .s { padding: 2px 6px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-family: ui-monospace, monospace; }
        .ov1268 .step:nth-child(3) .s { animation: ov1268-in 3.6s ease-in-out infinite; }
        @keyframes ov1268-in { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1268 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1268 .step:nth-child(3) .s { animation: none } }
      `}</style>
      {typed.map(p => (
        <div className="step" key={p}><span className="pre">{p}</span><div className="list">{hits[p].slice(0, 3).map(s => <span key={s} className="s">{s}</span>)}</div></div>
      ))}
      <div className="note">the list narrows as each letter is typed; products are sorted and capped at three suggestions</div>
    </figure>
  )
}
