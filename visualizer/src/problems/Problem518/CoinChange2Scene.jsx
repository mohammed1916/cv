// Unique scene for Problem 518: the coin chips, the 1-D ways table, and the amount being extended.
// It reads only the frame it is given, so seeking backward needs no history.
export default function CoinChange2Scene({ run, step }) {
  const { amount, coins } = run.input
  const activeCoin = step.coinIndex >= 0 && step.coinIndex < coins.length && step.phase !== 'done'
  const source = step.a >= 0 && step.coin !== null ? step.a - step.coin : null

  return <div className="cc-scene">
    <section aria-label="Coins">
      <h4>Coins (processed in this order)</h4>
      <div className="cc-coins">
        {coins.map((coin, index) => {
          const state = index < step.coinIndex || step.phase === 'done' ? 'done' : index === step.coinIndex && activeCoin ? 'active' : 'waiting'
          return <span key={index} className={`cc-coin cc-coin--${state}`}>{coin}<small>{state}</small></span>
        })}
      </div>
    </section>
    <section aria-label="Ways table">
      <h4>dp[a] = ways to make a (amount {amount})</h4>
      <div className="cc-table">
        {step.dp.map((value, a) => {
          const isActive = a === step.a && step.phase !== 'done'
          const isSource = source !== null && a === source && step.phase === 'combine'
          const isAnswer = step.phase === 'done' && a === amount
          return <div key={a} className={`cc-cell${isActive ? ' cc-cell--active' : ''}${isSource ? ' cc-cell--source' : ''}${isAnswer ? ' cc-cell--answer' : ''}`}>
            <small>dp({a})</small>
            <strong>{value}</strong>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current update">
      <h4>Current update</h4>
      <p className="cc-note">
        {step.phase === 'combine' && step.coin !== null
          ? `coin ${step.coin}: dp[${step.a}] += dp[${source}], so each way to make ${source} gains one more ${step.coin}.`
          : step.phase === 'coin' ? `Coin ${step.coin} is next; amounts from ${step.coin} to ${amount} are extended.`
          : step.phase === 'done' ? `Answer: dp[${amount}] = ${run.result}.`
          : 'Start with dp[0] = 1 and every other amount at 0.'}
      </p>
    </section>
    <style>{`
      .cc-scene{display:flex;flex-direction:column;gap:12px}
      .cc-scene h4{margin:0 0 6px;font-size:12px}
      .cc-coins{display:flex;gap:8px;flex-wrap:wrap}
      .cc-coin{display:flex;flex-direction:column;align-items:center;padding:8px 12px;border:2px solid var(--border);border-radius:6px;font-family:monospace;font-weight:700;background:var(--surface2)}
      .cc-coin small{font-family:system-ui;font-weight:400;font-size:10px;color:var(--text-muted)}
      .cc-coin--active{background:#dbeafe;border-color:#0284c7;transform:scale(1.08);color:#0f172a;}
      .cc-coin--done{background:#e0f2fe;border-color:#7dd3fc;color:#0f172a;}
      .cc-table{display:flex;gap:4px;flex-wrap:wrap}
      .cc-cell{display:flex;flex-direction:column;align-items:center;min-width:46px;padding:5px;border:2px solid var(--border);border-radius:4px;background:var(--surface2)}
      .cc-cell small{font-size:10px;color:var(--text-muted)}
      .cc-cell strong{font-family:monospace;font-size:15px}
      .cc-cell--source{background:#e0f2fe;border-color:#7dd3fc;color:#0f172a;}
      .cc-cell--active{background:#dbeafe;border-color:#0284c7;transform:scale(1.1);color:#0f172a;}
      .cc-cell--answer{background:#bae6fd;border-color:#027bba;color:#0f172a;}
      .cc-note{font-size:13px;margin:0}
    `}</style>
  </div>
}
