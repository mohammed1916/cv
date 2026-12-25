export default function OverviewVisual() {
  const txns = [
    { id: 'T1', amt: 1200, city: 'X', t: 10 },
    { id: 'T2', amt: 300, city: 'Y', t: 25 },
  ]
  return (
    <figure className="ov1169" aria-label="Flag transactions over an amount limit or with a same-name twin in another city within an hour">
      <style>{`
        .ov1169 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1169 .tx { display: grid; grid-template-columns: 40px 60px 60px 1fr; gap: 8px; font-size: 12px; padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1169 .tx.bad { border-color: var(--primary); animation: ov1169-flag 3.4s ease-in-out infinite; }
        @keyframes ov1169-flag { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1169 .why { color: var(--primary); }
        .ov1169 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1169 .tx.bad { animation: none } }
      `}</style>
      {txns.map(t => (
        <div className={`tx${t.amt > 1000 ? ' bad' : ''}`} key={t.id}>
          <span>{t.id}</span><span>{t.amt}</span><span>city {t.city}</span>
          <span className="why">{t.amt > 1000 ? 'over the amount limit' : 'ok on amount'}</span>
        </div>
      ))}
      <div className="note">a record is flagged when a rule breaks; check the amount rule and the nearby-city rule</div>
    </figure>
  )
}
