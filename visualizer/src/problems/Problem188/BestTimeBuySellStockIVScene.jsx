// Unique scene for Problem 188: the daily price chart with the active day, plus the DP rows filled so far.
// It reads only the frame it is given, so seeking backward needs no history.
export default function BestTimeBuySellStockIVScene({ run, step }) {
  const { k, prices } = run.input
  const n = prices.length
  const greedy = step.mode === 'greedy'
  const max = Math.max(...prices, 1)
  const W = 320
  const H = 120
  const pad = 16
  const x = i => (n === 1 ? W / 2 : pad + (i * (W - 2 * pad)) / (n - 1))
  const y = p => H - pad - (p / max) * (H - 2 * pad)
  const rows = [...step.doneRows, ...(step.curRow ? [step.curRow] : [])]

  return <div className="sk-scene">
    <section aria-label="Daily price chart">
      <h4>Daily prices (k = {k}, {n} day{n === 1 ? '' : 's'})</h4>
      <svg width={W} height={H} role="img" aria-label="Daily price chart">
        <polyline points={prices.map((p, i) => `${x(i)},${y(p)}`).join(' ')} fill="none" stroke="#0ea5e9" strokeWidth="2" />
        {greedy && prices.map((p, i) => i >= 1 && i <= step.i && p > prices[i - 1]
          ? <line key={`rise-${i}`} x1={x(i - 1)} y1={y(prices[i - 1])} x2={x(i)} y2={y(p)} stroke="#22c55e" strokeWidth="4" />
          : null)}
        {prices.map((p, i) => <g key={i}>
          <circle cx={x(i)} cy={y(p)} r={i === step.i ? 6 : 3} fill={i === step.i ? '#fbbf24' : '#0ea5e9'} />
          <text x={x(i)} y={y(p) - 9} textAnchor="middle" fontSize="10" fill="var(--text)">{p}</text>
        </g>)}
      </svg>
      <p className="sk-note">{greedy ? 'Unlimited shortcut: green segments are the rises that are added.' : 'Yellow marks the day being filled. Each row t allows t buy-then-sell pairs.'}</p>
    </section>

    {greedy ? <section aria-label="Running profit">
      <h4>Running profit</h4>
      <div className="sk-total">{step.profit ?? 0}</div>
    </section> : <section aria-label="DP table">
      <h4>dp[t][day] (rows t = 0 to {k})</h4>
      <div className="sk-table-wrap">
        <table className="sk-table">
          <thead><tr><th>t</th>{prices.map((_, i) => <th key={i}>{i}</th>)}</tr></thead>
          <tbody>{Array.from({ length: k + 1 }, (_, t) => <tr key={t}>
            <th>{t}</th>
            {prices.map((_, i) => {
              const value = rows[t]?.[i]
              const active = t === step.t && i === step.i
              return <td key={i} className={`${active ? 'sk-cell--active' : ''}${value == null ? ' sk-cell--pending' : ''}`}>
                {value == null ? '·' : value}
              </td>
            })}
          </tr>)}</tbody>
        </table>
      </div>
      <p className="sk-best">best = max over earlier buys of dp[t-1][j] - prices[j]: <b>{step.best ?? '—'}</b></p>
    </section>}

    {step.phase === 'done' && <div className="sk-done" role="status">Max profit with at most {k} transaction{k === 1 ? '' : 's'} = {step.result}</div>}

    <style>{`
      .sk-scene{display:flex;flex-direction:column;gap:12px}
      .sk-scene h4{margin:0 0 6px;font-size:12px}
      .sk-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .sk-total{font-size:22px;font-weight:700;color:#15803d}
      .sk-table-wrap{overflow-x:auto}
      .sk-table{border-collapse:collapse;font-size:11px}
      .sk-table th,.sk-table td{padding:4px 6px;border:1px solid var(--border);text-align:center;min-width:28px}
      .sk-table td{background:#f0fdf4;color:#111827}
      .sk-cell--pending{background:var(--surface)!important;color:var(--text-muted)!important}
      .sk-cell--active{background:#dbeafe!important;color:#1e40af!important;font-weight:700}
      .sk-best{font-size:12px;margin:6px 0 0}
      .sk-done{padding:10px;border:2px solid #86efac;border-radius:6px;background:#f0fdf4;color:#15803d;font-weight:700;text-align:center}
    `}</style>
  </div>
}
