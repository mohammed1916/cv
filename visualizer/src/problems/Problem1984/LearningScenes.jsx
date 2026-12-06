// Scenes for the guided story. Implementation scenes show the trace state; edge scenes show their authored input.
import { buildTrace } from './algorithm.js'
import { edgeExamples, EDGE_EXAMPLE, getLearningSteps } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = (active) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
})

// The sorted list with the current window highlighted, l and r pointers under the ends, and the spread arithmetic.
function SortedRow({ sorted, left, right, best, spread }) {
  const hasWindow = left >= 0 && right >= left
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Sorted scores" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {sorted.map((value, i) => <span key={i} style={chip(i >= left && i <= right)}>{value}</span>)}
    </div>
    {hasWindow && <div aria-label="Window pointers" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', fontFamily: 'monospace' }}>
      {sorted.map((_, i) => <span key={i} style={{ minWidth: 40, textAlign: 'center' }}>{i === left ? 'l' : ''}{i === right ? 'r' : ''}</span>)}
    </div>}
    {hasWindow && spread !== null && spread !== undefined && <small aria-label="Spread arithmetic">
      spread = sorted[r] - sorted[l] = {sorted[right]} - {sorted[left]} = {spread}
    </small>}
    {best !== undefined && best !== null && best !== Infinity && <small>best spread so far: {best}</small>}
  </div>
}

// Teaching picture for scenes without a trace step: the authored example with its best window marked.
function WindowPicture({ example }) {
  const { nums, k } = example
  const { result, frames } = buildTrace(example)
  const last = frames[frames.length - 1]
  const sorted = last.snapshot.sorted
  const [left, right] = last.snapshot.bestWindow
  return <SortedRow sorted={sorted} left={left} right={right} best={result} spread={sorted[right] - sorted[left]} />
}

function ExampleRow({ example }) {
  const { nums, k } = example
  const { result } = buildTrace(example)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, i) => <span key={i} style={chip(false)}>{value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`k = ${k} → smallest spread ${result}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output' && run) return <>
    <p>Input: a JSON object with <code>nums</code> and <code>k</code>. Output: the smallest spread of any k scores.</p>
    <ExampleRow example={run.input} />
  </>
  if (id === 'expected-answer' && run) return <>
    <p>For the current input the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>
  if (EDGE_EXAMPLE[id]) return <>
    <p>Authored example for this edge case:</p>
    <ExampleRow example={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>
  if (id === 'edge-invalid-k') return <p role="note">The parser rejects k larger than the list, so no window is drawn.</p>
  if (beat?.step) {
    const { sorted, left, right, best, spread } = beat.step.snapshot
    return <>
      <p>{beat.step.message}</p>
      <SortedRow sorted={sorted} left={left} right={right} best={best === Infinity ? null : best} spread={spread} />
    </>
  }
  if (id === 'sorted-neighbours' || id === 'endpoints-decide' || id === 'slide-window' || id === 'window-rule' || id === 'chosen-strategy') {
    return <>
      <p>Authored example, sorted, with its best window marked:</p>
      <WindowPicture example={edgeExamples.middleBest} />
    </>
  }
  return null
}
