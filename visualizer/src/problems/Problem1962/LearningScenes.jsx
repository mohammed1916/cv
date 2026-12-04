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
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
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
