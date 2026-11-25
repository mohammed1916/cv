import './MatrixIterationBasicsVisualizer.css'

// Unique scene for the traversal: the matrix grid, the condition, and the scan state of each cell.
// It reads only run and step, so seeking backward needs no history.
export default function MatrixIterationScene({ run, step }) {
  const matrix = run.input.matrix
  const cols = matrix[0].length
  const visited = new Set(step.visited)
  const scanned = new Set(step.scanned)
  const cellClass = (i, j) => {
    const key = `${i},${j}`
    if (step.i === i && step.j === j) return `mib-cell ${step.shouldVisit ? 'current-hit' : 'current-miss'}`
    if (visited.has(key)) return 'mib-cell visited'
    if (scanned.has(key)) return 'mib-cell scanned'
    return 'mib-cell'
  }
  return <div className="mib-shell">
    <p className="mib-status">Condition: <strong>{step.condition}</strong></p>
    <div className="mib-matrix" style={{ gridTemplateColumns: `repeat(${cols}, minmax(48px, 1fr))` }}>
      {matrix.map((row, i) => row.map((value, j) => (
        <div className={cellClass(i, j)} key={`${i}-${j}`}>
          <span className="mib-idx">{i},{j}</span>
          <span className="mib-val">{value}</span>
          {run.input.pattern === 'anti' && !run.input.when && <span className="mib-cond">{i} + {j} = {i + j} (target {matrix.length - 1})</span>}
        </div>
      )))}
    </div>
    <div className="mib-stats-row">
      <div><span>Scanned</span><strong>{step.scannedCount}</strong></div>
      <div><span>Visited</span><strong>{step.visitedCount}</strong></div>
      <div><span>Current</span><strong>{step.i !== null && step.j !== null ? `(${step.i}, ${step.j})` : 'None'}</strong></div>
    </div>
    <div className="mib-legend">
      <p><span className="dot current-hit" /> Current + visited</p>
      <p><span className="dot current-miss" /> Current + skipped</p>
      <p><span className="dot visited" /> Visited cell</p>
      <p><span className="dot scanned" /> Scanned but skipped</p>
      <p><span className="dot idle" /> Not touched yet</p>
    </div>
  </div>
}
