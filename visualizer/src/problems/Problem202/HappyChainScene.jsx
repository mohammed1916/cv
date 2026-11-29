// Unique scene for Problem 202: the chain of values the process visits, the seen set,
// and the digit-square arithmetic for the current step.
export default function HappyChainScene({ run, step }) {
  const chain = [...step.seen]
  const current = step.n
  const repeated = step.cycle && step.phase !== 'init'
  return <div className="hap-scene">
    <section aria-label="Sequence of values">
      <h4>Sequence of values</h4>
      <div className="hap-chain">
        {chain.map((value, index) => <span key={`${index}-${value}`} className="hap-node">{value}<i>→</i></span>)}
        <span className={`hap-node hap-node--current${repeated ? ' hap-node--repeat' : ''}`}>{current}{step.phase === 'done' && run.result ? ' (1)' : ''}</span>
      </div>
      <p className="hap-note">{step.phase === 'done' || step.phase === 'check' ? (run.result ? 'Ends at 1: happy.' : 'Repeats a value: cycle, not happy.') : 'Each arrow replaces a value by its digit-square sum.'}</p>
    </section>
    <section aria-label="Seen set">
      <h4>Seen set ({chain.length})</h4>
      <div className="hap-seen">
        {chain.length === 0 ? <span className="hap-empty">empty</span>
          : chain.map(value => <span key={value} className={`hap-chip${value === current && repeated ? ' hap-chip--repeat' : ''}`}>{value}</span>)}
      </div>
    </section>
    <section aria-label="Digit squares">
      <h4>Digit squares</h4>
      <div className="hap-sum">
        {step.digits.length === 0 ? <span className="hap-empty">{step.phase === 'square' ? '' : 'waiting for the next square step'}</span>
          : <span>{step.digits.join(' + ')} = <strong>{step.sum}</strong></span>}
      </div>
    </section>
    <style>{`
      .hap-scene{display:flex;flex-direction:column;gap:12px}
      .hap-scene h4{margin:0 0 6px;font-size:12px}
      .hap-chain{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:32px}
      .hap-node{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-weight:700;font-size:13px}
      .hap-node i{font-style:normal;color:var(--text-muted);margin-left:6px}
      .hap-node--current{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .hap-node--repeat{background:#fee2e2;border-color:#dc2626;color:#991b1b}
      .hap-seen{display:flex;flex-wrap:wrap;gap:4px;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .hap-chip{padding:2px 7px;border-radius:999px;background:#e0e7ff;font-size:12px;color:#0f172a;}
      .hap-chip--repeat{background:#fca5a5;color:#0f172a;}
      .hap-sum{padding:6px;font-size:14px;min-height:24px}
      .hap-empty{color:var(--text-muted);font-size:12px}
      .hap-note{margin:6px 0 0;font-size:12px}
    `}</style>
  </div>
}
