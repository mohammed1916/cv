// Unique scene for Problem 275: the sorted citation array with the live binary-search window.
// Cells outside [low, high] are dimmed, the probe is marked, and n - mid is shown beside it.
// Visual limit: arrays longer than 60 draw only the probe cell.
export default function HIndexIIScene({ run, step }) {
  const citations = run.input
  const n = citations.length
  const drawAll = n <= 60
  const indexes = drawAll ? citations.map((_, index) => index) : (step.mid === null ? [] : [step.mid])
  const inWindow = index => step.low <= index && index <= step.high

  return <div className="hi2-scene">
    <section aria-label="Sorted citations">
      <h4>Sorted citations (n = {n})</h4>
      {!drawAll && <p className="hi2-note">Too many citations to draw every cell; showing the probe only.</p>}
      <div className="hi2-row">
        {indexes.map(index => {
          const classes = ['hi2-cell', inWindow(index) ? '' : 'hi2-cell--out', step.mid === index ? 'hi2-cell--mid' : ''].join(' ')
          return <div key={index} className={classes}>
            <strong>{citations[index]}</strong>
            <small>{index}</small>
            {step.low === index && <em>low</em>}
            {step.high === index && <em>high</em>}
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current comparison">
      <h4>Comparison</h4>
      {step.mid === null
        ? <p className="hi2-note">{step.phase === 'done' ? `Answer: n - low = ${n} - ${step.low} = ${step.output}` : `Window low ${step.low}, high ${step.high}`}</p>
        : <p className="hi2-compare">citations[{step.mid}] = <b>{step.value}</b> vs n − {step.mid} = <b>{step.papers}</b> papers</p>}
    </section>
    <style>{`
      .hi2-scene{display:flex;flex-direction:column;gap:12px}
      .hi2-scene h4{margin:0 0 6px;font-size:12px}
      .hi2-row{display:flex;gap:6px;flex-wrap:wrap}
      .hi2-cell{position:relative;min-width:44px;padding:8px 6px 14px;border:1px solid var(--border);border-radius:6px;text-align:center;background:var(--surface)}
      .hi2-cell strong{display:block;font-size:15px}
      .hi2-cell small{display:block;font-size:10px;color:var(--text-muted)}
      .hi2-cell em{position:absolute;left:0;right:0;bottom:-16px;font-size:10px;font-style:normal;color:#0369a1}
      .hi2-cell--out{opacity:.35}
      .hi2-cell--mid{border:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .hi2-compare{margin:0;font-size:13px}
      .hi2-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
