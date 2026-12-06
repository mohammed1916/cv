// Guided-story scenes for Problem 562. Every beat points at a real trace frame from buildTrace,
// so the picture always matches the table values and phase that the narration describes.
const DIRECTIONS = [
  { key: 'horizontal', label: 'Horizontal', color: '#1b6df5' },
  { key: 'vertical', label: 'Vertical', color: '#0c865d' },
  { key: 'diagonal', label: 'Diagonal', color: '#8553f6' },
  { key: 'antiDiagonal', label: 'Anti-diagonal', color: '#e0177a' },
]

const NARRATION = {
  initialize: 'Before scanning, we prepare four empty tables of the same size as the matrix. Each table records the length of one kind of line that ends at each cell.',
  scanning: 'We visit cells in row-major order. A 0 cell cannot be part of any line of ones, so its runs stay at 0.',
  horizontal: 'For a 1 cell, the horizontal run is one more than the run that ends at its left neighbour. A left neighbour of 0 contributes nothing.',
  vertical: 'The vertical run works the same way, but it looks at the cell directly above.',
  diagonal: 'The diagonal run looks at the top-left neighbour, and the anti-diagonal run looks at the top-right neighbour. Each one is only one step longer than a run already recorded.',
  update_max: 'The longest of the four runs at this cell is compared with the best value seen so far. Only a longer line changes the answer.',
  done: 'Every cell has been visited. The best value recorded is the length of the longest line of consecutive ones.',
}

// Scene ids that match a phase id show only the frames of that phase. Any other scene shows every frame.
function framesFor(scene, run) {
  if (!run || !Array.isArray(run.frames)) return []
  const phase = scene?.id
  const matching = run.frames.filter(frame => frame.phase === phase)
  return matching.length ? matching : run.frames
}

// Builds one beat per relevant trace frame. A beat holds the frame it was built from.
export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) {
    return [{ title: scene?.title ?? 'Scene', narration: 'BLOCKED: no trace frames are available for this input.', frame: null }]
  }
  return framesFor(scene, run).map(frame => ({
    title: frame.cell ? `${scene.title ?? frame.phase}: cell [${frame.cell[0]},${frame.cell[1]}]` : (scene.title ?? frame.phase),
    narration: `${NARRATION[frame.phase] ?? frame.why} ${frame.message}`,
    frame,
  }))
}

export default function LongestLineLearningScene({ scene, beat, run }) {
  const frame = beat?.frame ?? (run?.frames?.at(-1) ?? null)
  if (!frame) return <p>Enter valid input to see this scene.</p>
  const matrix = run.input
  const current = frame.cell
  const runs = frame.runs ?? {}
  return <div className="ll-learn">
    <section aria-label="Binary matrix">
      <h4>Matrix ({matrix.length} × {matrix[0].length})</h4>
      <div className="ll-learn-grid" style={{ gridTemplateColumns: `repeat(${matrix[0].length}, minmax(0, 40px))` }}>
        {matrix.flatMap((row, i) => row.map((value, j) => {
          const isCurrent = current !== null && current !== undefined && current[0] === i && current[1] === j
          const cls = isCurrent ? ' ll-learn-cell--current' : value === 1 ? ' ll-learn-cell--one' : ''
          return <span key={`${i}-${j}`} className={`ll-learn-cell${cls}`} aria-label={`row ${i}, column ${j}, value ${value}`}>{value}</span>
        }))}
      </div>
    </section>
    <section aria-label="Run lengths at the current cell">
      <h4>{current ? `Runs ending at [${current[0]},${current[1]}] (value ${frame.value})` : 'Run lengths'}</h4>
      {!current || frame.value === 0
        ? <span className="ll-learn-empty">{frame.phase === 'done' ? 'scan complete' : current ? 'a 0 cell has no runs' : 'no cell scanned yet'}</span>
        : <div className="ll-learn-runs">
            {DIRECTIONS.map(direction => {
              const value = runs[direction.key]
              const active = frame.direction === direction.key || (frame.direction === 'anti-diagonal' && direction.key === 'antiDiagonal')
              return <div key={direction.key} className={`ll-learn-run${active ? ' ll-learn-run--active' : ''}`} style={{ borderColor: direction.color }}>
                <span style={{ color: direction.color }}>{direction.label}</span>
                <strong>{value === undefined ? '…' : value}</strong>
              </div>
            })}
          </div>}
    </section>
    {frame.compare && <p role="status">{frame.compare.left.label}: {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label.toLowerCase()}: {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <div className="ll-learn-best">Longest so far: <strong>{frame.best}</strong></div>
    <style>{`
      .ll-learn{display:flex;flex-direction:column;gap:12px}
      .ll-learn h4{margin:0 0 6px;font-size:12px}
      .ll-learn-grid{display:grid;gap:4px;justify-content:start}
      .ll-learn-cell{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border:1px solid var(--border);border-radius:4px;background:var(--code-bg);color:var(--text-muted);font-family:monospace;font-weight:700}
      .ll-learn-cell--one{background:var(--surface2);color:#b45309}
      .ll-learn-cell--current{border:3px solid #f59e0b;background:#fef3c7;color:#111827}
      .ll-learn-runs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .ll-learn-run{display:flex;justify-content:space-between;align-items:center;padding:8px;border:2px solid;border-radius:6px;background:var(--surface2);font-size:12px}
      .ll-learn-run strong{font-family:monospace;font-size:16px;color:var(--text)}
      .ll-learn-run--active{box-shadow:0 0 0 2px #f59e0b}
      .ll-learn-empty{color:var(--text-muted);font-size:12px}
      .ll-learn-best{font-size:14px;color:var(--text)}
    `}</style>
  </div>
}
