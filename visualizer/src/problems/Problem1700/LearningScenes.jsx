// Scene pictures for the guided story. Each picture reads the same run the walkthrough uses.
import { EDGE_INPUTS } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

export { getLearningSteps } from './learningSteps.js'

const TYPE = ['circular 0', 'square 1']

function Queue({ label, students, marked }) {
  return <div className="guided-learning__pieces" aria-label={label}>
    <small>{label}</small>
    {students.map((value, i) => <span key={i} className="guided-learning__piece" data-tone={marked === i ? 'current' : undefined}>
      {value === 0 ? 'C' : 'S'}
    </span>)}
  </div>
}

function Counts({ run }) {
  const counts = [0, 0]
  run.input.students.forEach(s => { counts[s]++ })
  return <table className="guided-table" aria-label="Students wanting each type">
    <thead><tr><th>Type</th><th>Students wanting it</th></tr></thead>
    <tbody>{TYPE.map((label, k) => <tr key={k}><th>{label}</th><td>{counts[k]}</td></tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id in EDGE_INPUTS) {
    const edge = buildTrace(parseInput(EDGE_INPUTS[id]))
    return <>
      <Queue label="Students in queue" students={edge.input.students} />
      <Queue label="Sandwich stack, top first" students={edge.input.sandwiches} />
      <p role="status">Students still waiting: {edge.result}</p>
    </>
  }
  if (id === 'input-output' || id === 'expected-count') {
    return <>
      <Queue label="Students in queue" students={run.input.students} />
      <Queue label="Sandwich stack, top first" students={run.input.sandwiches} />
      <p>The answer for this input is {run.result}.</p>
    </>
  }
  if (id === 'req-two-types' || id === 'intuition-count' || id === 'chosen-counts' || id === 'impl-count') {
    return <Counts run={run} />
  }
  if (id === 'alt-rotate-queue' || id === 'alt-scan-for-taker' || id === 'alt-pair-by-position') {
    return <Queue label="Students in queue" students={run.input.students} />
  }
  const frames = run.frames
  const last = frames.at(-1)
  return <>
    <Queue label="Students in queue" students={run.input.students} />
    <p role="status">{last?.message ?? 'No step to show.'}</p>
  </>
}
