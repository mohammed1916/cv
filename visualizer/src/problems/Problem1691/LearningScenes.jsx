import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Boxes as given and as sorted, so each scene shows the same numbers the trace uses.
function BoxTable({ boxes }) {
  return <table className="guided-table">
    <thead><tr><th>Box</th><th>Sides</th><th>Sorted</th></tr></thead>
    <tbody>{boxes.map((box, i) => <tr key={i}>
      <td>{i + 1}</td><td>{box.join(' x ')}</td><td>{[...box].sort((a, b) => a - b).join(' x ')}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const boxes = run?.input ?? []
  const showBoxes = ['input-output', 'rotations', 'sorted-sides', 'sort'].includes(scene.id)
  return <>
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
    {showBoxes && boxes.length > 0 && <BoxTable boxes={boxes} />}
    {run?.result !== undefined && (scene.id === 'expected-output' || scene.id === 'done' || scene.id === 'chosen-approach') &&
      <output aria-label="Result">Tallest stack: {run.result}</output>}
  </>
}
