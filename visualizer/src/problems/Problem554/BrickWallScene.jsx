// Unique scene for Problem 554: the wall with seams recorded so far, a cut line at the
// position being counted, and the seam-count table. Reads only the frame it is given.
function seamsOfRow(row) {
  const seams = []
  let position = 0
  for (let i = 0; i < row.length - 1; i++) {
    position += row[i]
    seams.push(position)
  }
  return seams
}

export default function BrickWallScene({ run, step }) {
  const wall = run.input
  const current = step.rowIndex ?? -1
  const processedSeam = (rowIndex, seam, row) => rowIndex < current || (rowIndex === current && seam <= (step.position ?? 0) && step.phase !== 'iterate')
  const best = new Set(step.bestPositions ?? [])
  const counts = Object.entries(step.edgeCount ?? {}).sort((a, b) => Number(a[0]) - Number(b[0]))
  const total = step.width
  return <div className="bw-scene">
    <section aria-label="Brick wall">
      <h4>Wall ({wall.length} rows, width {total})</h4>
      <div className="bw-wall">
        {wall.map((row, rowIndex) => {
          const seams = seamsOfRow(row)
          const recorded = new Set(seams.filter(seam => processedSeam(rowIndex, seam, row)))
          let start = 0
          return <div key={rowIndex} className={`bw-row${rowIndex === current ? ' bw-row--current' : ''}`}>
            <span className="bw-label">row {rowIndex + 1}</span>
            <div className="bw-bricks">
              {row.map((width, index) => {
                const end = start + width
                start = end
                return <span key={index} className="bw-brick" style={{ flexGrow: width, flexBasis: 0 }}>{width}</span>
              })}
              {[...recorded].map(seam => <span key={`s${seam}`} className={`bw-seam${best.has(seam) ? ' bw-seam--best' : ''}`} style={{ left: `${(seam / total) * 100}%` }} />)}
              {step.position !== undefined && rowIndex === current && step.phase !== 'iterate' && step.phase !== 'find_max' && step.phase !== 'result' && (
                <span className="bw-cut" style={{ left: `${(step.position / total) * 100}%` }} aria-label="current position" />)}
            </div>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Seam counts">
      <h4>Seam counts (position → rows)</h4>
      <div className="bw-counts">
        {counts.length === 0 ? <span className="bw-empty">no seams yet</span>
          : counts.map(([position, count]) => <span key={position} className={`bw-count${best.has(Number(position)) ? ' bw-count--best' : ''}${Number(position) === step.changed ? ' bw-count--new' : ''}`}>{position}: {count}</span>)}
      </div>
    </section>
    {step.result !== undefined && <section aria-label="Result" className="bw-result">
      <h4>Fewest bricks cut</h4>
      <strong>{step.result}</strong>
    </section>}
    <style>{`
      .bw-scene{display:flex;flex-direction:column;gap:12px}
      .bw-scene h4{margin:0 0 6px;font-size:12px}
      .bw-wall{display:flex;flex-direction:column;gap:6px}
      .bw-row{display:flex;align-items:center;gap:8px}
      .bw-row--current .bw-label{font-weight:700;color:#b45309}
      .bw-label{width:56px;font-size:12px;color:var(--text-muted);flex:none}
      .bw-bricks{position:relative;display:flex;flex:1;gap:2px;height:30px}
      .bw-brick{display:flex;align-items:center;justify-content:center;min-width:18px;border-radius:3px;background:#fde68a;border:1px solid #f59e0b;font-size:12px;font-family:monospace;color:#78350f}
      .bw-seam{position:absolute;top:-3px;bottom:-3px;width:2px;background:#0ea5e9;transform:translateX(-1px)}
      .bw-seam--best{background:#22c55e;width:3px}
      .bw-cut{position:absolute;top:-6px;bottom:-6px;width:0;border-left:2px dashed #dc2626;transform:translateX(-1px)}
      .bw-counts{display:flex;flex-wrap:wrap;gap:4px;font-family:monospace;font-size:12px}
      .bw-count{padding:3px 6px;border:1px solid var(--border);border-radius:4px}
      .bw-count--new{border:2px solid #0ea5e9}
      .bw-count--best{background:#dcfce7;border-color:#22c55e;font-weight:700;color:#0f172a;}
      .bw-empty{color:var(--text-muted);font-size:12px}
      .bw-result strong{font-size:20px;font-family:monospace}
    `}</style>
  </div>
}
