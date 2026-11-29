// Unique scene for Problem 541: one tile per character, with the current block segment,
// the characters already settled, and the unchanged tail of each 2k block.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ReverseStringIIScene({ run, step }) {
  const { s, k } = run.input
  const chars = step.arr ?? s.split('')
  const inSegment = index => step.segStart !== null && index >= step.segStart && index < step.segEnd
  const stateOf = index => {
    if (inSegment(index)) return step.phase === 'reverse' ? 'reversed' : 'segment'
    if (index < step.finishedUpTo) return 'settled'
    if (step.blockStart !== null && index < Math.min(step.blockStart + 2 * k, s.length)) return 'untouched'
    return 'pending'
  }
  const labels = { segment: 'Segment to reverse', reversed: 'Just reversed', settled: 'Settled', untouched: 'Unchanged tail of block', pending: 'Not reached yet' }

  return <div className="rs2-scene">
    <section aria-label="Characters">
      <h4>String (k = {k}, block = {2 * k})</h4>
      <div className="rs2-tiles">
        {chars.map((char, index) => {
          const state = stateOf(index)
          return <div key={index} className={`rs2-tile rs2-tile--${state}`} aria-label={`index ${index} ${char} ${labels[state]}`}>
            <span className="rs2-index">{index}</span>
            <strong>{char}</strong>
            <span className="rs2-state">{state === 'segment' || state === 'reversed' ? (state === 'segment' ? 'reverse' : 'done') : state === 'untouched' ? 'keep' : ''}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Legend">
      <ul className="rs2-legend">
        {Object.entries(labels).map(([state, text]) => <li key={state}><span className={`rs2-swatch rs2-tile--${state}`} aria-hidden="true" />{text}</li>)}
      </ul>
    </section>
    <section aria-label="Current segment">
      <h4>Current segment</h4>
      <p className="rs2-text">
        {step.segStart === null ? 'No segment is active in this frame.'
          : `Index ${step.segStart} to ${step.segEnd - 1} (length ${step.segEnd - step.segStart}).`}
      </p>
    </section>
    {step.phase === 'done' && <section aria-label="Result">
      <h4>Result</h4>
      <p className="rs2-result">&quot;{run.result}&quot;</p>
    </section>}
    <style>{`
      .rs2-scene{display:flex;flex-direction:column;gap:12px}
      .rs2-scene h4{margin:0 0 6px;font-size:12px}
      .rs2-tiles{display:flex;flex-wrap:wrap;gap:4px}
      .rs2-tile{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:2px solid var(--border);border-radius:6px;background:var(--surface);color:var(--text)}
      .rs2-tile strong{font-family:monospace;font-size:16px}
      .rs2-index{font-size:10px;color:var(--text-muted)}
      .rs2-state{font-size:10px;min-height:12px;color:var(--text-muted)}
      .rs2-tile--segment{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .rs2-tile--reversed{background:#ede9fe;border-color:#8b5cf6;color:#0f172a;}
      .rs2-tile--settled{background:#f0fdf4;border-color:#86efac;color:#0f172a;}
      .rs2-tile--untouched{background:#fef9c3;border-color:#eab308;color:#0f172a;}
      .rs2-tile--pending{opacity:.6}
      .rs2-legend{display:flex;flex-wrap:wrap;gap:8px 14px;list-style:none;margin:0;padding:0;font-size:11px}
      .rs2-legend li{display:flex;align-items:center;gap:6px}
      .rs2-swatch{display:inline-block;width:14px;height:14px;border-radius:3px}
      .rs2-text,.rs2-result{margin:0;font-size:12px;font-family:monospace}
      .rs2-result{font-weight:700;color:#15803d}
    `}</style>
  </div>
}
