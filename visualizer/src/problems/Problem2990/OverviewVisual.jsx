export default function OverviewVisual() {
  const people = [
    { name: 'Ida', loans: ['mortgage', 'refinance'] },
    { name: 'Jon', loans: ['mortgage'] },
    { name: 'Kia', loans: ['refinance', 'personal'] },
  ]
  return (
    <div className="ov2990" role="img" aria-label="Keep only users who hold both a mortgage loan and a refinance loan">
      <style>{`
        .ov2990 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2990 .p { display: flex; gap: 8px; align-items: center; }
        .ov2990 .tag { padding: 2px 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2990 .need { border-color: var(--primary); color: var(--primary); }
        .ov2990 .keep { font-weight: 700; color: #16a34a; animation: ov2990-k 3.2s ease-in-out infinite; }
        .ov2990 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2990-k { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2990 * { animation: none !important } }
      `}</style>
      {people.map(p => {
        const both = p.loans.includes('mortgage') && p.loans.includes('refinance')
        return (
          <div key={p.name} className="p">
            <span style={{ width: 36 }}>{p.name}</span>
            {p.loans.map(l => <span key={l} className={`tag ${l === 'mortgage' || l === 'refinance' ? 'need' : ''}`}>{l}</span>)}
            {both && <span className="keep">✓ keep</span>}
          </div>
        )
      })}
      <div className="info">a user needs both highlighted loan types</div>
    </div>
  )
}
