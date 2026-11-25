// Unique scene for Problem 422: the word grid (ragged rows allowed), the cell being checked and its
// mirror, and the verdict. Reads only the step it is given.
export default function WordSquareScene({ run, step }) {
  const words = run.input
  const n = words.length
  const width = Math.max(...words.map(word => word.length))
  const sameCell = (r, c) => step.i === r && step.j === c
  const mirrorCell = (r, c) => step.i !== null && step.j !== null && step.i === c && step.j === r
  const verdictText = {
    pending: 'Comparing a cell with its mirror',
    same: 'Match: continue',
    differ: 'Mismatch: not a word square',
    missing: 'Mirror cell does not exist: not a word square',
  }

  return <div className="ws-scene">
    <section aria-label="Word grid">
      <h4>Rows ({n} words) and mirror cells</h4>
      <div className="ws-grid" style={{ gridTemplateColumns: `repeat(${width}, minmax(30px, auto))` }}>
        {words.map((word, i) => Array.from({ length: width }, (_, j) => {
          const letter = word[j]
          if (letter === undefined) return <div key={`${i}-${j}`} className="ws-cell ws-cell--empty" aria-hidden="true" />
          const current = sameCell(i, j)
          const mirror = mirrorCell(i, j)
          const cls = ['ws-cell', current ? 'ws-cell--current' : '', mirror ? 'ws-cell--mirror' : '',
            current && step.verdict === 'differ' ? 'ws-cell--bad' : ''].join(' ')
          return <div key={`${i}-${j}`} className={cls} aria-label={`cell ${i},${j} ${letter}${current ? ' checking' : ''}${mirror ? ' mirror' : ''}`}>
            {letter}
          </div>
        }))}
      </div>
      <p className="ws-legend">Indigo: cell being checked. Blue: its mirror (column j, row i). Empty cells are outside a ragged row.</p>
    </section>
    <section aria-label="Check">
      <h4>Check</h4>
      <p>{step.i === null ? 'Waiting' : `Row ${step.i}, column ${step.j ?? '-'}`}</p>
      {step.char !== null && step.mirror !== null && step.mirror !== undefined && <p>'{step.char}' against '{step.mirror}'</p>}
      <p className={`ws-verdict ws-verdict--${step.verdict ?? 'none'}`}>{verdictText[step.verdict] ?? (step.phase === 'done' ? 'Finished' : 'Ready')}</p>
    </section>
    <style>{`
      .ws-scene{display:flex;flex-direction:column;gap:12px}
      .ws-scene h4{margin:0 0 6px;font-size:12px}
      .ws-scene p{margin:4px 0;font-size:12px}
      .ws-legend{color:var(--text-muted);font-size:11px}
      .ws-grid{display:grid;gap:4px;width:fit-content;padding:8px;border:1px solid var(--border);border-radius:6px}
      .ws-cell{min-width:30px;min-height:30px;display:flex;align-items:center;justify-content:center;border:2px solid var(--border);border-radius:4px;font-weight:700;font-family:monospace}
      .ws-cell--empty{border-style:dashed;border-color:transparent}
      .ws-cell--current{background:#c7d2fe;border-color:#4338ca;color:#312e81}
      .ws-cell--mirror{background:#dbeafe;border-color:#0284c7;color:#075985}
      .ws-cell--bad{background:#fee2e2;border-color:#b91c1c;color:#7f1d1d}
      .ws-verdict{font-weight:700}
      .ws-verdict--same{color:#065f46}
      .ws-verdict--differ,.ws-verdict--missing{color:#7f1d1d}
    `}</style>
  </div>
}
