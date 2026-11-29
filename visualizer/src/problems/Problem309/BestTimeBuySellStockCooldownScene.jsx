// Unique scene for Problem 309: the price row, the hold and sold DP rows, the current day and
// the cells the current step reads (hold[i-1], sold[i-2] for a buy, sold[i-1] for a sale).
export default function BestTimeBuySellStockCooldownScene({ step }) {
  const isRead = (array, index) => step.reads.some(read => read.array === array && read.index === index)
  const cell = (array, value, index) => {
    const classes = ['bc-cell']
    if (index === step.day) classes.push('bc-cell--today')
    if (isRead(array, index)) classes.push('bc-cell--read')
    return <div key={index} className={classes.join(' ')}>
      <small>{index}</small>
      <b>{value === null ? '—' : value}</b>
    </div>
  }
  return <div className="bc-scene">
    <section aria-label="Prices">
      <h4>Prices (today is day {step.day})</h4>
      <div className="bc-row">
        {step.prices.map((price, index) => <div key={index} className={`bc-cell bc-price${index === step.day ? ' bc-cell--today' : ''}`}>
          <small>day {index}</small><b>{price}</b>
        </div>)}
      </div>
    </section>
    <section aria-label="Hold row">
      <h4>hold[i]: best profit while holding a share</h4>
      <div className="bc-row">{step.hold.map((value, index) => cell('hold', value, index))}</div>
    </section>
    <section aria-label="Sold row">
      <h4>sold[i]: best profit having sold on day i (the next day is cooldown)</h4>
      <div className="bc-row">{step.sold.map((value, index) => cell('sold', value, index))}</div>
    </section>
    <section aria-label="Step">
      <p className="bc-message">{step.message}</p>
      {step.result !== null && <p className="bc-result">Maximum profit: <strong>{step.result}</strong></p>}
    </section>
    <style>{`
      .bc-scene{display:flex;flex-direction:column;gap:12px}
      .bc-scene h4{margin:0 0 6px;font-size:12px}
      .bc-row{display:flex;flex-wrap:wrap;gap:4px}
      .bc-cell{display:flex;flex-direction:column;align-items:center;min-width:42px;padding:4px 6px;border:1px solid var(--border);border-radius:4px;background:#f8fafc;color:#111827}
      .bc-cell small{font-size:10px;color:#475569}
      .bc-cell b{font-size:13px}
      .bc-price{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .bc-cell--today{outline:2px solid #0ea5e9;font-weight:700}
      .bc-cell--read{background:#fde68a;border-color:#b45309;color:#0f172a;}
      .bc-message{font-size:12px;margin:0;color:var(--text-muted)}
      .bc-result{margin:6px 0 0;font-size:13px}
    `}</style>
  </div>
}
