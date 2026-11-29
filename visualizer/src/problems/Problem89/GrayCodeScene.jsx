// Unique scene for Problem 89: the codes in binary with the reflected half and the new bit marked.
// It reads only the frame it is given.
export default function GrayCodeScene({ run, step }) {
  const n = run.input
  const width = Math.max(n, 1)
  const bitsOf = value => value.toString(2).padStart(width, '0')
  const addedIndex = step.added == null ? -1 : step.result.length - 1
  return <div className="gc2-scene">
    <div className="gc2-head">
      <span>n = {n}</span>
      <span>{step.bit >= 0 && step.phase !== 'done' ? `Setting bit ${step.bit} (leading bit of the mirrored half)` : step.phase === 'done' ? 'Complete' : 'Start'}</span>
      <span>{step.result.length} of {1 << n} codes</span>
    </div>
    <div className="gc2-table" role="table" aria-label="Gray code sequence">
      <div className="gc2-row gc2-row--head" role="row"><span role="columnheader">index</span><span role="columnheader">binary</span><span role="columnheader">value</span></div>
      {step.result.map((value, index) => {
        const fresh = index === addedIndex
        return <div key={index} role="row" className={`gc2-row${fresh ? ' gc2-row--new' : ''}`}>
          <span role="cell">{index}</span>
          <span role="cell" className="gc2-bits">{[...bitsOf(value)].map((bit, position) => {
            const leading = fresh && position === 0 && step.bit >= 0
            return <b key={position} className={leading ? 'gc2-bit gc2-bit--new' : 'gc2-bit'}>{bit}</b>
          })}</span>
          <span role="cell">{value}{fresh ? <em> new</em> : null}</span>
        </div>
      })}
    </div>
    <p className="gc2-note">Each code is one bit away from the code before it. The second half is the first half read backwards, with one extra leading bit set.</p>
    <style>{`
      .gc2-scene{display:flex;flex-direction:column;gap:10px;padding:4px}
      .gc2-head{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--text-muted)}
      .gc2-table{display:flex;flex-direction:column;gap:3px;max-height:360px;overflow:auto;font-family:monospace;font-size:13px}
      .gc2-row{display:grid;grid-template-columns:56px 1fr 96px;gap:8px;align-items:center;padding:4px 8px;border-radius:4px;background:var(--surface2)}
      .gc2-row--head{background:transparent;font-weight:700;color:var(--text-muted);font-size:11px;text-transform:uppercase}
      .gc2-row--new{background:#fef9c3;outline:2px solid #f59e0b;color:#0f172a;}
      .gc2-bits{display:flex;gap:2px}
      .gc2-bit{display:inline-block;min-width:14px;text-align:center;padding:1px 2px;border-radius:3px;background:#f3f4f6;color:#111827;font-weight:700}
      .gc2-bit--new{background:#fbbf24;color:#111827}
      .gc2-scene em{font-style:normal;font-size:11px;color:#b45309;font-weight:800}
      .gc2-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
