import { motion } from 'framer-motion'

// Unique scene for Problem 212: the letter grid with the current path, the start cell and visited cells,
// plus the word list with found words. It reads only the frame it is given, so seeking backward needs no history.
export default function Problem212Scene({ run, step }) {
  const pathKeys = new Set(step.path.map(([i, j]) => `${i},${j}`))
  const currentKey = step.at ? `${step.at[0]},${step.at[1]}` : null
  const startKey = step.start ? `${step.start[0]},${step.start[1]}` : null
  const foundSoFar = new Set(step.result)

  return <div className="p212-scene">
    <style>{`
      .p212-scene{display:flex;flex-direction:column;gap:12px;font-size:12px}
      .p212-scene h4{margin:0 0 6px;font-size:12px}
      .p212-grid{display:inline-block;padding:8px;border-radius:6px;background:var(--surface2)}
      .p212-row{display:flex;gap:3px;margin-bottom:3px}
      .p212-cell{width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:var(--border);color:#fff;font-family:monospace;font-weight:700;font-size:15px}
      .p212-cell--path{background:#93c5fd;color:#111827}
      .p212-cell--start{outline:2px dashed #0ea5e9}
      .p212-cell--now{background:#fbbf24;color:#000}
      .p212-cell--visited{background:var(--text-muted);color:var(--text-muted)}
      .p212-prefix{font-family:monospace;padding:6px;border-radius:4px;background:#fed7aa;color:#92400e}
      .p212-words{display:flex;gap:4px;flex-wrap:wrap}
      .p212-word{padding:3px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace}
      .p212-word--found{background:#dcfce7;border-color:#22c55e;color:#15803d;font-weight:700}
      .p212-empty{color:var(--text-muted)}
    `}</style>

    <section aria-label="Grid">
      <h4>Grid (blue = current path, yellow = current cell, grey = marked #, dashed = start cell)</h4>
      <div className="p212-grid">
        {step.board.map((row, i) => <div key={i} className="p212-row">
          {row.map((cell, j) => {
            const key = `${i},${j}`
            const classes = [
              'p212-cell',
              cell === '#' ? 'p212-cell--visited' : '',
              pathKeys.has(key) ? 'p212-cell--path' : '',
              key === startKey ? 'p212-cell--start' : '',
              key === currentKey ? 'p212-cell--now' : '',
            ].filter(Boolean).join(' ')
            return <motion.div key={key} className={classes} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }}>
              {cell === '#' ? '#' : cell}
            </motion.div>
          })}
        </div>)}
      </div>
    </section>

    <section aria-label="Current prefix">
      <h4>Current prefix</h4>
      {step.prefix ? <div className="p212-prefix">{step.prefix}</div> : <span className="p212-empty">empty (between start cells)</span>}
    </section>

    <section aria-label="Words">
      <h4>Words ({step.result.length} found of {step.words.length})</h4>
      <div className="p212-words">
        {step.words.map(word => <span key={word} className={`p212-word${foundSoFar.has(word) ? ' p212-word--found' : ''}`}>{word}{foundSoFar.has(word) ? ' ✓' : ''}</span>)}
      </div>
      {step.found && <p>Just found: <strong>{step.found}</strong></p>}
    </section>

    {step.phase === 'done' && <section aria-label="Result">
      <h4>Result</h4>
      <div>{run.result.length ? run.result.join(', ') : 'No words found'}</div>
    </section>}
  </div>
}
