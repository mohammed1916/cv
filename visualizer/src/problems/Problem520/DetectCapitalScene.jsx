// Unique scene for Problem 520: letter chips coloured by case, plus the three pattern checks.
export default function DetectCapitalScene({ run, step }) {
  const word = run.input
  const cards = [
    { key: 'allUpper', label: 'All uppercase' },
    { key: 'allLower', label: 'All lowercase' },
    { key: 'titleCase', label: 'Title case' },
  ]
  return <div className="dc-scene">
    <section aria-label="Letters of the word">
      <h4>Letters</h4>
      <div className="dc-chips">
        {[...word].map((letter, index) => {
          const upper = letter === letter.toUpperCase()
          return <span key={index} className={`dc-chip ${upper ? 'dc-chip--upper' : 'dc-chip--lower'}`}>
            {letter}<small>{upper ? 'upper' : 'lower'}</small>
          </span>
        })}
      </div>
    </section>
    <section aria-label="Pattern checks">
      <h4>Pattern checks</h4>
      <div className="dc-cards">
        {cards.map(card => {
          const value = step.checks[card.key]
          const state = value === null ? 'pending' : value ? 'match' : 'miss'
          return <div key={card.key} className={`dc-card dc-card--${state}`}>
            <strong>{card.label}</strong>
            <span>{state === 'pending' ? 'not yet checked' : state === 'match' ? 'matches' : 'does not match'}</span>
          </div>
        })}
      </div>
    </section>
    <div className={`dc-result ${step.result === null ? '' : step.result ? 'dc-result--ok' : 'dc-result--bad'}`} role="status">
      {step.result === null ? 'Result pending' : step.result ? 'Valid capital usage' : 'Invalid capital usage'}
    </div>
    <style>{`
      .dc-scene{display:flex;flex-direction:column;gap:12px}
      .dc-scene h4{margin:0 0 6px;font-size:12px}
      .dc-chips{display:flex;gap:6px;flex-wrap:wrap}
      .dc-chip{display:flex;flex-direction:column;align-items:center;min-width:40px;padding:6px 8px;border:2px solid var(--border);border-radius:6px;font:700 16px monospace}
      .dc-chip small{font:500 10px sans-serif;margin-top:2px}
      .dc-chip--upper{background:#fbcfe8;border-color:#ec4899;color:#9d174d}
      .dc-chip--lower{background:var(--surface2);color:var(--text)}
      .dc-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
      .dc-card{display:flex;flex-direction:column;gap:4px;padding:8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .dc-card--match{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .dc-card--miss{background:#fee2e2;border-color:#ef4444;color:#0f172a;}
      .dc-result{padding:10px;border:1px solid var(--border);border-radius:6px;font-weight:700;text-align:center}
      .dc-result--ok{color:#15803d;border-color:#22c55e}
      .dc-result--bad{color:#b91c1c;border-color:#ef4444}
    `}</style>
  </div>
}
