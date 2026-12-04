// Scenes for the guided story. Pictures come from the same inputs and trace the walkthrough uses.
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

// A ragged grid. Cells on the highlighted diagonal are marked; the current cell is bold.
function Grid({ rows, diagonal = -1, current = null }) {
  const width = Math.max(...rows.map(row => row.length))
  return <table className="guided-table" aria-label="Ragged grid, rows top to bottom">
    <tbody>{rows.map((row, i) => <tr key={i}>
      {Array.from({ length: width }, (_, j) => {
        if (j >= row.length) return <td key={j} aria-hidden="true" />
        const onDiagonal = diagonal >= 0 && i + j === diagonal
        const here = current && current[0] === i && current[1] === j
        return <td key={j} data-current={here || undefined} className={onDiagonal ? 'is-active' : undefined}
          style={here ? { fontWeight: 700, outline: '2px solid currentColor' } : undefined}>{row[j]}</td>
      })}
    </tr>)}</tbody>
  </table>
}

function Output({ values }) {
  return <p>Output: {values.length ? values.join(', ') : 'nothing yet'}</p>
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES[scene.id]
  if (edge) {
    const edgeRun = buildTrace(edge.input)
    return <>
      <Grid rows={edge.input} />
      <Output values={edgeRun.result} />
    </>
  }
  if (scene.id === 'input-output') return <>
    <Grid rows={run.input} />
    <p>The output has {run.result.length} values, one for each cell.</p>
  </>
  if (scene.id === 'expected-order') return <>
    <Grid rows={run.input} diagonal={1} />
    <p>The highlighted cells form diagonal 1. Its bottom-left cell is read first.</p>
  </>
  if (scene.id === 'diagonal-key') return <>
    <Grid rows={run.input} diagonal={1} />
    <p>Every highlighted cell has row plus column equal to 1.</p>
  </>
  if (scene.id === 'bucket-then-read' || scene.id === 'bottom-first') return <>
    <Grid rows={run.input} />
    <Output values={run.result} />
  </>
  if (['brute-force-sort', 'diagonal-scan', 'bucket-by-diagonal', 'chosen-approach'].includes(scene.id)) return <>
    <Grid rows={run.input} />
    <p>Result for this input: {run.result.join(', ')}</p>
  </>
  // Implementation scenes: the step's own snapshot drives the picture.
  const snap = beat?.step?.snapshot
  return <>
    <Grid rows={run.input} diagonal={snap?.diagonal ?? -1} current={snap?.cell ?? null} />
    <Output values={snap?.output ?? []} />
  </>
}
