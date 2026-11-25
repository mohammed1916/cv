// Unique scene for Problem 57: existing intervals and the new interval on one number line,
// with the growing result below. The new interval is drawn dashed until it is placed.
export default function InsertIntervalScene({ run, step }) {
  const { intervals, newInterval } = run.input
  const all = [...intervals, newInterval, ...step.result]
  const min = Math.min(0, ...all.map(pair => pair[0]))
  const max = Math.max(1, ...all.map(pair => pair[1]))
  const span = Math.max(max - min, 1)
  const place = pair => ({ left: `${((pair[0] - min) / span) * 100}%`, width: `${Math.max(((pair[1] - pair[0]) / span) * 100, 3)}%` })
  const current = step.index
  const newPair = [step.newStart, step.newEnd]
  return <div className="ii-scene">
    <section aria-label="Existing intervals">
      <h4>Existing intervals</h4>
      {intervals.map((pair, index) => {
        const isCurrent = index === current
        const isDone = current >= 0 && index < current
        return <div key={index} className="ii-track">
          <span className="ii-idx">[{index}]</span>
          <div className="ii-lane">
            <div className={`ii-bar${isCurrent ? ' ii-bar--current' : ''}${isDone ? ' ii-bar--done' : ''}`} style={place(pair)}>[{pair[0]}, {pair[1]}]</div>
          </div>
        </div>
      })}
    </section>
    <section aria-label="New interval">
      <h4>New interval (working value)</h4>
      <div className="ii-track">
        <span className="ii-idx">new</span>
        <div className="ii-lane">
          <div className="ii-bar ii-bar--new" style={place(newPair)}>[{step.newStart}, {step.newEnd}]</div>
        </div>
      </div>
    </section>
    <section aria-label="Result so far">
      <h4>Result so far ({step.result.length})</h4>
      {step.result.length === 0 ? <span className="ii-empty">none yet</span>
        : step.result.map((pair, index) => <div key={index} className="ii-track">
          <span className="ii-idx">R{index}</span>
          <div className="ii-lane"><div className="ii-bar ii-bar--result" style={place(pair)}>[{pair[0]}, {pair[1]}]</div></div>
        </div>)}
    </section>
    <style>{`
      .ii-scene{display:flex;flex-direction:column;gap:12px}
      .ii-scene h4{margin:0 0 6px;font-size:12px}
      .ii-track{display:flex;align-items:center;gap:8px;margin-bottom:4px}
      .ii-idx{width:36px;font-size:11px;color:var(--text-muted);font-family:monospace;text-align:right}
      .ii-lane{position:relative;flex:1;height:26px;background:var(--surface);border-radius:4px;overflow:hidden}
      .ii-bar{position:absolute;top:3px;height:20px;border-radius:4px;background:#e0f2fe;border:1px solid #0ea5e9;color:#0c4a6e;font-size:11px;font-weight:700;display:flex;align-items:center;padding:0 6px;white-space:nowrap;overflow:hidden;transition:left .3s,width .3s}
      .ii-bar--done{opacity:.55}
      .ii-bar--current{background:#fde68a;border-color:#b45309;color:#78350f;box-shadow:0 0 0 2px #fbbf24}
      .ii-bar--new{background:#ede9fe;border:2px dashed #7c3aed;color:#4c1d95}
      .ii-bar--result{background:#dcfce7;border-color:#16a34a;color:#14532d}
      .ii-empty{font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
