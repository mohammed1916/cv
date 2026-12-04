// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { buildTrace } from './algorithm'
import { edgeExamples, IMPLEMENTATION, SCENE_TEXT } from './learningSteps'

export { getLearningSteps } from './learningSteps'

function BinaryTable({ nums, highlight }) {
  return <table className="guided-table">
    <thead><tr><th>value</th><th>binary</th><th>set bits</th></tr></thead>
    <tbody>{nums.map((value, i) => <tr key={i} data-element={i} data-highlight={i === highlight ? 'yes' : undefined}>
      <td>{value}</td><td>{value.toString(2)}</td><td>{[...value.toString(2)].filter(c => c === '1').length}</td>
    </tr>)}</tbody>
  </table>
}

function EdgeScene({ nums }) {
  const run = buildTrace({ nums })
  const done = run.frames.at(-1).snapshot
  return <>
    <BinaryTable nums={nums} />
    <p>Increments: <strong>{done.total}</strong>. Doublings: <strong>{done.doublings}</strong>. Answer: <strong>{run.result}</strong>.</p>
  </>
}

function ImplementationScene({ id, run }) {
  const { phase } = IMPLEMENTATION[id]
  const frames = run ? run.frames.filter(frame => frame.phase === phase) : []
  return <>
    <p role="status">{frames.length ? frames.at(-1).message : 'Nothing to show for this step.'}</p>
    {id === 'impl-count-bits' && run && <BinaryTable nums={run.input.nums} highlight={frames.length ? frames.at(-1).snapshot.index : -1} />}
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (edgeExamples[id]) return <EdgeScene nums={edgeExamples[id].nums} />
  if (IMPLEMENTATION[id]) return <ImplementationScene id={id} run={run} />
  if (id === 'input-output' && run) return <>
    <p>{SCENE_TEXT[id]}</p>
    <BinaryTable nums={run.input.nums} />
  </>
  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
