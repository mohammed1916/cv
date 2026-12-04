// Scenes for the guided story. Pictures come from the same trace frames the walkthrough uses.
import { edgeExamples, edgeAnswers, edgeRun, getLearningSteps as stepsFor } from './learningSteps'

export const getLearningSteps = stepsFor

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

// Shows the fixed input of an edge scene, the factors its trace found, and the answer.
function EdgeExample({ sceneId }) {
  const trace = edgeRun(sceneId)
  const { n, k } = edgeExamples[sceneId]
  const last = trace.frames.at(-1)
  const factors = last.snapshot.factors
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>n = {n}, k = {k}</p>
    <div className="guided-learning__pieces" aria-label="Factors found">
      {factors.length ? factors.map(f => <Chip key={f} label={`${f}`} tone={f === trace.result ? 'answer' : undefined} />) : <small>No factor found.</small>}
    </div>
    <output aria-label="Answer">Answer: {edgeAnswers[sceneId]}</output>
  </div>
}

function Formula({ rows }) {
  return <table className="guided-table">
    <thead><tr><th>Approach</th><th>Time</th><th>Extra space</th></tr></thead>
    <tbody>{rows.map(([name, time, space]) => <tr key={name}><td>{name}</td><td>{time}</td><td>{space}</td></tr>)}</tbody>
  </table>
}

// One beat per trace frame of an implementation phase: the candidate, the count and the factors so far.
function StepState({ beat, run }) {
  const step = beat?.step
  if (!step) return <p>No trace step for this input.</p>
  const { candidate, count, factors } = step.snapshot
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>Candidate: {candidate ?? 'none yet'}. Count so far: {count} of {run.input.k}.</p>
    <div className="guided-learning__pieces">
      {factors.length ? factors.map(f => <Chip key={f} label={`${f}`} />) : <small>No factor counted yet.</small>}
    </div>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (edgeExamples[id]) return <EdgeExample sceneId={id} />
  if (id.startsWith('impl-')) return <StepState beat={beat} run={run} />
  if (id === 'problem-input') return <p>Input: {run.input.n} and {run.input.k}. Output: {run.result}.</p>
  if (id === 'alt-brute-force') return <Formula rows={[['Collect every divisor', 'O(n)', 'O(d)']]} />
  if (id === 'alt-collect-sort') return <Formula rows={[['Collect and sort', 'O(n + d log d)', 'O(d)']]} />
  if (id === 'alt-paired-sqrt') return <Formula rows={[['Pair up to sqrt n', 'O(sqrt n)', 'O(d)']]} />
  if (id === 'chosen-scan') return <Formula rows={[
    ['Collect every divisor', 'O(n)', 'O(d)'],
    ['Collect and sort', 'O(n + d log d)', 'O(d)'],
    ['Pair up to sqrt n', 'O(sqrt n)', 'O(d)'],
    ['Ascending scan with early stop (chosen)', 'O(n)', 'O(1)'],
  ]} />
  return null
}
