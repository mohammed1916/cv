// Scenes for the guided story. Implementation scenes draw their state from the trace beat.
import { edgeExamples } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps } from './learningSteps.js'

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', border: `${active ? 2 : 1}px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
  borderRadius: 6, background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)', color: 'var(--text)',
})

function OpsRow({ ops, index = -1 }) {
  return <ol aria-label="Operations" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {ops.map((op, i) => <li key={i} style={chip(i === index)}>{op}</li>)}
  </ol>
}

function Answer({ ops }) {
  const { result } = buildTrace(ops)
  return <output aria-label="Answer for this example">{`X = ${result}`}</output>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 100 strings, each one ++X, X++, --X or X--. Output: the integer value of X.</p>
    {run && <OpsRow ops={run.input} />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, X ends at:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>
  if (id === 'edge-one-increment') return <><OpsRow ops={edgeExamples.singleUp} /><Answer ops={edgeExamples.singleUp} /></>
  if (id === 'edge-one-decrement') return <><OpsRow ops={edgeExamples.singleDown} /><Answer ops={edgeExamples.singleDown} /></>
  if (id === 'edge-all-decrements') return <><OpsRow ops={edgeExamples.decrements} /><Answer ops={edgeExamples.decrements} /></>
  if (id === 'edge-cancel') return <><OpsRow ops={edgeExamples.cancel} /><Answer ops={edgeExamples.cancel} /></>
  if (id === 'edge-operator-position') return <><OpsRow ops={edgeExamples.mixedPosition} /><Answer ops={edgeExamples.mixedPosition} /></>
  if (id === 'edge-max-length') return <><p>Up to 100 operations. This example uses 100.</p><Answer ops={edgeExamples.longRun} /></>
  if (id === 'edge-empty-rejected') return <p role="note">An empty list is rejected by the input check, so no trace runs.</p>
  if (id === 'edge-malformed-rejected') return <p role="note">A token such as X+ is rejected by the input check, so no trace runs.</p>
  if (id === 'sign-decides') return <><p>The sign is always the middle character.</p><OpsRow ops={['X++', '++X', '--X', 'X--']} /></>
  if (id === 'one-running-value') return <>
    <OpsRow ops={['X++', 'X++', '--X']} />
    <p>One value is updated in place after each operation.</p>
  </>
  if (id === 'order-does-not-matter') return <><OpsRow ops={['++X', 'X++']} /><p>Both spellings add one.</p></>
  if (id === 'literal-table' || id === 'count-both-signs' || id === 'simulate-running-value' || id === 'chosen-strategy') {
    return <p>{beat?.narration ?? ''}</p>
  }
  if (beat?.step) {
    const { ops, index, x } = beat.step.snapshot
    return <>
      <OpsRow ops={ops} index={index} />
      <p>X = <strong>{x}</strong>{index >= 0 ? ` after operation ${index + 1}` : ' before any operation'}.</p>
    </>
  }
  return null
}
