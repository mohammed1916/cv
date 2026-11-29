// Unique scene for Problem 56: intervals on a shared number line, in sorted order, with the
// merged blocks beneath. The current interval and the last merged end are both labelled.
export default function MergeIntervalsScene({ run, step }) {
  const all = [...run.input, ...step.merged, ...(step.current ? [step.current] : [])]
  const min = Math.min(0, ...all.map(pair => pair[0]))
  const max = Math.max(1, ...all.map(pair => pair[1]))
  const span = Math.max(max - min, 1)
  const place = pair => ({ left: `${((pair[0] - min) / span) * 100}%`, width: `${Math.max(((pair[1] - pair[0]) / span) * 100, 3)}%` })
  const rows = step.ordered
  return <div className="mi-scene">
    <section aria-label="Sorted intervals">
      <h4>{step.phase === 'init' ? 'Input order' : 'Sorted by start'}</h4>
      {rows.map((pair, index) => {
        const current = index === step.index
        const done = step.index >= 0 && index < step.index
        return <div key={`${index}-${pair}`} className="mi-track">
          <span className="mi-idx">{index}</span>
          <div className="mi-lane">
            <div className={`mi-bar${current ? ' mi-bar--current' : ''}${done ? ' mi-bar--done' : ''}`} style={place(pair)}>
              [{pair[0]}, {pair[1]}]
            </div>
          </div>
        </div>
      })}
    </section>
    <section aria-label="Merged list">
      <h4>Merged so far ({step.merged.length})</h4>
      {step.merged.length === 0 ? <span className="mi-empty">empty</span>
        : step.merged.map((pair, index) => <div key={`${index}-${pair}`} className="mi-track">
          <span className="mi-idx">M{index}</span>
          <div className="mi-lane">
            <div className={`mi-bar mi-bar--merged${step.phase === 'merge' && index === step.merged.length - 1 ? ' mi-bar--changed' : ''}`} style={place(pair)}>
              [{pair[0]}, {pair[1]}]
            </div>
          </div>
        </div>)}
    </section>
    {step.current && step.lastEnd !== null && step.lastEnd !== undefined && <p className="mi-note">Compare last end {step.lastEnd} with start {step.current[0]}: {step.lastEnd < step.current[0] ? 'gap, so append.' : 'touch or overlap, so merge.'}</p>}
    <style>{`
      .mi-scene{display:flex;flex-direction:column;gap:12px}
      .mi-scene h4{margin:0 0 6px;font-size:12px}
      .mi-track{display:flex;align-items:center;gap:8px;margin-bottom:4px}
      .mi-idx{width:28px;font-size:11px;color:var(--text-muted);font-family:monospace;text-align:right}
      .mi-lane{position:relative;flex:1;height:26px;background:var(--surface);border-radius:4px;overflow:hidden}
      .mi-bar{position:absolute;top:3px;height:20px;border-radius:4px;background:#e0f2fe;border:1px solid #0ea5e9;color:#0c4a6e;font-size:11px;font-weight:700;display:flex;align-items:center;padding:0 6px;white-space:nowrap;overflow:hidden;transition:left .3s,width .3s}
      .mi-bar--done{opacity:.55}
      .mi-bar--current{background:#fde68a;border-color:#b45309;color:#78350f;box-shadow:0 0 0 2px #fbbf24}
      .mi-bar--merged{background:#dcfce7;border-color:#16a34a;color:#14532d}
      .mi-bar--changed{background:#86efac;box-shadow:0 0 0 2px #22c55e;color:#0f172a;}
      .mi-empty{font-size:12px;color:var(--text-muted)}
      .mi-note{margin:0;font-size:13px}
    `}</style>
  </div>
}
