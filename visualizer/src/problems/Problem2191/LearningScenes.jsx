// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm.js'
import { edgeExamples } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Each number with its mapped value, then the reordered list.
function ExampleTable({ example }) {
  const { result, frames } = buildTrace(example)
  const mapped = frames.find(frame => frame.phase === 'map' && frame.index === example.nums.length - 1)?.mapped ?? []
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Digit mapping">
      {example.mapping.map((to, from) => <span key={from} style={chip}>{from} → {to}</span>)}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Numbers and mapped values">
      {example.nums.map((x, i) => <span key={i} style={chip}>{x} → {mapped[i]}</span>)}
    </div>
    <output aria-label="Result for this example">{`Result: ${result.join(', ')}`}</output>
  </div>
}

// Trace beat for implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {Array.isArray(step.order) && <small>order of indices: {step.order.join(', ')}</small>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a mapping of ten digits and a list of numbers. Output: the same numbers in a new order.</p>
    <ExampleTable example={run.input} />
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result.join(', ')}</output>
  </>
  if (id === 'mapping-rule') return <>
    <p>Each digit is replaced by its mapped digit. The example uses zero mapped to one.</p>
    <ExampleTable example={edgeExamples.zeroDigit} />
  </>
  if (id === 'edge-identity') return <><p>Example: the mapping leaves every digit unchanged.</p><ExampleTable example={edgeExamples.identity} /></>
  if (id === 'edge-zero-digit') return <><p>Example: zero is replaced like any other digit.</p><ExampleTable example={edgeExamples.zeroDigit} /></>
  if (id === 'edge-equal-mapped') return <><p>Example: every mapped value is 0, so the original order holds.</p><ExampleTable example={edgeExamples.equalMapped} /></>
  if (id === 'edge-repeated') return <><p>Example: the value 4 appears twice and keeps both places.</p><ExampleTable example={edgeExamples.repeated} /></>
  if (id === 'edge-leading-zero') return <><p>Example: 17 maps to 02, which counts as 2.</p><ExampleTable example={edgeExamples.leadingZero} /></>
  if (id === 'edge-reordered') return <><p>Example: 17 comes before 3 after mapping.</p><ExampleTable example={edgeExamples.leadingZero} /></>
  if (id === 'edge-single-number') return <><p>Example: one number has nothing to compare.</p><ExampleTable example={edgeExamples.single} /></>
  if (id === 'edge-largest') return <><p>Example: the largest allowed value, 99999, maps digit by digit.</p><ExampleTable example={edgeExamples.single} /></>
  if (beat?.step) return <StepState step={beat.step} />
  return null
}
