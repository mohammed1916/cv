// Scenes for the guided story. Edge scenes show their authored example; implementation scenes show the trace beat.
import { edgeExamples, EDGE_EXAMPLE } from './learningSteps'
export { getLearningSteps } from './learningSteps'
import { buildTrace } from './algorithm'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

function ExampleTree({ input }) {
  const result = buildTrace(input).result
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example nodes">
      {input.nums.map((value, node) => <span key={node} style={chip}>node {node} · value {value} · answer {result[node]}</span>)}
    </div>
    <output aria-label="Example answers">{`Answers: ${result.join(', ')}`}</output>
  </div>
}

// Trace beat: the state after this operation.
function StepState({ step }) {
  const { path = [], ans = [], node } = step.snapshot ?? {}
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Path to the root">
      {path.length ? path.map(v => <span key={v} style={chip}>{v}</span>) : <em>no path</em>}
    </div>
    <output aria-label="Answers so far">{`Answers: ${ans.join(', ')}${node !== undefined && node !== -1 ? ` · node ${node}` : ''}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat }) {
  const id = scene.id
  if (beat?.step) return <StepState step={beat.step} />
  if (EDGE_EXAMPLE[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleTree input={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>
  return <p>{beat?.narration}</p>
}
