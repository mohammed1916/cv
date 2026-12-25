export default function OverviewVisual() {
  const states = { CA: [10, 40, 70, 95], TX: [20, 55, 80] }
  const cut = 0.25
  return (
    <div className="ov3055" role="img" aria-label="Within each state, keep the policies in the top five percent by score">
      <style>{`
        .ov3055 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3055 .row { display: flex; gap: 22px; align-items: flex-end; height: 110px; }
        .ov3055 .col { display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .ov3055 .dot { width: 14px; height: 14px; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); }
        .ov3055 .top { background: var(--primary); border-color: var(--primary); animation: ov3055-p 3.4s ease-in-out infinite; }
        .ov3055 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3055-p { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.2) } }
        @media (prefers-reduced-motion: reduce) { .ov3055 * { animation: none !important } }
      `}</style>
      <div className="row">
        {Object.entries(states).map(([st, scores]) => {
          const sorted = [...scores].sort((a, b) => b - a)
          const cutoff = Math.max(1, Math.ceil(sorted.length * cut))
          return (
            <div key={st} className="col">
              {sorted.map((s, i) => <span key={s} className={`dot ${i < cutoff ? 'top' : ''}`} title={`${s}`} />)}
              <span>{st}</span>
            </div>
          )
        })}
      </div>
      <div className="info">top fraction inside each state, ranked by score</div>
    </div>
  )
}
