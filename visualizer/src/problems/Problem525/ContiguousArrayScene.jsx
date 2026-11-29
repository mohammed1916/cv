// Unique scene for Problem 525: the 0/1 cells, the balance walk, and the first-seen table.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ContiguousArrayScene({ run, step }) {
  const inWindow = index => step.window && index >= step.window[0] && index <= step.window[1]
  return <div className="ca-scene">
    <section aria-label="Binary array">
      <h4>nums (index → value)</h4>
      <div className="ca-cells">
        {run.input.map((value, index) => {
          const current = step.i === index && step.phase !== 'done'
          return <div key={index} className={`ca-cell${current ? ' ca-cell--current' : ''}${inWindow(index) ? ' ca-cell--window' : ''}`}>
            <small>{index}</small>
            <strong>{value}</strong>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Balance walk">
      <h4>Running balance after each element (+1 for 1, −1 for 0)</h4>
      <div className="ca-walk">
        {step.walk.length === 0 ? <span className="ca-empty">no elements read yet</span>
          : step.walk.map((balance, index) => <span key={index} className={`ca-balance${index === step.walk.length - 1 ? ' ca-balance--now' : ''}`}>{balance}</span>)}
      </div>
    </section>
    <section aria-label="First index per balance">
      <h4>First index per balance</h4>
      <div className="ca-seen">
        {step.seen.map(([balance, index]) => <span key={balance} className="ca-chip">{balance} → {index}</span>)}
      </div>
    </section>
    <p className="ca-summary" role="status">Current balance {step.count} · best window {step.best}</p>
    <style>{`
      .ca-scene{display:flex;flex-direction:column;gap:12px}
      .ca-scene h4{margin:0 0 6px;font-size:12px}
      .ca-cells,.ca-walk,.ca-seen{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .ca-cell{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:2px solid var(--border);border-radius:6px;background:var(--surface2)}
      .ca-cell small{font-size:10px;color:var(--text-muted)}
      .ca-cell strong{font-family:monospace;font-size:15px}
      .ca-cell--window{background:#dcfce7;border-color:#22c55e;color:#166534}
      .ca-cell--current{background:#dbeafe;border-color:#0284c7;color:#0c4a6e;transform:scale(1.1)}
      .ca-balance{padding:4px 8px;border-radius:4px;border:1px solid var(--border);font-family:monospace;font-size:12px}
      .ca-balance--now{border:2px solid #8b5cf6;font-weight:700}
      .ca-chip{padding:4px 8px;border-radius:4px;background:#dcfce7;border:1px solid #10b981;font-size:12px;color:#0f172a;}
      .ca-summary{margin:0;font-size:13px;font-weight:600}
      .ca-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
