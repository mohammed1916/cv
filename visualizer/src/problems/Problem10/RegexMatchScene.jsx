// Unique scene for Problem 10: the text and pattern rows with their pointers, and the DP grid.
// It reads only the frame it is given, so seeking backward needs no history.
export default function RegexMatchScene({ run, step }) {
  const { text, pattern } = run.input
  const m = text.length
  const n = pattern.length
  const i = step.i ?? null
  const j = step.j ?? null
  const done = step.phase === 'done'

  // Cells the current operation reads: the diagonal for a token test, or the two star choices.
  const sources = new Set()
  if (i !== null && j !== null && i > 0 && j > 0 && !done) {
    if (step.phase === 'char_or_dot' || step.phase === 'char_result') sources.add(`${i - 1},${j - 1}`)
    if (pattern[j - 1] === '*' && j >= 2 && step.phase !== 'check') {
      sources.add(`${i},${j - 2}`)
      sources.add(`${i - 1},${j}`)
    }
  }

  const label = step.phase === 'done' ? 'Result' : step.phase
  return <div className="rx-scene">
    <section aria-label="Text and pattern">
      <div className="rx-row">
        <span className="rx-label">text</span>
        <div className="rx-chars">
          {text.length === 0 && <span className="rx-empty">empty</span>}
          {[...text].map((char, index) => <div key={`t${index}`}
            className={`rx-char${i === index + 1 && !done ? ' rx-char--active' : ''}${i !== null && index + 1 <= i && !done ? ' rx-char--done' : ''}`}>
            {char}{i === index + 1 && !done && <small>i</small>}
          </div>)}
        </div>
      </div>
      <div className="rx-row">
        <span className="rx-label">pattern</span>
        <div className="rx-chars">
          {pattern.length === 0 && <span className="rx-empty">empty</span>}
          {[...pattern].map((token, index) => <div key={`p${index}`}
            className={`rx-char${j === index + 1 && !done ? ' rx-char--active' : ''}${j !== null && index + 1 < j && !done ? ' rx-char--done' : ''}`}>
            {token}{j === index + 1 && !done && <small>j</small>}
          </div>)}
        </div>
      </div>
    </section>

    <section aria-label="DP table">
      <h4>DP table (text rows, pattern columns) · m={m}, n={n}</h4>
      <div className="rx-grid" role="table">
        <div className="rx-line" role="row">
          <span className="rx-head">ε</span>
          <span className="rx-head">ε</span>
          {[...pattern].map((token, index) => <span key={`h${index}`} className="rx-head" role="columnheader">{token}</span>)}
        </div>
        {step.table.map((row, r) => <div className="rx-line" role="row" key={`r${r}`}>
          <span className="rx-head" role="rowheader">{r === 0 ? 'ε' : text[r - 1]}</span>
          {row.map((value, c) => {
            const key = `${r},${c}`
            const current = i === r && j === c && !done
            const target = done && r === m && c === n
            const source = sources.has(key)
            return <span key={key} role="cell"
              className={`rx-cell ${value ? 'rx-cell--true' : 'rx-cell--false'}${current ? ' rx-cell--current' : ''}${source ? ' rx-cell--source' : ''}${target ? ' rx-cell--target' : ''}`}>
              {value ? 'T' : 'F'}
            </span>
          })}
        </div>)}
      </div>
      <p className="rx-status"><b>{label}</b>{i !== null && j !== null && !done ? ` · cell (${i}, ${j})` : ''}</p>
    </section>

    <style>{`
      .rx-scene{display:flex;flex-direction:column;gap:12px}
      .rx-scene h4{margin:0 0 6px;font-size:12px}
      .rx-row{display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap}
      .rx-label{width:56px;font-size:12px;color:var(--text-muted)}
      .rx-chars{display:flex;gap:4px;flex-wrap:wrap;min-height:30px}
      .rx-char{min-width:26px;height:26px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;font-family:monospace;position:relative}
      .rx-char small{position:absolute;bottom:-14px;font-size:10px;color:#1d4ed8}
      .rx-char--active{background:#dbeafe;border-color:#2563eb;font-weight:700;color:#0f172a;}
      .rx-char--done{opacity:.6}
      .rx-empty{font-size:12px;color:var(--text-muted)}
      .rx-grid{display:inline-block;overflow:auto;max-width:100%;border:1px solid var(--border);border-radius:6px;padding:4px}
      .rx-line{display:flex}
      .rx-head{width:26px;height:24px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-size:12px;color:var(--text-muted)}
      .rx-cell{width:26px;height:24px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-size:12px;border:1px solid var(--border);margin:1px;border-radius:3px}
      .rx-cell--true{background:#dcfce7;color:#14532d;font-weight:700}
      .rx-cell--false{background:#f3f4f6;color:#6b7280}
      .rx-cell--source{outline:2px dashed #2563eb}
      .rx-cell--current{background:#fbbf24;color:#111827;font-weight:700}
      .rx-cell--target{box-shadow:0 0 0 2px #16a34a}
      .rx-status{margin:6px 0 0;font-size:12px}
    `}</style>
  </div>
}
