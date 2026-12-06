// Scenes for the guided story. Requirement scenes show their own authored example; implementation scenes show trace frames.
import { buildTrace } from './algorithm'
import { edgeExamples, getLearningSteps } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }

// Shows each pile as a chip, with the heap after each operation for the example that the scene describes.
function HeapHistory({ example }) {
  const trace = buildTrace(example)
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    {trace.frames.map((frame, i) => <div key={i} style={row} aria-label={i === 0 ? 'Start piles' : `After operation ${i}`}>
      <small>{i === 0 ? 'start' : `op ${i}`}</small>
      {frame.heap.map((v, j) => <span key={j} style={chip}>{v}</span>)}
    </div>)}
    <output aria-label="Total after the operations">Total: {trace.result}</output>
  </div>
}

// State of the real run for a trace step (implementation scenes).
// Each pile is a bar whose height follows its stone count. For an operation frame the pile at the top
// shows its before and after values, and the stones it gave away.
function StepState({ step }) {
  const max = Math.max(1, ...step.heap)
  const isOp = step.before !== null && step.before !== undefined
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {isOp && <p aria-label="Operation change">Top pile {step.before} gives away {Math.floor(step.before / 2)} and becomes {step.after}.</p>}
    <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 120 }} aria-label="Piles as bars, index 0 on the left">
      {step.heap.map((v, i) => <div key={i} style={{ width: 40, display: 'grid', justifyItems: 'center', gap: 4 }}>
        <strong style={{ fontSize: '.8rem' }}>{v}</strong>
        <div style={{ width: '100%', height: Math.max(4, Math.round((v / max) * 90)), borderRadius: 6, background: i === 0 ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)' }} />
        <small>[{i}]</small>
      </div>)}
    </div>
    <div style={row} aria-label="Heap in array form">{step.heap.map((v, i) => <span key={i} style={{ ...chip, outline: i === 0 ? '2px solid var(--primary)' : 'none' }}>[{i}] {v}</span>)}</div>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: 1 to 8 piles of 1 to 100 stones, and k operations from 1 to 12. Output: the smallest total that can remain.</p>
    <HeapHistory example={{ piles: [9, 4], k: 1 }} />
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>
  if (beat?.step) return <StepState step={beat.step} />
  const example = {
    'req-odd-pile': edgeExamples.oddPile, 'req-unit-pile': edgeExamples.unitPiles, 'req-tied-maxima': edgeExamples.tiedMaxima,
    'req-single-pile-repeat': edgeExamples.singlePileRepeat, 'req-even-pile': edgeExamples.evenPile, 'req-largest-first': edgeExamples.largestFirst,
  }[id]
  if (example) return <HeapHistory example={example} />
  return beat ? <p>{beat.narration}</p> : null
}
