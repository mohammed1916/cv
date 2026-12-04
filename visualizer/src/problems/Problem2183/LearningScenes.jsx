// Scenes for the guided story. Requirement and edge-case scenes draw a small authored example; implementation scenes draw from the trace beat.
import { edgeExamples, edgeScenarios, pairRows, getLearningSteps } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }

// The numbers of an example and the pair table: each pair's product and whether k divides it.
function PairTable({ nums, k }) {
  const rows = pairRows(nums, k)
  const { result } = buildTrace({ nums, k })
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Values">
      {nums.map((value, index) => <span key={index} style={chip}>{index}: {value}</span>)}
    </div>
    <small>k = {k}</small>
    {rows.length === 0 && <em>no pairs: one position only</em>}
    <ul aria-label="Pairs" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4 }}>
      {rows.map(({ i, j, product, ok }) => <li key={`${i},${j}`} style={chip}>
        ({i}, {j}) → {product} {ok ? '✓ counts' : '✗'}
      </li>)}
    </ul>
    <output aria-label="Answer for this example">{`Answer: ${result}`}</output>
  </div>
}

// Trace beat for the implementation scenes: the state after this pair or step.
function TraceState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'pair' && <small>pair ({step.i}, {step.j}) · product {step.product} · gcd with k {step.gi} and {step.gj}</small>}
    <output aria-label="Count so far">{`Count so far: ${step.ans}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id

  if (id === 'input-output') return <>
    <p>Input: positive integers as a JSON array, plus k. Output: how many index pairs have a product divisible by k.</p>
    <PairTable {...(run?.input ?? edgeExamples.prime)} />
  </>

  if (id === 'expected-answer') return <>
    <p>The answer is the number of qualifying pairs for the current input:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>

  if (id === 'pair-rule') return <>
    <p>A pair is two different positions. Each qualifying pair is counted once.</p>
    <PairTable {...edgeExamples.prime} />
  </>

  if (edgeScenarios[id]) return <>
    <p>Example for this edge case:</p>
    <PairTable {...edgeScenarios[id]} />
  </>

  if (id === 'only-gcd-matters') return <>
    <p>Only the gcd of each value with k matters for the divisibility test.</p>
    <div style={row} aria-label="gcd with k">
      {edgeExamples.large.nums.map((value, index) => <span key={index} style={chip}>{value} → gcd {gcdWith(value, edgeExamples.large.k)}</span>)}
    </div>
  </>

  if (id === 'pair-needs-factors') return <>
    <p>A pair works when the factors from its two values together cover k.</p>
    <PairTable {...edgeExamples.split} />
  </>

  if (id === 'positions-not-values') return <>
    <p>Positions are counted, so repeated values each add their own pairs.</p>
    <PairTable {...edgeExamples.prime} />
  </>

  if (id === 'pairwise-check' || id === 'gcd-buckets' || id === 'divisor-complement' || id === 'chosen-strategy') return <>
    <p>{id === 'chosen-strategy' ? 'The visualizer checks each pair directly, so the product test stays visible.' : 'Compare this approach with the direct pair check.'}</p>
    <PairTable {...edgeExamples.large} />
  </>

  if (beat?.step) return <TraceState step={beat.step} />
  return null
}

function gcdWith(a, b) {
  let x = a
  let y = b
  while (y) [x, y] = [y, x % y]
  return x
}
