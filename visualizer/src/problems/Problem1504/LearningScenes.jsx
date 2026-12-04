// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { edgeExamples, getLearningSteps, edgeAnswer } from './learningSteps'

export { getLearningSteps }

const cellStyle = on => ({
  width: 32, height: 32, textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box', color: 'var(--text)',
  border: '1px solid var(--border)',
  background: on ? 'color-mix(in srgb, var(--success) 30%, var(--surface2))' : 'transparent',
})

function Grid({ rows, label, row }) {
  return <table aria-label={label} style={{ borderCollapse: 'collapse' }}>
    <tbody>{rows.map((cells, r) => <tr key={r} style={{ background: r === row ? 'var(--surface2)' : 'transparent' }}>
      {cells.map((v, c) => <td key={c} style={cellStyle(v === 1)}>{v}</td>)}
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = edgeExamples[scene.id]
  if (edge) {
    const text = getLearningSteps({ scene, run })[0]?.narration
    return <>
      <p>{text}</p>
      <Grid rows={edge} label="Example grid" />
      <p>Answer for this grid: <strong>{edgeAnswer(scene.id)}</strong></p>
    </>
  }
  const step = beat?.step
  if (step) {
    const { row, heights, total } = step.snapshot
    return <>
      <p role="status">{step.message}</p>
      <Grid rows={run.input} label="Grid" row={row} />
      <p style={{ fontFamily: 'monospace' }}>Heights: {heights.join(' ')}</p>
      <p>Total so far: <strong>{total}</strong></p>
    </>
  }
  const text = getLearningSteps({ scene, run })[0]?.narration
  return <>
    <p>{text}</p>
    {run && <Grid rows={run.input} label="Grid" />}
  </>
}
