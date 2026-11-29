// Unique scene for Problem 66: the digit row as dominoes, the carry chain and the result.
// It reads only the frame it is given, so seeking backward needs no history.
export default function PlusOneScene({ run, step }) {
  const { arr, i, carry, done } = step
  const showResult = done && step.result
  return <div className="po-scene">
    <section aria-label="Digits as dominoes">
      <h4>Digits, least significant on the right</h4>
      <div className="po-row">
        {arr.map((digit, index) => {
          const current = index === i
          const fresh = index === 0 && i === -1 && step.phase !== 'init'
          const falling = current && carry
          return <div key={index}
            className={`po-tile${current ? ' po-tile--current' : ''}${falling ? ' po-tile--carry' : ''}${fresh ? ' po-tile--new' : ''}`}>
            <span>{digit}</span>
            <small>{index}</small>
          </div>
        })}
      </div>
    </section>
    <div className="po-cards">
      <div className="po-card">
        <small>Current index</small>
        <strong>{i < 0 ? '—' : i}</strong>
      </div>
      <div className={`po-card${carry ? ' po-card--carry' : ''}`}>
        <small>Carry</small>
        <strong>{carry ? 'passes left' : 'none'}</strong>
      </div>
    </div>
    <p className="po-message">{step.message}</p>
    {showResult && <section aria-label="Result" className="po-result">
      <small>Result</small>
      <code>[{step.result.join(', ')}]</code>
    </section>}
    <style>{`
      .po-scene{display:flex;flex-direction:column;gap:12px}
      .po-scene h4{margin:0 0 6px;font-size:12px}
      .po-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:flex-end;min-height:88px}
      .po-tile{width:46px;height:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:2px solid var(--border);border-radius:6px;background:#dbeafe;color:#1e3a8a;transition:transform .2s}
      .po-tile span{font:700 22px monospace}
      .po-tile small{font-size:10px;color:var(--text-muted)}
      .po-tile--current{background:#3b82f6;border-color:#0ea5e9;color:#fff;transform:translateY(-14px) scale(1.08)}
      .po-tile--current small{color:#e0f2fe}
      .po-tile--carry{background:#f59e0b;border-color:#b45309;color:#fff;transform:translateY(-8px) rotate(12deg)}
      .po-tile--new{background:#10b981;border-color:#047857;color:#fff}
      .po-cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .po-card{padding:8px 10px;border-radius:6px;border:1px solid var(--border);background:var(--surface2);display:flex;flex-direction:column;gap:2px}
      .po-card small{font-size:11px;color:var(--text-muted)}
      .po-card strong{font-size:16px}
      .po-card--carry{background:#fef3c7;border-color:#fcd34d;color:#0f172a;}
      .po-message{margin:0;font-size:13px}
      .po-result{padding:10px;border-radius:6px;border:2px solid #86efac;background:#f0fdf4;color:#15803d;display:flex;flex-direction:column;gap:4px}
      .po-result code{font:700 16px monospace}
    `}</style>
  </div>
}
