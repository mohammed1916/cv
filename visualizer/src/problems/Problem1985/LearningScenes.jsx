// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeExampleFor, solveExample } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = {
  fontFamily: 'monospace', padding: '4px 8px', color: 'var(--text)',
  border: '1px solid var(--border)', background: 'var(--surface2)',
}

function StringRow({ values, target = -1, label }) {
  return <ol aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, justifyContent: 'center' }}>
    {values.map((value, i) => <li key={i} style={{ ...chip, border: i === target ? '2px solid var(--primary)' : chip.border }}>{value}</li>)}
  </ol>
}

// A worked example for an edge-case scene: the ascending order and the position of the answer.
function ExampleAnswer({ example }) {
  const { ordered, target, answer, k } = solveExample(example)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <StringRow values={ordered} target={target} label="Ascending order for this example" />
    <output aria-label="Answer for this example">{`k = ${k} → ${answer}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>The visual below shows the input exactly as entered.</p>
    {run && <StringRow values={run.input.nums} label="Input strings" />}
    {run && <small>k = {run.input.k}</small>}
  </>
  if (id === 'expected-answer') return <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : ''}</output>
  if (edgeExampleFor[id]) return <ExampleAnswer example={edgeExamples[edgeExampleFor[id]]} />
  if (id === 'edge-leading-zero') return <p role="note">The check accepts only canonical decimal strings, so this input is rejected before the trace starts.</p>
  if (beat?.step) {
    const { snapshot, message } = beat.step
    const showInput = beat.step.phase === 'start'
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p><strong>{message}</strong></p>
      {showInput
        ? <StringRow values={run?.input?.nums ?? []} label="Input order" />
        : <StringRow values={snapshot.ordered} target={snapshot.position} label="Ascending order" />}
    </div>
  }
  return null
}
