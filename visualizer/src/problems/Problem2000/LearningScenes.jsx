// Scenes for the guided story. Edge cases use authored examples; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm'
import { edgeExamples } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = (on, extra = {}) => ({
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', padding: '3px 8px', minWidth: 28,
  fontFamily: 'monospace', color: 'var(--text)', borderRadius: 6,
  border: on ? '2px solid var(--text)' : '1px solid var(--border)',
  background: on ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  ...extra,
})

// The word as indexed letters. marks: { left, right, boundary } highlight single positions.
function WordRow({ chars, marks = {} }) {
  return <div aria-label="Word" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {chars.map((c, i) => <span key={i} style={chip(i === marks.left || i === marks.right || i === marks.boundary)}
      data-index={i}>
      {c}<small style={{ color: 'var(--text-dim)' }}>{marks.boundary === i ? 'end' : i === marks.left ? 'l' : i === marks.right ? 'r' : i}</small>
    </span>)}
  </div>
}

function ExampleRow({ example }) {
  const { word, ch } = example
  const { result } = buildTrace(example)
  const boundary = word.indexOf(ch)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <WordRow chars={[...word]} marks={{ boundary: boundary >= 0 ? boundary : undefined }} />
    <output aria-label="Answer for this example">{`${word} with ${ch} → ${result}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (beat?.step) {
    const { chars, left, right, boundary } = beat.step.snapshot
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <WordRow chars={chars} marks={{ left, right, boundary: right < 0 ? boundary : undefined }} />
      <small>{beat.step.message}</small>
    </div>
  }
  if (id === 'input-output' && run) return <>
    <p>The word and the letter ch are the input; the reversed word is the output.</p>
    <WordRow chars={[...run.input.word]} marks={{ boundary: run.input.word.indexOf(run.input.ch) }} />
  </>
  if (id === 'expected-answer' && run) return <output aria-label="Expected answer">{run.result}</output>
  if (id === 'occurrence-rule') return <ExampleRow example={edgeExamples.laterCopies} />
  if (id === 'edge-boundary-first') return <ExampleRow example={edgeExamples.boundaryFirst} />
  if (id === 'edge-absent') return <ExampleRow example={edgeExamples.absent} />
  if (id === 'edge-boundary-last') return <ExampleRow example={edgeExamples.boundaryLast} />
  if (id === 'edge-single-character') return <ExampleRow example={edgeExamples.singleChar} />
  if (id === 'edge-odd-middle') return <ExampleRow example={edgeExamples.oddMiddle} />
  if (id === 'edge-later-copies') return <ExampleRow example={edgeExamples.laterCopies} />
  if (id === 'edge-input-limits' || id === 'edge-invalid-input') return <p role="note">Inputs outside the lowercase word rules never reach the trace.</p>
  return null
}
