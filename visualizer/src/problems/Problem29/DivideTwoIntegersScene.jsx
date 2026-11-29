// Unique scene for Problem 29: magnitudes, the doubling chunk ladder, and committed chunks.
// It reads only the frame it is given, so seeking backward needs no history.
export default function DivideTwoIntegersScene({ run, step }) {
  const { dividend, divisor } = run.input
  const base = step.base
  const ladderActive = step.chunk > 0 && (step.phase === 'build' || step.phase === 'check' || step.phase === 'subtract' || step.phase === 'add')
  return <div className="di-scene">
    <section aria-label="Operands">
      <h4>Operands</h4>
      <div className="di-tiles">
        <Tile label="Dividend" value={dividend} />
        <Tile label="Divisor" value={divisor} />
        <Tile label="Magnitude left" value={step.remaining} tone="warn" />
        <Tile label="Quotient so far" value={step.quotient} tone="ok" />
      </div>
      <p className="di-sign">{step.negative ? 'Signs differ: the final quotient is negated.' : 'Signs match: the quotient is non-negative.'}</p>
    </section>
    <section aria-label="Doubling chunk">
      <h4>Doubling chunk</h4>
      {ladderActive
        ? <div className="di-ladder">
            <span className="di-chunk">chunk {step.chunk}</span>
            <span aria-hidden="true">=</span>
            <span className="di-count">{step.count} × divisor {base}</span>
            <span className="di-note">{step.remaining >= step.chunk ? `${step.chunk} fits in ${step.remaining}` : `${step.chunk} is larger than ${step.remaining}`}</span>
          </div>
        : <p className="di-empty">No chunk is being built on this step.</p>}
    </section>
    <section aria-label="Committed chunks">
      <h4>Committed chunks ({step.taken.length})</h4>
      <div className="di-taken">
        {step.taken.length === 0
          ? <span className="di-empty">none yet</span>
          : step.taken.map((term, index) => <span key={`${index}-${term.chunk}`} className={`di-term${index === step.taken.length - 1 && step.phase === 'subtract' ? ' di-term--new' : ''}`}>
              {term.chunk} = {term.count} × {base}
            </span>)}
      </div>
    </section>
    {step.phase === 'done' && <p className="di-result" role="status">Result: {run.result}</p>}
    <style>{`
      .di-scene{display:flex;flex-direction:column;gap:12px}
      .di-scene h4{margin:0 0 6px;font-size:12px}
      .di-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
      .di-tile{padding:8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .di-tile b{display:block;font-size:18px;font-family:monospace}
      .di-tile--warn{border-color:#f59e0b}
      .di-tile--ok{border-color:#22c55e}
      .di-sign,.di-empty{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .di-ladder{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-family:monospace;font-size:13px}
      .di-chunk{padding:4px 8px;border-radius:4px;background:#fce7f3;color:#9d174d;font-weight:700}
      .di-count{padding:4px 8px;border-radius:4px;background:#e0e7ff;color:#3730a3;font-weight:700}
      .di-note{font-size:12px;color:var(--text-muted)}
      .di-taken{display:flex;flex-wrap:wrap;gap:6px;min-height:30px}
      .di-term{padding:4px 8px;border:1px solid #f9a8d4;border-radius:4px;font-family:monospace;font-size:12px;background:#fdf2f8;color:#0f172a;}
      .di-term--new{border:2px solid #ec4899}
      .di-result{font-weight:700;font-size:16px;margin:0}
    `}</style>
  </div>
}

function Tile({ label, value, tone }) {
  return <div className={`di-tile${tone ? ` di-tile--${tone}` : ''}`}>
    <span>{label}</span>
    <b>{value}</b>
  </div>
}
