// Unique scene for Problem 425: the square being built row by row, the forced
// column prefix for the current row, the candidate words, and the squares found.
// It reads only the frame it is given.
export default function WordSquaresScene({ run, step }) {
  const words = run.input
  const n = step.n
  const rows = Array.from({ length: n }, (_, r) => step.square[r] ?? null)
  const active = step.row
  const prefixLength = step.prefix ? step.prefix.length : 0

  return <div className="ws-scene">
    <section aria-label="Word bank">
      <h4>Word bank</h4>
      <div className="ws-chips">
        {words.map(word => {
          const cls = ['ws-chip', step.candidates.includes(word) ? 'ws-chip--candidate' : '', step.candidate === word ? 'ws-chip--placed' : ''].join(' ')
          return <span key={word} className={cls}>{word}</span>
        })}
      </div>
    </section>
    <section aria-label="Square under construction">
      <h4>Square {n}×{n} {active !== null && active !== undefined && step.phase !== 'done' ? `(row ${active} to fill)` : ''}</h4>
      {n === 0 ? <span className="ws-empty">no words</span> : <table className="ws-grid">
        <tbody>
          {rows.map((word, r) => <tr key={r} className={r === active ? 'ws-row--active' : ''}>
            {Array.from({ length: n }, (_, c) => {
              const letter = word ? word[c] : null
              const forced = r === active && c < prefixLength
              const mirror = r > active && c === active && step.square[c] !== undefined
              return <td key={c} className={[
                letter ? 'ws-cell ws-cell--filled' : 'ws-cell',
                forced ? 'ws-cell--forced' : '',
                c === r ? 'ws-cell--diagonal' : '',
                mirror ? 'ws-cell--mirror' : '',
              ].join(' ')}>{letter ?? ''}</td>
            })}
          </tr>)}
        </tbody>
      </table>}
      <p className="ws-note">
        Row {active ?? '—'} must start with <strong>{step.prefix ? `"${step.prefix}"` : 'anything (row 0)'}</strong>,
        the letters at column {active ?? '—'} of the rows above.
      </p>
    </section>
    <section aria-label="Squares found">
      <h4>Squares found ({step.results.length} of {run.result.length})</h4>
      <div className="ws-results">
        {step.results.length === 0 ? <span className="ws-empty">none yet</span>
          : step.results.map((square, index) => <span key={index} className="ws-result">[{square.map(w => `"${w}"`).join(', ')}]</span>)}
      </div>
    </section>
    <style>{`
      .ws-scene{display:flex;flex-direction:column;gap:12px}
      .ws-scene h4{margin:0 0 6px;font-size:12px}
      .ws-chips{display:flex;flex-wrap:wrap;gap:6px}
      .ws-chip{padding:4px 8px;border:1px solid #d8b4fe;border-radius:4px;background:#f3e8ff;color:#6b21a8;font-weight:600;font-size:12px}
      .ws-chip--candidate{border:2px solid #eab308;background:#fef08a;color:#713f12}
      .ws-chip--placed{border:2px solid #0284c7;background:#bae6fd;color:#0c4a6e}
      .ws-grid{border-collapse:collapse}
      .ws-grid td{width:34px;height:34px;text-align:center;border:1px solid var(--border);font-weight:700;font-size:14px;background:var(--surface2);color:var(--text-muted)}
      .ws-cell--filled{color:var(--text)}
      .ws-cell--diagonal{box-shadow:inset 0 0 0 1px #0284c7}
      .ws-cell--forced{background:#fde68a!important;color:#78350f}
      .ws-cell--mirror{background:#e0f2fe;color:#0f172a;}
      .ws-row--active td{border-top:2px solid #0284c7;border-bottom:2px solid #0284c7}
      .ws-note{margin:6px 0 0;font-size:12px}
      .ws-results{display:flex;flex-wrap:wrap;gap:6px;min-height:30px}
      .ws-result{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-family:monospace;font-size:12px}
      .ws-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
