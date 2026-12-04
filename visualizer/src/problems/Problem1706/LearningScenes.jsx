import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// The grid with arrows; cells on the ball's path are highlighted when the scene has a frame.
function GridView({ grid, path = [] }) {
  const onPath = new Set(path.map(([r, c]) => `${r},${c}`))
  return <table aria-label="Grid of deflectors" className="ball-grid-view">
    <tbody>{grid.map((row, r) => <tr key={r}>
      {row.map((v, c) => <td key={c} className={onPath.has(`${r},${c}`) ? 'is-path' : ''} data-row={r} data-col={c}>{v === 1 ? '→' : '←'}</td>)}
    </tr>)}</tbody>
  </table>
}

function ColumnChips({ count, result }) {
  return <div className="guided-learning__pieces" aria-label="Columns">
    {Array.from({ length: count }, (_, c) => <span key={c} className="guided-learning__piece">
      {c} → {result ? result[c] : '?'}
    </span>)}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const view = beat?.run ?? run
  if (!view) return null
  const grid = view.input
  const path = beat?.step?.path ?? []
  const n = grid[0].length
  const id = scene.id

  if (id === 'req-one-ball-per-column') return <>
    <GridView grid={grid} />
    <ColumnChips count={n} result={null} />
  </>
  if (id === 'problem-expected-result' || id === 'select-trace-each-ball') return <>
    <GridView grid={grid} />
    <ColumnChips count={n} result={view.result} />
  </>
  if (id === 'alt-row-by-row' || id === 'alt-memo-per-cell' || id === 'alt-trace-each-ball') return <>
    <GridView grid={grid} />
    <p>{id === 'alt-trace-each-ball' ? 'Chosen for this problem: one ball at a time.' : 'Considered, not chosen for this problem.'}</p>
  </>
  if (id.startsWith('impl-')) return <>
    <GridView grid={grid} path={path} />
    <ColumnChips count={n} result={beat?.step?.snapshot?.result ? padResult(beat.step.snapshot.result, n) : null} />
  </>
  return <GridView grid={grid} path={path} />
}

// The snapshot holds only finished columns; pad the rest so the chips stay aligned.
function padResult(done, n) {
  return Array.from({ length: n }, (_, c) => (c < done.length ? done[c] : '?'))
}
