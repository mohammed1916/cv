// Scenes for the guided story. Each picture is drawn from the same run the walkthrough uses.
import { edgeExamples } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

function MatrixTable({ matrix, highlightRow = -1 }) {
  return <table className="guided-table" aria-label="Matrix">
    <tbody>{matrix.map((row, r) => <tr key={r} className={r === highlightRow ? 'is-current' : ''}>
      {row.map((v, c) => <td key={c} className={v === 1 ? 'is-one' : ''}>{v}</td>)}
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const frame = beat?.step

  if (id === 'input-output' || id === 'goal') return <>
    <p>{beat?.narration ?? scene.title}</p>
    {run && <MatrixTable matrix={run.input} />}
  </>

  if (id.startsWith('edge-') || id.startsWith('req-') || id.startsWith('intuition-') || id.startsWith('alt-') || id === 'chosen-sorted-heights') {
    const example = edgeExamples.find(item => item.id === id)
    return <>
      <p>{beat?.narration ?? scene.title}</p>
      {example && <p><small>Example input: <code>{example.input}</code></small></p>}
    </>
  }

  if (IMPLEMENTATION_SCENES.has(id)) return <>
    <p role="status">{beat?.narration ?? scene.title}</p>
    {run && frame && <MatrixTable matrix={run.input} highlightRow={frame.row} />}
    {frame?.sorted && <p>Sorted heights: {frame.sorted.join(', ')}</p>}
  </>

  return <p>{beat?.narration ?? scene.title}</p>
}

const IMPLEMENTATION_SCENES = new Set(['heights', 'sort', 'area', 'done'])
