// Scenes for the guided story. Edge cases use their own authored inputs; implementation scenes draw from the trace.
import { edgeExamples } from './learningSteps.js'
import { buildTrace } from './algorithm.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

function ArrayRow({ label, values }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <small>{label}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label={label}>
      {values.map((v, i) => <span key={i} style={chip}>{v}</span>)}
    </div>
  </div>
}

function ExampleAnswer({ name }) {
  const input = edgeExamples[name]
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ArrayRow label="Input" values={input} />
    <ArrayRow label="Output" values={buildTrace({ nums: input }).result} />
  </div>
}

// Trace beat for the implementation scenes: the stack after this operation.
function StepState({ step }) {
  const stack = step.stack ?? []
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Stack, bottom to top">
      {stack.length ? stack.map((v, i) => <span key={i} style={chip}>{v}</span>) : <em>empty stack</em>}
    </div>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: 1 to 10 positive integers, each at most 60, given as a JSON array. Output: the array after all merges.</p>
    <ArrayRow label="Current input" values={run.input.nums} />
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the final array is:</p>
    <ArrayRow label="Expected answer" values={run.result} />
  </>
  if (id === 'merge-rule') return <>
    <p>Two adjacent values that share a factor are replaced by their least common multiple.</p>
    <ExampleAnswer name="cascade" />
  </>
  if (id.startsWith('edge-')) {
    const example = {
      'edge-single-value': 'single', 'edge-coprime': 'coprime', 'edge-ones': 'ones', 'edge-repeated': 'repeated',
      'edge-cascade': 'cascade', 'edge-non-adjacent': 'nonAdjacent', 'edge-shared-lcm': 'cascade', 'edge-run': 'repeated',
    }[id]
    return <>
      <p>Example input for this edge case:</p>
      <ExampleAnswer name={example} />
    </>
  }
  if (beat?.step) return <StepState step={beat.step} />
  if (id === 'chosen-stack') return <ExampleAnswer name="cascade" />
  return null
}
