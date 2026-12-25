export default function OverviewVisual() {
  const sales = [['S1', 'second item', 'bought by buyer who likes brand'], ['S2', 'first item', 'no']]
  return (
    <figure className="ov1159" aria-label="For each seller, check the second sale against the buyer's favourite brand">
      <style>{`
        .ov1159 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1159 .card { display: grid; grid-template-columns: 52px 1fr; gap: 8px; padding: 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface2); font-size: 12px; }
        .ov1159 .card.yes { border-color: var(--primary); animation: ov1159-check 3.6s ease-in-out infinite; }
        @keyframes ov1159-check { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1159 .tag { font-weight: 700; color: var(--primary); }
        .ov1159 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1159 .card.yes { animation: none } }
      `}</style>
      {sales.map(([s, item, note]) => (
        <div className={`card${note !== 'no' ? ' yes' : ''}`} key={s}><span>{s}</span><span>{item}: {note === 'no' ? 'not a match' : <span className="tag">match</span>}</span></div>
      ))}
      <div className="note">a seller is reported as yes only when the second sale was bought by a fan of the brand</div>
    </figure>
  )
}
