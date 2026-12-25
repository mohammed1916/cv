export default function OverviewVisual() {
  const left = [['US', 'Jan'], ['DE', 'Jan']]
  const right = [['US', 'Jan', 1]]
  return (
    <figure className="ov1205" aria-label="Join payment records with chargebacks by month and country, keeping each group's totals">
      <style>{`
        .ov1205 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1205 .tbls { display: flex; gap: 16px; align-items: flex-start; }
        .ov1205 .tb { display: grid; gap: 4px; font-size: 12px; }
        .ov1205 .r { padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1205 .r.match { border-color: var(--primary); color: var(--primary); animation: ov1205-link 3.4s ease-in-out infinite; }
        @keyframes ov1205-link { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1205 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1205 .r.match { animation: none } }
      `}</style>
      <div className="tbls">
        <div className="tb">{left.map(([c, m]) => <span key={c} className={`r${c === 'US' ? ' match' : ''}`}>{c} {m}</span>)}</div>
        <div className="tb">{right.map(([c, m, n]) => <span key={c} className="r match">{c} {m}: {n} chargeback</span>)}</div>
      </div>
      <div className="note">rows are matched by month and country before the totals are taken</div>
    </figure>
  )
}
