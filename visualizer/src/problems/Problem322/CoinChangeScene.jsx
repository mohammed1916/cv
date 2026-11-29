// Unique scene for Problem 322: the dp row with the amount being computed, the coin being tried,
// the dp[a - c] cell it reads, and the value written. It reads only the frame it is given.
export default function CoinChangeScene({ run, step }) {
  const coins = run.input.coins
  const amount = run.input.amount
  const shown = value => (value === Infinity ? '∞' : value)
  const readCell = step.coin !== null && step.a !== null && step.coin <= step.a ? step.a - step.coin : null
  return <div className="cc-scene">
    <section aria-label="Coins">
      <h4>Coins</h4>
      <div className="cc-row">
        {coins.length === 0 ? <span className="cc-empty">no coins</span>
          : coins.map((coin, index) => <span key={`${index}-${coin}`} className={`cc-coin${index === step.coinIndex ? ' cc-coin--current' : ''}`}>{coin}</span>)}
      </div>
    </section>
    <section aria-label="dp table">
      <h4>dp[0 … {amount}] (fewest coins)</h4>
      <div className="cc-table">
        {step.dp.map((value, index) => {
          const current = index === step.a
          const read = index === readCell
          return <div key={index} className={`cc-cell${current ? ' cc-cell--current' : ''}${read ? ' cc-cell--read' : ''}${step.improved && current ? ' cc-cell--written' : ''}`}>
            <span className="cc-index">{index}</span>
            <strong>{shown(value)}</strong>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current step">
      <div className="cc-state">
        <span>amount a <b>{step.a ?? '—'}</b></span>
        <span>coin c <b>{step.coin ?? '—'}</b></span>
        <span>dp[a] before <b>{step.before === null ? '—' : shown(step.before)}</b></span>
        <span>dp[a − c] + 1 <b>{step.candidate === null ? '—' : shown(step.candidate)}</b></span>
        <span>result <b>{step.result === null ? '—' : step.result}</b></span>
      </div>
    </section>
    <style>{`
      .cc-scene{display:flex;flex-direction:column;gap:12px;font-size:12px}
      .cc-scene h4{margin:0 0 6px;font-size:12px}
      .cc-row,.cc-table{display:flex;flex-wrap:wrap;gap:6px}
      .cc-coin{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font:700 12px monospace}
      .cc-coin--current{background:#fde68a;color:#78350f;border-color:#f59e0b}
      .cc-cell{min-width:40px;display:flex;flex-direction:column;align-items:center;padding:4px;border:1px solid var(--border);border-radius:6px;background:rgba(148,163,184,.1)}
      .cc-index{font-size:10px;color:var(--text-muted);font-family:monospace}
      .cc-cell strong{font:700 13px monospace}
      .cc-cell--current{border:2px solid #0ea5e9;background:#dbeafe;color:#0f172a}
      .cc-cell--read{border:2px dashed #a855f7}
      .cc-cell--written{background:#bbf7d0;border-color:#16a34a;color:#0f172a;}
      .cc-state{display:flex;flex-wrap:wrap;gap:12px;padding:8px;border-radius:4px;background:var(--surface)}
      .cc-empty{color:var(--text-muted);font-style:italic}
    `}</style>
  </div>
}
